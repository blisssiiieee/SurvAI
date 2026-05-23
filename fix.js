const fs = require('fs');
let text = fs.readFileSync('app.js', 'utf8');

// The replacement script accidentally used join('\\n') which inserted literal "\n" everywhere.
text = text.replace(/\\n/g, '\n');

// For the multi-line text blocks that now contain actual newlines but are wrapped in single quotes, convert them to backticks so they don't cause syntax errors
text = text.replace(/text:\s*'([\s\S]*?)'/g, (match, p1) => {
    if (p1.includes('\n')) {
        return "text: `" + p1 + "`";
    }
    return match;
});

fs.writeFileSync('app.js', text, 'utf8');
console.log("Fixed app.js");
