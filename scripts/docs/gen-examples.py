"""
Generate registry `examples` blocks AND matching live-demo components from one
source, so the code shown on a docs page is exactly the code that renders.

Each example: (exampleId, Title, description, setup|None, jsx)
  setup -> statements placed in the demo component body (hooks etc.)
  jsx   -> a single JSX expression, rendered as-is
"""
import json, re, pathlib, sys

REG = pathlib.Path('playground/src/data/registry.ts')
DEMOS = pathlib.Path('playground/src/demos/exampleDemos.tsx')

def pascal(s):
    return ''.join(p.capitalize() for p in re.split(r'[-_ ]', s))

def dedent(block):
    lines = [l for l in block.split('\n')]
    while lines and not lines[0].strip(): lines.pop(0)
    while lines and not lines[-1].strip(): lines.pop()
    indents = [len(l) - len(l.lstrip()) for l in lines if l.strip()]
    pad = min(indents) if indents else 0
    return '\n'.join(l[pad:] if len(l) >= pad else l for l in lines)

def apply(EXAMPLES):
    reg = REG.read_text()
    demos = DEMOS.read_text()

    demo_fns, map_rows, touched = [], [], []

    for cid, examples in EXAMPLES.items():
        m = re.search(r"\n  \{\n    id: '" + re.escape(cid) + r"',\n", reg)
        if not m:
            print(f"  !! no registry entry for {cid}"); continue
        nxt = reg.find("\n  {\n    id: '", m.end())
        if 'examples: [' in reg[m.end(): nxt if nxt > 0 else len(reg)]:
            print(f"  -- {cid} already has examples, skipping"); continue

        blocks = []
        for eid, title, desc, setup, jsx in examples:
            jsx, setup = dedent(jsx), (dedent(setup) if setup else None)
            shown = (setup + '\n\n' + jsx) if setup else jsx
            blocks.append(
                "      {\n"
                f"        id: '{eid}',\n"
                f"        title: {json.dumps(title)},\n"
                f"        description: {json.dumps(desc)},\n"
                f"        code: {json.dumps(shown)},\n"
                "      },"
            )
            fn = f"{pascal(cid)}{pascal(eid)}Demo"
            body = ('  ' + setup.replace('\n', '\n  ') + '\n') if setup else ''
            indented = jsx.replace('\n', '\n      ')
            if f"export function {fn}(" not in demos:
                demo_fns.append(
                    f"export function {fn}() {{\n{body}  return (\n      {indented}\n  );\n}}\n")
            if f"'{cid}/{eid}':" not in demos:
                map_rows.append(f"  '{cid}/{eid}': <{fn} />,")

        ex_src = "    examples: [\n" + "\n".join(blocks) + "\n    ],\n"

        # insert examples right after this entry's props array
        ps = reg.find('    props: [', m.end())
        i = reg.index('[', ps); depth = 0; j = i
        while j < len(reg):
            if reg[j] == '[': depth += 1
            elif reg[j] == ']':
                depth -= 1
                if depth == 0: break
            j += 1
        after = reg.index('\n', j) + 1
        reg = reg[:after] + ex_src + reg[after:]
        touched.append(cid)

    REG.write_text(reg)

    # append demo components before the exported map, then extend the map
    if demo_fns or map_rows:
        anchor = re.search(r"\nexport const exampleDemoMap[^=]*= \{\n", demos)
        assert anchor, "exampleDemoMap not found"
        if demo_fns:
            demos = demos[:anchor.start()] + "\n" + "\n".join(demo_fns) + demos[anchor.start():]
        if map_rows:
            close = demos.rindex('};')
            demos = demos[:close] + "\n".join(map_rows) + "\n" + demos[close:]
        DEMOS.write_text(demos)

    print(f"✓ {len(touched)} components: {' '.join(touched)}")
    print(f"✓ {len(demo_fns)} live demos generated")
