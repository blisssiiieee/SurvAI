const fs = require('fs');

const content = fs.readFileSync('styles.css', 'utf8');
const lines = content.split('\n');
lines.forEach((line, idx) => {
  if (line.includes('status-badge')) {
    console.log(`${idx+1}: ${line}`);
    // print next 5 lines
    for(let i=1; i<=5; i++) {
      console.log(`  ${idx+1+i}: ${lines[idx+i]}`);
    }
  }
});
