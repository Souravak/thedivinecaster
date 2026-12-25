// Asks YouTube which videos listed in Firestore are public, and saves the answer with their titles.
// Private and deleted videos are then left out of the site instead of showing a dead player.
import { readFileSync, writeFileSync } from 'node:fs';
import { youtubeId } from '../src/lib/youtube.js';

const file = new URL('../src/data/videos.json', import.meta.url);
let known = {};
try { known = JSON.parse(readFileSync(file, 'utf8')); } catch { /* first run */ }

try {
  const url = 'https://firestore.googleapis.com/v1/projects/thedivinecaster-877cc/databases/(default)/documents/videolink';
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`Firestore answered ${res.status}`);
  const { documents = [] } = await res.json();
  const ids = [...new Set(documents.flatMap((d) => Object.values(d.fields || {}).map((v) => youtubeId(v.stringValue))).filter(Boolean))];

  const next = {};
  const queue = [...ids];
  await Promise.all(Array.from({ length: 6 }, async () => {
    for (let id = queue.pop(); id; id = queue.pop()) {
      try {
        const r = await fetch(`https://www.youtube.com/oembed?url=https://youtu.be/${id}`, { signal: AbortSignal.timeout(10000) });
        if (r.ok) next[id] = { ok: true, title: (await r.json()).title };
        else if ([400, 401, 403, 404].includes(r.status)) next[id] = { ok: false };
        else if (known[id]) next[id] = known[id];
      } catch { if (known[id]) next[id] = known[id]; }
    }
  }));
  const sorted = Object.fromEntries(Object.entries(next).sort(([a], [b]) => (a < b ? -1 : 1)));
  writeFileSync(file, `${JSON.stringify(sorted, null, 2)}\n`);
  const ok = Object.values(next).filter((v) => v.ok).length;
  console.log(`${ok} public videos, ${ids.length - ok} private, deleted or unchecked`);
} catch (error) {
  console.warn(`Could not check videos (${error.message}). Keeping the last saved list.`);
}
