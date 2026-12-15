import { copyFileSync, existsSync, lstatSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const output = resolve(root, 'dist');
const files = new Set(['index.html', '.nojekyll', 'assets/fonts/Barlow-OFL.txt', 'assets/fonts/Pretendard-LICENSE.txt']);
files.add('assets/brand/k10-profile/Hairline-LICENSE.txt');
// Keep earlier shared images and cached page logos accessible after the rebrand.
files.add('assets/social/skyhoundz-korea-share-v1.jpg');
files.add('assets/skyhoundz-wordmark-flat.png');
files.add('assets/home/clubs/handlers-and-dog.webp');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
for (const match of html.matchAll(/(?:src|href)="([^"?#]+\.(?:js|css))(?:\?[^"#]*)?"/g)) {
  if (!/^https?:/.test(match[1])) files.add(match[1]);
}
for (const file of [...files]) {
  if (file === '.nojekyll') continue;
  const text = readFileSync(resolve(root, file), 'utf8').replace(/^\s*\/\/.*$/gm, '');
  for (const match of text.matchAll(/assets\/[A-Za-z0-9_./-]+\.(?:png|webp|jpe?g|svg|woff2?|ttf)/g)) {
    if (!existsSync(resolve(root, match[0]))) throw new Error(`Missing asset: ${match[0]} (${file})`);
    files.add(match[0]);
  }
}
// Only retire unchanged copies from our previous build; preserve hand-edited or unrelated files.
const manifest = resolve(root, '.deploy-files.json');
const previousFiles = new Set(existsSync(manifest) ? JSON.parse(readFileSync(manifest, 'utf8')) : []);
const retiredCopies = [];
function inspectOutput(directory, prefix = '') {
  if (!existsSync(directory)) return;
  if (!lstatSync(directory).isDirectory()) throw new Error(`Expected a regular directory: ${directory}`);
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const relative = prefix + entry.name;
    const destination = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      inspectOutput(destination, relative + '/');
      continue;
    }
    if (!entry.isFile()) throw new Error(`Unexpected entry in dist: ${relative}`);
    if (files.has(relative)) continue;
    const source = resolve(root, relative);
    if (!previousFiles.has(relative) || !existsSync(source) || !readFileSync(source).equals(readFileSync(destination))) {
      throw new Error(`Unexpected file in dist: ${relative}. Use a fresh output directory.`);
    }
    retiredCopies.push(destination);
  }
}
inspectOutput(output);
for (const file of files) {
  const destination = resolve(output, file);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(resolve(root, file), destination);
}
for (const destination of retiredCopies) unlinkSync(destination);
writeFileSync(manifest, JSON.stringify([...files].sort(), null, 2) + '\n');
console.log(`Ready: ${files.size} website files in dist; planning notes and local tools excluded.`);

