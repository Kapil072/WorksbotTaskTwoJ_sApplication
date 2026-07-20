const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  if (!content.startsWith('"use client";')) {
    // Also replace react-router-dom Link with next/link
    content = content.replace(/import\s+\{\s*Link\s*\}\s+from\s+['"]react-router-dom['"];?/g, 'import Link from "next/link";');
    fs.writeFileSync(filePath, '"use client";\n\n' + content, 'utf8');
  }
});
console.log('Successfully updated components');
