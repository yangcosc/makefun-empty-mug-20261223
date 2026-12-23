// An empty desk mug texts its owner at 3 PM.
import * as fs from 'node:fs';
import * as path from 'node:path';

const line: string =
  "hey. it's your mug. 3pm. i'm empty, you're blinking at a spreadsheet, and we both know how this ends. refill me before you reply-all something.";

if ([...line].length > 160) throw new Error('entry exceeds the 160-character limit');

const destination = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, 'entry.txt'), line + '\n');
