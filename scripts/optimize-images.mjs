// Put your Canva exports (1.png ... 12.png, or .jpg) in an "incoming" folder, then: npm run images
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

if (!existsSync('incoming')) {
  console.log('Create a folder called "incoming" and put 1.png ... 12.png in it.');
  process.exit(0);
}
mkdirSync('public/images', { recursive: true });

for (const name of readdirSync('incoming')) {
  const match = name.match(/^(1[0-2]|[1-9])\.(png|jpe?g|webp)$/i);
  if (!match) continue;
  let image = sharp(`incoming/${name}`);
  const { width, height } = await image.metadata();
  // Stacked previews (scene on top, popup below) keep only the top 16:9 part.
  if (height > width) image = image.extract({ left: 0, top: 0, width, height: Math.round((width * 9) / 16) });
  const out = `public/images/scene${match[1]}.webp`;
  await image.resize(1920, 1080, { fit: 'cover' }).webp({ quality: 80 }).toFile(out);
  console.log(`${name} → ${out}`);
}
