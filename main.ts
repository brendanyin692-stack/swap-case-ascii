import fs from 'node:fs';
import path from 'node:path';

const INPUT_DIR = '/input';
const OUTPUT_DIR = '/output';

const files = fs.readdirSync(INPUT_DIR).filter((name) => name.endsWith('.in'));
if (files.length !== 1) {
  throw new Error(`Expected 1 .in file in ${INPUT_DIR}, found ${files.length}`);
}

const inputFile = files[0];
const id = path.basename(inputFile, '.in');
const buf = fs.readFileSync(path.join(INPUT_DIR, inputFile));

for (let i = 0; i < buf.length; i++) {
  const b = buf[i];
  if ((b >= 65 && b <= 90) || (b >= 97 && b <= 122)) {
    buf[i] = b ^ 32;
  }
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUTPUT_DIR, `${id}.out`), buf);
