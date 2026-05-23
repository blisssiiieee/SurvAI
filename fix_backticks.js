const fs = require('fs');
let d = fs.readFileSync('app.js', 'utf8');
// Replace escaped backticks (backslash + backtick) with just backtick
d = d.replace(/\\`/g, '`');
// Replace escaped template literal placeholders
d = d.replace(/\\\$\{/g, '${');
fs.writeFileSync('app.js', d, 'utf8');
console.log('Fixed', (d.match(/`/g) || []).length, 'backticks');
