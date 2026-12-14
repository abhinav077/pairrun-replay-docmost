// pairrun's seed for docmost. Runs once per side, after the app answers
// /api/health, against an empty database. It goes through docmost's own API:
// the setup endpoint (workspace + admin), then spaces and pages. The content
// is generated from a fixed sequence and created in a fixed order, so both
// sides get the same pages (docmost picks the IDs; the flows never use them).
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

export const EMAIL = 'admin@pairrun.test';
export const PASSWORD = 'pairrun-replay-test';

const port = readFileSync(new URL('../.pairrun-port', import.meta.url), 'utf8').trim();
const base = `http://localhost:${port}`;
let cookie = '';

async function call(path, body) {
  const res = await fetch(`${base}/api${path}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', ...(cookie ? { cookie } : {}) },
    body: JSON.stringify(body),
  });
  const setCookies = res.headers.getSetCookie?.() ?? [];
  const auth = setCookies.map((c) => c.split(';')[0]).find((c) => c.startsWith('authToken='));
  if (auth) cookie = auth;
  const text = await res.text();
  if (!res.ok) throw new Error(`seed: POST /api${path} answered ${res.status}: ${text.slice(0, 300)}`);
  const json = text ? JSON.parse(text) : {};
  return json?.data ?? json;
}

// Fixed text: a small word list walked by a fixed pseudo-random sequence.
let state = 0x2545f491;
function next() {
  state = (state + 0x6d2b79f5) | 0;
  let t = state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}
const WORDS = (
  'team project release review draft notes meeting plan budget design system service ' +
  'database query index cache server client browser request response latency queue worker ' +
  'deploy rollback incident owner policy access account billing invoice report metric chart ' +
  'roadmap quarter goal feedback customer support ticket backlog sprint estimate migration ' +
  'schema table column backup restore archive search filter export import template guide'
).split(' ');
const word = () => WORDS[Math.floor(next() * WORDS.length)];
function sentence(extra) {
  const n = 8 + Math.floor(next() * 10);
  const words = Array.from({ length: n }, word);
  if (extra) words.splice(Math.floor(next() * n), 0, extra);
  const s = words.join(' ');
  return s[0].toUpperCase() + s.slice(1) + '.';
}
const paragraph = (extra) =>
  Array.from({ length: 3 + Math.floor(next() * 4) }, (_, i) => sentence(i === 0 ? extra : undefined)).join(' ');

function longMarkdown() {
  const out = ['This page is long on purpose: forty sections of text, lists, code and tables.', ''];
  for (let s = 1; s <= 40; s++) {
    out.push(`## Section ${s}`, '');
    for (let p = 0; p < 4; p++) out.push(paragraph(), '');
    out.push(...Array.from({ length: 5 }, () => `- ${sentence()}`), '');
    if (s % 5 === 0) {
      out.push('```js', `function step${s}(input) {`, `  return input.map((x) => x * ${s});`, '}', '```', '');
    }
    if (s % 10 === 0) {
      out.push('| Name | Owner | Status |', '| --- | --- | --- |');
      for (let r = 1; r <= 8; r++) out.push(`| ${word()} ${r} | ${word()} | ${word()} |`);
      out.push('');
    }
  }
  return out.join('\n');
}
const shortMarkdown = (paragraphs, extra) =>
  Array.from({ length: paragraphs }, (_, i) => paragraph(i === 0 ? extra : undefined)).join('\n\n');

async function page(spaceId, title, content, parentPageId) {
  const created = await call('/pages/create', {
    spaceId,
    title,
    ...(parentPageId ? { parentPageId } : {}),
    content,
    format: 'markdown',
  });
  return created.id;
}

const created = [];
async function add(spaceId, title, content, parentPageId) {
  const id = await page(spaceId, title, content, parentPageId);
  created.push(id);
  return id;
}

// 1. Workspace and admin (the first-run setup page, through its API).
await call('/auth/setup', {
  name: 'Replay Admin',
  email: EMAIL,
  password: PASSWORD,
  workspaceName: 'Replay Docs',
});
if (!cookie) throw new Error('seed: the setup answered without a login cookie');

// 2. Spaces.
const handbook = (await call('/spaces/create', { name: 'Handbook', slug: 'handbook' })).id;
const engineering = (await call('/spaces/create', { name: 'Engineering', slug: 'engineering' })).id;
const archive = (await call('/spaces/create', { name: 'Archive', slug: 'archive' })).id;

// 3. Handbook: a long page, a few top-level pages, and a nested tree under Guides.
await add(handbook, 'Long page', longMarkdown());
for (let i = 1; i <= 6; i++) await add(handbook, `Policy ${i}`, shortMarkdown(4));
const guides = await add(handbook, 'Guides', shortMarkdown(2));
for (let g = 1; g <= 60; g++) {
  const guide = await add(handbook, `Guide ${g}`, shortMarkdown(3), guides);
  if (g <= 5) {
    for (let c = 1; c <= 5; c++) await add(handbook, `Guide ${g}.${c}`, shortMarkdown(2), guide);
  }
}

// 4. Engineering: runbooks, some mentioning "lighthouse", and notes about it (the search flow).
const runbooks = await add(engineering, 'Runbooks', shortMarkdown(2));
for (let r = 1; r <= 40; r++) {
  await add(engineering, `Runbook ${r}`, shortMarkdown(4, r % 3 === 0 ? 'lighthouse' : undefined), runbooks);
}
for (let n = 1; n <= 15; n++) await add(engineering, `Lighthouse note ${n}`, shortMarkdown(3, 'lighthouse'));

// 5. Archive: a flat list.
for (let a = 1; a <= 30; a++) await add(archive, `Archived page ${a}`, shortMarkdown(2));

// docmost gives each page a random slug (it's in the page's URL). Replace them
// with fixed ones, in creation order, so both sides' URLs match. postgres is
// docmost's own database client (a server dependency).
const postgres = createRequire(new URL('../apps/server/package.json', import.meta.url))('postgres');
const sql = postgres(process.env.DATABASE_URL, { max: 1, onnotice: () => {} });
const rows = created.map((id, i) => ({ id, slug: `rp${String(i + 1).padStart(8, '0')}` }));
await sql`
  UPDATE pages SET slug_id = fixed.slug
  FROM jsonb_to_recordset(${JSON.stringify(rows)}::text::jsonb) AS fixed(id uuid, slug varchar)
  WHERE pages.id = fixed.id`;
await sql.end();

// Background jobs (page watchers) run on a queue: give them time to finish
// before pairrun copies the database.
await new Promise((resolve) => setTimeout(resolve, 5000));
console.log(`seed: 3 spaces, ${created.length} pages`);
