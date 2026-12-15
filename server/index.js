import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const RSVP_FILE = path.join(DATA_DIR, 'rsvps.json');

export const DEFAULT_PORT = 3001;
const PORT = Number(process.env.PORT) || DEFAULT_PORT;
const MAX_BODY_BYTES = 32 * 1024;
const APP_ID = 'indian-wedding-invitation';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp3': 'audio/mpeg',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

let writeQueue = Promise.resolve();

function withLock(fn) {
  const next = writeQueue.then(fn, fn);
  writeQueue = next.catch(() => {});
  return next;
}

async function ensureStore() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(RSVP_FILE);
  } catch {
    await fs.writeFile(RSVP_FILE, '[]\n', 'utf8');
  }
}

async function readRsvps() {
  await ensureStore();
  const raw = await fs.readFile(RSVP_FILE, 'utf8');
  const parsed = JSON.parse(raw || '[]');
  return Array.isArray(parsed) ? parsed : [];
}

async function writeRsvps(list) {
  await ensureStore();
  const payload = JSON.stringify(list, null, 2) + '\n';
  const tmpFile = `${RSVP_FILE}.tmp`;
  await fs.writeFile(tmpFile, payload, 'utf8');
  try {
    await fs.rename(tmpFile, RSVP_FILE);
  } catch (err) {
    if (err.code !== 'EPERM' && err.code !== 'EBUSY') throw err;
    await fs.writeFile(RSVP_FILE, payload, 'utf8');
    await fs.rm(tmpFile, { force: true }).catch(() => {});
  }
}

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;

    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(Object.assign(new Error('Request payload too large.'), { status: 413 }));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8').trim();
      if (!raw) {
        reject(Object.assign(new Error('Request body is required.'), { status: 400 }));
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(Object.assign(new Error('Invalid JSON payload.'), { status: 400 }));
      }
    });

    req.on('error', (err) => reject(err));
  });
}

function validateRsvp(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { error: 'Invalid RSVP payload.' };
  }

  const name = String(payload.name ?? '').trim();
  const phone = String(payload.phone ?? '').trim();
  const attending = String(payload.attending ?? 'Joyfully attending').trim();
  const message = String(payload.message ?? '').trim();
  const rawGuests = payload.guests === '' || payload.guests === undefined ? 1 : Number(payload.guests);

  if (!name) {
    return { error: 'Please enter your name.' };
  }
  if (name.length > 120) {
    return { error: 'Name must be 120 characters or fewer.' };
  }

  const digits = phone.replace(/\D/g, '');
  if (!/^\+?[\d\s-]{10,18}$/.test(phone) || digits.length < 10 || digits.length > 15) {
    return { error: 'Enter a valid phone number with 10 to 15 digits.' };
  }

  if (!Number.isInteger(rawGuests) || rawGuests < 0 || rawGuests > 20) {
    return { error: 'Number attending must be a whole number between 0 and 20.' };
  }

  if (!['Joyfully attending', 'Unable to attend'].includes(attending)) {
    return { error: 'Attendance must be either "Joyfully attending" or "Unable to attend".' };
  }

  if (message.length > 1000) {
    return { error: 'Message must be 1000 characters or fewer.' };
  }

  const guests = attending === 'Unable to attend' ? 0 : rawGuests;

  return {
    value: {
      id: crypto.randomUUID(),
      name,
      phone,
      guests,
      attending,
      message,
      createdAt: new Date().toISOString(),
    },
  };
}

function summarizeRsvps(rsvps) {
  const attendingList = rsvps.filter((r) => r.attending === 'Joyfully attending');
  const totalGuests = attendingList.reduce((sum, r) => sum + (Number(r.guests) || 0), 0);
  return {
    count: rsvps.length,
    attendingCount: attendingList.length,
    declinedCount: rsvps.length - attendingList.length,
    totalGuests,
  };
}

async function serveStatic(reqPath, method, res) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(reqPath);
  } catch {
    res.writeHead(400);
    res.end('Bad Request');
    return;
  }

  const relativePath = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
  const resolved = path.resolve(DIST_DIR, relativePath);

  if (!resolved.startsWith(DIST_DIR + path.sep) && resolved !== path.join(DIST_DIR, 'index.html')) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  let target = resolved;
  try {
    const stat = await fs.stat(target);
    if (stat.isDirectory()) {
      target = path.join(target, 'index.html');
    }
  } catch {
    if (path.extname(relativePath)) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    target = path.join(DIST_DIR, 'index.html');
  }

  try {
    const data = await fs.readFile(target);
    const ext = path.extname(target).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Content-Length': data.length,
    });
    res.end(method === 'HEAD' ? undefined : data);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Frontend build not found. Run "npm run build" first.');
  }
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;

    if (req.method === 'OPTIONS' && pathname.startsWith('/api/')) {
      sendJson(res, 204, {});
      return;
    }

    if (req.method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, {
        ok: true,
        status: 'healthy',
        app: APP_ID,
        timestamp: new Date().toISOString(),
      });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/rsvp') {
      try {
        const rsvps = await withLock(readRsvps);
        sendJson(res, 200, { ok: true, ...summarizeRsvps(rsvps), rsvps });
      } catch (err) {
        sendJson(res, 500, { error: err.message || 'Failed to read RSVPs.' });
      }
      return;
    }

    if (req.method === 'POST' && pathname === '/api/rsvp') {
      try {
        const payload = await readJsonBody(req);
        const { error, value } = validateRsvp(payload);
        if (error) {
          sendJson(res, 400, { error });
          return;
        }

        const saved = await withLock(async () => {
          const list = await readRsvps();
          list.unshift(value);
          await writeRsvps(list);
          return value;
        });

        sendJson(res, 201, {
          ok: true,
          message: 'Thank you. Your RSVP has been received.',
          rsvp: saved,
        });
      } catch (err) {
        sendJson(res, err.status || 500, { error: err.message || 'Failed to save RSVP.' });
      }
      return;
    }

    if (req.method === 'DELETE' && pathname.startsWith('/api/rsvp/')) {
      const id = pathname.slice('/api/rsvp/'.length).trim();
      if (!id) {
        sendJson(res, 400, { error: 'RSVP id is required.' });
        return;
      }

      try {
        const removed = await withLock(async () => {
          const list = await readRsvps();
          const next = list.filter((item) => item.id !== id);
          if (next.length === list.length) {
            return false;
          }
          await writeRsvps(next);
          return true;
        });

        if (!removed) {
          sendJson(res, 404, { error: 'RSVP not found.' });
          return;
        }

        sendJson(res, 200, { ok: true });
      } catch (err) {
        sendJson(res, 500, { error: err.message || 'Failed to delete RSVP.' });
      }
      return;
    }

    if (pathname.startsWith('/api/')) {
      sendJson(res, 404, { error: 'API route not found.' });
      return;
    }

    if (req.method === 'GET' || req.method === 'HEAD') {
      await serveStatic(pathname, req.method, res);
      return;
    }

    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
  });
}

function tryListen(server, port, host) {
  return new Promise((resolve, reject) => {
    const onError = (err) => {
      server.off('listening', onListening);
      reject(err);
    };
    const onListening = () => {
      server.off('error', onError);
      const addr = server.address();
      resolve(typeof addr === 'object' && addr ? addr.port : port);
    };
    server.once('error', onError);
    server.once('listening', onListening);
    if (host) {
      server.listen(port, host);
    } else {
      server.listen(port);
    }
  });
}

export async function probeExistingServer(port, timeoutMs = 600) {
  const hosts = ['127.0.0.1', '[::1]'];
  for (const host of hosts) {
    const baseUrl = `http://${host}:${port}`;
    try {
      const healthRes = await fetch(`${baseUrl}/api/health`, {
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!healthRes.ok) continue;
      const health = await healthRes.json().catch(() => null);
      if (!health || health.ok !== true || health.status !== 'healthy') continue;

      if (health.app === APP_ID) {
        return { matches: true, baseUrl, port };
      }

      // Fallback check for an earlier instance of this same project without health.app
      const rsvpRes = await fetch(`${baseUrl}/api/rsvp`, {
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!rsvpRes.ok) continue;
      const rsvpData = await rsvpRes.json().catch(() => null);
      if (
        rsvpData &&
        rsvpData.ok === true &&
        typeof rsvpData.count === 'number' &&
        Array.isArray(rsvpData.rsvps)
      ) {
        return { matches: true, baseUrl, port };
      }
    } catch {
      // Connection failed, timed out, or non-HTTP service
    }
  }
  return { matches: false, baseUrl: null, port };
}

export async function startServer({
  port = Number(process.env.PORT) || PORT,
  host,
  reuseExisting = true,
  maxPortAttempts = 20,
} = {}) {
  await ensureStore();

  const tryPorts = [];
  for (let i = 0; i <= maxPortAttempts; i += 1) {
    tryPorts.push(port + i);
  }
  tryPorts.push(0);

  for (const candidatePort of tryPorts) {
    const server = createServer();
    try {
      const boundPort = await tryListen(server, candidatePort, host);
      const urlHost = host && host !== '0.0.0.0' && host !== '::' ? host : 'localhost';
      const targetHost = host && host !== '0.0.0.0' && host !== '::' ? host : '127.0.0.1';
      return {
        server,
        port: boundPort,
        url: `http://${urlHost}:${boundPort}`,
        targetUrl: `http://${targetHost}:${boundPort}`,
        reused: false,
        fallbackFrom: candidatePort !== port ? port : null,
      };
    } catch (err) {
      if (err?.code !== 'EADDRINUSE' && err?.code !== 'EACCES') {
        throw err;
      }

      if (reuseExisting && candidatePort !== 0) {
        const probe = await probeExistingServer(candidatePort);
        if (probe.matches) {
          return {
            server: null,
            port: candidatePort,
            url: `http://localhost:${candidatePort}`,
            targetUrl: probe.baseUrl,
            reused: true,
            fallbackFrom: candidatePort !== port ? port : null,
          };
        }
      }
    }
  }

  throw new Error(`Unable to start server on port ${port} or fallback ports.`);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const result = await startServer({ port: PORT });
  if (result.reused) {
    console.log(
      `Existing wedding invitation server detected at ${result.url} (reusing active instance).`
    );
  } else if (result.fallbackFrom) {
    console.log(
      `Port ${result.fallbackFrom} is occupied by another process. Wedding invitation server running at ${result.url}`
    );
  } else {
    console.log(`Wedding invitation server running at ${result.url}`);
  }
}
