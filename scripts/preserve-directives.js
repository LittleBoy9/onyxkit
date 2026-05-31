import fs from 'fs';
import path from 'path';

function findTsxFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      findTsxFiles(fullPath, files);
    } else if (fullPath.endsWith('.tsx')) {
      files.push(fullPath);
    }
  }
  return files;
}

// Find all source files with "use client"
const srcFiles = findTsxFiles('src/components');
const clientSources = srcFiles.filter((srcPath) => {
  const content = fs.readFileSync(srcPath, 'utf-8');
  return content.includes('"use client"');
});

console.log(`Found ${clientSources.length} client components`);

// For each source, add directive to corresponding ESM and CJS output files
for (const srcPath of clientSources) {
  const relPath = path.relative('src', srcPath);
  const base = relPath.replace(/\.tsx$/, '');

  for (const outDir of ['dist/esm', 'dist/cjs']) {
    const outPath = path.join(outDir, base + '.js');
    if (fs.existsSync(outPath)) {
      const content = fs.readFileSync(outPath, 'utf-8');
      if (!content.includes('"use client"')) {
        fs.writeFileSync(outPath, '"use client";\n' + content);
        console.log(`  Added directive: ${outPath}`);
      }
    }
  }
}

console.log('Done!');
