const fs = require('fs');
const path = require('path');

const dirs = [
  'src/app',
  'src/components/Hero',
  'src/components/About',
  'src/components/Skills',
  'src/components/Projects',
  'src/components/Contact',
  'src/components/Navigation',
  'src/components/Footer',
  'src/components/shared',
  'src/lib',
  'src/data',
  'public/images'
];

dirs.forEach(dir => {
  const fullPath = path.join(__dirname, dir);
  fs.mkdirSync(fullPath, { recursive: true });
  console.log(`✓ Created: ${dir}`);
});

console.log('\n✓ All directories created successfully!');
