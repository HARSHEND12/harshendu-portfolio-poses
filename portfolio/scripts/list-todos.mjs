// Lists every [TODO] left in your content file so you know what still needs filling in.
import { readFileSync } from 'node:fs';

const file = new URL('../src/content/site.ts', import.meta.url);
const lines = readFileSync(file, 'utf8').split('\n');
let count = 0;
lines.forEach((line, i) => {
  const t = line.trim();
  const isComment = t.startsWith('//') || t.startsWith('/*') || t.startsWith('*');
  if (!isComment && line.includes('[TODO]')) {
    count += 1;
    console.log(`line ${String(i + 1).padStart(4)}  ${line.trim()}`);
  }
});
console.log(count === 0 ? '\nNo [TODO] markers left. 🎉' : `\n${count} line(s) still need your details in src/content/site.ts`);
