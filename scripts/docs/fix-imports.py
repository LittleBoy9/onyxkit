"""Scan a playground file for veil-ui components it uses and repair the import."""
import re, pathlib, sys, subprocess

TARGET = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else 'playground/src/demos/exampleDemos.tsx')

# every value export of the library
idx = pathlib.Path('src/index.ts').read_text()
exported = set()
for m in re.finditer(r'export \{([^}]*)\} from', idx):
    for tok in m.group(1).split(','):
        tok = tok.strip()
        if not tok or tok.startswith('type '): continue
        exported.add(tok.split(' as ')[-1].strip())

s = TARGET.read_text()
used = {t for t in re.findall(r'<([A-Z][A-Za-z0-9]*)', s) if t in exported}

m = re.search(r"import \{([\s\S]*?)\} from 'veil-uikit';", s)
current = {t.strip() for t in m.group(1).replace('\n', ' ').split(',') if t.strip()}
merged = sorted(current | used)

lines, row = [], []
for t in merged:
    row.append(t)
    if len(', '.join(row)) > 76:
        lines.append('  ' + ', '.join(row) + ','); row = []
if row: lines.append('  ' + ', '.join(row) + ',')

s = s[:m.start()] + "import {\n" + "\n".join(lines) + "\n} from 'veil-uikit';" + s[m.end():]
TARGET.write_text(s)
added = sorted(used - current)
print(f"✓ {TARGET.name}: {len(merged)} imports" + (f" (+{len(added)}: {', '.join(added)})" if added else " (no change)"))
