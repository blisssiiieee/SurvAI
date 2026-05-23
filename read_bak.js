const fs = require('fs');

if (fs.existsSync('app.js.bak')) {
  const content = fs.readFileSync('app.js.bak', 'utf8');
  const ids = [];
  const regex = /id:\s*'([^']*)'/g;
  let match;
  while ((match = regex.exec(content)) !== null) {
    ids.push(match[1]);
  }
  console.log('All IDs found in app.js.bak:', ids);
}
