import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from '../server/index.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const RSVP_FILE = path.join(ROOT_DIR, 'data', 'rsvps.json');

describe('Wedding Invitation Backend & Static Server', () => {
  let server;
  let baseUrl;
  let originalRsvps = null;

  before(async () => {
    try {
      originalRsvps = await fs.readFile(RSVP_FILE, 'utf8');
    } catch {
      originalRsvps = null;
    }

    server = createServer();
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    await new Promise((resolve) => server.close(resolve));
    if (originalRsvps !== null) {
      await fs.writeFile(RSVP_FILE, originalRsvps, 'utf8');
    } else {
      await fs.rm(RSVP_FILE, { force: true });
    }
  });

  it('returns healthy status from GET /api/health', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const data = await res.json();
    assert.equal(data.ok, true);
    assert.equal(data.status, 'healthy');
  });

  it('rejects invalid RSVP payloads with 400', async () => {
    const missingName = await fetch(`${baseUrl}/api/rsvp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '', phone: '9876543210' }),
    });
    assert.equal(missingName.status, 400);
    const err1 = await missingName.json();
    assert.match(err1.error, /name/i);

    const badPhone = await fetch(`${baseUrl}/api/rsvp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test Guest', phone: '12345' }),
    });
    assert.equal(badPhone.status, 400);
    const err2 = await badPhone.json();
    assert.match(err2.error, /phone/i);
  });

  it('saves, lists, and deletes an RSVP via /api/rsvp', async () => {
    const createRes = await fetch(`${baseUrl}/api/rsvp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Priya Nair',
        phone: '+91 98765 43210',
        guests: '2',
        attending: 'Joyfully attending',
        message: 'Excited for the celebrations!',
      }),
    });
    assert.equal(createRes.status, 201);
    const created = await createRes.json();
    assert.equal(created.ok, true);
    assert.equal(created.rsvp.name, 'Priya Nair');
    assert.equal(created.rsvp.guests, 2);
    assert.ok(created.rsvp.id);

    const listRes = await fetch(`${baseUrl}/api/rsvp`);
    assert.equal(listRes.status, 200);
    const listData = await listRes.json();
    assert.equal(listData.ok, true);
    assert.ok(listData.rsvps.some((r) => r.id === created.rsvp.id));

    const delRes = await fetch(`${baseUrl}/api/rsvp/${created.rsvp.id}`, {
      method: 'DELETE',
    });
    assert.equal(delRes.status, 200);
    const delData = await delRes.json();
    assert.equal(delData.ok, true);
  });

  it('serves built frontend index.html and static media assets', async () => {
    const htmlRes = await fetch(`${baseUrl}/`);
    assert.equal(htmlRes.status, 200);
    const html = await htmlRes.text();
    assert.match(html, /Rashmika Mandanna & Vijay Deverakonda \| Wedding Invitation/);

    const imgRes = await fetch(`${baseUrl}/prewedding/01-royal-palace.webp`);
    assert.equal(imgRes.status, 200);
    assert.match(imgRes.headers.get('content-type') || '', /image\/webp/);

    const vidRes = await fetch(`${baseUrl}/prewedding/prewedding-film.webm`);
    assert.equal(vidRes.status, 200);
    assert.match(vidRes.headers.get('content-type') || '', /video\/webm/);
  });
});
