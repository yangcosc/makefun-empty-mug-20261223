// 3 PM. The mug has waited long enough and starts texting.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const textParts: string[] = [
  "hey. it's your mug. 3pm, i'm empty, you're rereading",
  'the same email, and we both know a refill fixes',
  'at least one of us. refill before you reply-all.',
];
const text: string = textParts.join(' ');

if ([...text].length > 160) {
  throw new Error(`mug text is ${[...text].length} chars, over the 160 limit`);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), `${text}\n`);
