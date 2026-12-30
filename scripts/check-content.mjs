// Run with: npm run check   (finds typos and missing files in portfolioData.js)
import { existsSync } from 'node:fs';
import { personal, projects, scenes, site } from '../src/data/portfolioData.js';

const errors = [];
const missing = [];
const file = (path, where) => {
  if (!path || /^https?:/i.test(path)) return;
  const clean = path.replace(/^\.?\/?(public\/)?/, '');
  if (!existsSync(new URL(`../public/${clean}`, import.meta.url))) missing.push(`public/${clean}  (${where})`);
};

file(personal.avatar, 'avatar');
file(personal.resumePdf, 'resume');
file(site.ambientAudio, 'music');

const ids = new Set();
for (const [room, list] of Object.entries(projects)) {
  for (const p of list) {
    if (!p.id || !p.title) errors.push(`A project in "${room}" needs both id and title`);
    if (ids.has(p.id)) errors.push(`Two projects share the id "${p.id}"`);
    ids.add(p.id);
    (p.images ?? []).forEach((src) => file(src, p.id));
    if (!/youtu|vimeo/.test(p.videoUrl ?? '')) file(p.videoUrl, p.id);
    file(p.pdfLink, p.id);
  }
}

for (const [key, s] of Object.entries(scenes)) {
  file(s.background, key);
  if (s.room && !projects[s.room]) errors.push(`${key}: no project list called "${s.room}"`);
  for (const h of s.hotspots ?? []) {
    const target = h.sceneId ?? h.to;
    if (target && !scenes[target]) errors.push(`${key}: "${h.label || h.name}" points to unknown scene "${target}"`);
    if (h.type === 'window' && !(h.width > 0 && h.height > 0)) errors.push(`${key}: "${h.name}" needs width and height`);
    if (h.project && !projects[s.room]?.some((p) => p.id === h.project)) errors.push(`${key}: "${h.label}" points to unknown project "${h.project}"`);
    if (![h.x, h.y].every((n) => n >= 0 && n <= 100)) errors.push(`${key}: "${h.label || h.name}" x and y must be 0 to 100`);
  }
}

if (missing.length) console.log(`Files not added yet (the site shows a placeholder):\n  ${missing.join('\n  ')}\n`);
if (errors.length) {
  console.error(`Please fix:\n  ${errors.join('\n  ')}`);
  process.exit(1);
}
console.log('Content looks good.');
