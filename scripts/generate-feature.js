const fs = require('node:fs');
const path = require('node:path');

const featureName = process.argv[2];

if (!featureName || !/^[a-z][a-z0-9-]*$/.test(featureName)) {
  console.error('Usage: npm run generate:feature -- feature-name');
  process.exit(1);
}

const pascalName = featureName
  .split('-')
  .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
  .join('');
const root = path.join(process.cwd(), 'src', 'features', featureName);

for (const folder of [
  'api',
  'hooks',
  'schemas',
  'state',
  'types',
  'ui',
  'utils',
]) {
  fs.mkdirSync(path.join(root, folder), { recursive: true });
}

const indexPath = path.join(root, 'index.ts');

if (!fs.existsSync(indexPath)) {
  fs.writeFileSync(
    indexPath,
    `// Public API for the ${featureName} feature. Export only stable contracts.\nexport const ${pascalName}Feature = '${featureName}';\n`,
  );
}

console.log(
  `Created feature scaffold at ${path.relative(process.cwd(), root)}`,
);
