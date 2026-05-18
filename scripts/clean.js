const fs = require('node:fs');
const path = require('node:path');

const targets = ['.expo', 'coverage', 'dist'];

for (const target of targets) {
  fs.rmSync(path.join(process.cwd(), target), {
    force: true,
    recursive: true,
  });
}

console.log('Removed generated project artifacts.');
