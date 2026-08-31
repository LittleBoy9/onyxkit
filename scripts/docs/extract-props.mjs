/**
 * Extract prop signatures (name, type, optionality, JSDoc) from every component
 * interface using the TypeScript compiler API.
 *
 * Usage:  node scripts/docs/extract-props.mjs out.json
 *
 * The playground's API tables are derived from this, so `required` and the
 * documented prop list always match the real interfaces.
 */
import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'src/components');
const out = {};

for (const comp of fs.readdirSync(dir)) {
  const file = path.join(dir, comp, `${comp}.tsx`);
  if (!fs.existsSync(file)) continue;
  const src = ts.createSourceFile(
    file, fs.readFileSync(file, 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

  const ifaces = {};
  ts.forEachChild(src, (node) => {
    if (!ts.isInterfaceDeclaration(node)) return;
    const props = [];
    for (const m of node.members) {
      if (!ts.isPropertySignature(m) || !m.name) continue;
      const doc = (m.getFullText(src).match(/\/\*\*([\s\S]*?)\*\//) || [])[1];
      props.push({
        name: m.name.getText(src),
        type: m.type ? m.type.getText(src).replace(/\s+/g, ' ') : 'unknown',
        required: !m.questionToken,
        description: doc
          ? doc.split('\n').map((l) => l.replace(/^\s*\*?\s?/, '').trim()).filter(Boolean).join(' ')
          : '',
      });
    }
    ifaces[node.name.text] = { props };
  });
  if (Object.keys(ifaces).length) out[comp] = ifaces;
}

const dest = process.argv[2] || 'props.json';
fs.writeFileSync(dest, JSON.stringify(out, null, 2));
const total = Object.values(out).flatMap((i) => Object.values(i)).flatMap((i) => i.props).length;
console.log(`extracted ${total} prop signatures from ${Object.keys(out).length} components -> ${dest}`);
