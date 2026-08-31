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

/*
 * The root package.json is `"type": "module"`, so Node reads every .js under
 * the package as ESM — including the CommonJS build, which made
 * require('onyxkit') throw "exports is not defined in ES module scope".
 * A nested package.json scopes dist/cjs back to CommonJS.
 */
fs.writeFileSync(
  path.join('dist/cjs', 'package.json'),
  JSON.stringify({ type: 'commonjs' }, null, 2) + '\n'
);
console.log('  Wrote dist/cjs/package.json (type: commonjs)');

// Symmetrically, pin the ESM build so it stays ESM no matter what the root says.
fs.writeFileSync(
  path.join('dist/esm', 'package.json'),
  JSON.stringify({ type: 'module' }, null, 2) + '\n'
);
console.log('  Wrote dist/esm/package.json (type: module)');

console.log('Done!');
