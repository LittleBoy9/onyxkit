import fs from 'fs';
import path from 'path';

function findSourceFiles(dir, files = []) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      findSourceFiles(fullPath, files);
    } else if (/\.tsx?$/.test(fullPath) && !/\.(test|styles)\.tsx?$/.test(fullPath)) {
      files.push(fullPath);
    }
  }
  return files;
}

/*
 * Whether a file opens with a "use client" directive.
 *
 * A plain `content.includes('"use client"')` got this wrong twice over: it only
 * matched the double-quoted spelling, so the 12 components written
 * `'use client';` silently shipped without one, and it matched the string
 * anywhere — a comment mentioning the directive counted as having it.
 * Skip the leading comments and blank lines, then look at the prologue itself.
 */
function hasUseClient(content) {
  let rest = content;
  for (;;) {
    const trimmed = rest.replace(/^\s+/, '');
    if (trimmed.startsWith('//')) {
      rest = trimmed.slice(trimmed.indexOf('\n') + 1);
    } else if (trimmed.startsWith('/*')) {
      rest = trimmed.slice(trimmed.indexOf('*/') + 2);
    } else {
      return /^(['"])use client\1\s*;?/.test(trimmed);
    }
  }
}

// Scan all of src/, not just src/components — ThemeProvider and the shared
// hooks under src/utils need the directive too.
const clientSources = findSourceFiles('src').filter((srcPath) =>
  hasUseClient(fs.readFileSync(srcPath, 'utf-8'))
);

console.log(`Found ${clientSources.length} client modules`);

// For each source, add directive to corresponding ESM and CJS output files
let added = 0;
for (const srcPath of clientSources) {
  const relPath = path.relative('src', srcPath);
  const base = relPath.replace(/\.tsx?$/, '');

  for (const outDir of ['dist/esm', 'dist/cjs']) {
    const outPath = path.join(outDir, base + '.js');
    if (fs.existsSync(outPath)) {
      const content = fs.readFileSync(outPath, 'utf-8');
      if (!hasUseClient(content)) {
        fs.writeFileSync(outPath, '"use client";\n' + content);
        added++;
      }
    }
  }
}
console.log(`  Added directive to ${added} output files`);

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
