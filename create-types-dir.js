const fs = require('fs');
const path = require('path');

const dir = 'src/types';
const fullPath = path.join(__dirname, dir);
fs.mkdirSync(fullPath, { recursive: true });
console.log(`✓ Created: ${fullPath}`);
