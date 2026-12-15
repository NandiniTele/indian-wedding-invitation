import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { DEFAULT_PORT, startServer } from '../server/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

const requestedBackendPort = Number(process.env.PORT) || DEFAULT_PORT;
const requestedFrontendPort = Number(process.env.VITE_PORT) || 5173;

const backend = await startServer({
  port: requestedBackendPort,
  reuseExisting: true,
});

process.env.VITE_API_TARGET = backend.targetUrl;

let vite;
try {
  vite = await createViteServer({
    root,
    configFile: path.join(root, 'vite.config.js'),
    server: {
      host: 'localhost',
      port: requestedFrontendPort,
      strictPort: false,
      proxy: {
        '/api': {
          target: backend.targetUrl,
          changeOrigin: true,
        },
      },
    },
  });

  await vite.listen();
} catch (err) {
  if (backend.server) {
    await new Promise((resolve) => backend.server.close(() => resolve()));
  }
  throw err;
}

const websiteUrl =
  vite.resolvedUrls?.local?.[0] ||
  `http://localhost:${vite.config.server.port || requestedFrontendPort}/`;

if (backend.reused) {
  console.log(
    `[backend] Reusing existing Wedding Invitation server at ${backend.url} (${backend.targetUrl})`
  );
} else if (backend.fallbackFrom) {
  console.log(
    `[backend] Port ${backend.fallbackFrom} is occupied by another process. Started Wedding Invitation API at ${backend.url}`
  );
} else {
  console.log(`[backend] Wedding Invitation API running at ${backend.url}`);
}

vite.printUrls();
vite.bindCLIShortcuts({ print: true });
console.log(`\nLocal website URL: ${websiteUrl}`);
console.log(`API proxy target:  ${backend.targetUrl}\n`);

let shuttingDown = false;
async function shutdown(code = 0) {
  if (shuttingDown) return;
  shuttingDown = true;

  try {
    await vite.close();
  } catch {
    // Ignore close errors during shutdown
  }

  if (backend.server) {
    await new Promise((resolve) => backend.server.close(() => resolve()));
  }

  process.exit(code);
}

process.on('SIGINT', () => {
  void shutdown(0);
});
process.on('SIGTERM', () => {
  void shutdown(0);
});
