# CLAUDE.md — onyxkit

Guidance for Claude Code working in this repository.

> **This file is the canonical agent guide.** `AGENTS.md` is a thin pointer to it
> so the two can never drift. Put shared knowledge here, never in `AGENTS.md`.
> See [Doc sync contract](#doc-sync-contract) at the bottom.

---

## What this project is

**onyxkit** — a lightweight React 18/19 + TypeScript component library built on
Tailwind CSS, published to npm as `onyxkit` (currently `0.1.0`).
> The project was originally called `veil-ui`. npm rejected that name and every
> `veil*` variant: it strips punctuation before comparing, so `veil-ui` collides
> with the published `veilui` and `veil-uikit` with `veil-ui-kit`. Everything —
> tokens (`--onyx-*`), utility classes, theme types — was renamed to `onyx`.

**72 components**, all exported from a single barrel ([src/index.ts](src/index.ts)),
bundled by Rollup into ESM + CJS + `.d.ts` with `preserveModules: true` (one
output file per source file, so consumers tree-shake cleanly).

Non-negotiable invariants — every change must preserve these:

| Invariant | Why |
|---|---|
| **No CSS-in-JS, no runtime style generation** | Styles are static Tailwind class strings composed by `cn()`. This is the library's entire selling point. |
| **No new runtime dependencies** | Only `clsx`, `tailwind-merge` (peer-installed) and `class-variance-authority` (bundled). Adding more breaks the "lightweight" claim. |
| **React / ReactDOM / Tailwind are peer deps** | Consumers bring their own. Never import them as direct deps. |
| **Every visual value is a `--onyx-*` token** | Raw hex or stock Tailwind palette classes (`zinc-800`, `blue-500`) break theming. |
| **`sideEffects: false`** | No module-level side effects in `src/`. |

**Design system: "Midnight Iris"** — dark-first editorial aesthetic. Ink-black
ground, zinc surface ladder, iris-violet (`#7B6BF7`) primary with a lighter
secondary tint derived from it (`color-mix(in oklab, accent 76%, white)`; it
was a fixed `#A78BFA` lavender up to 0.3.x), hairline borders. Light mode ships via
`data-theme="light"` on any ancestor.

---

## Repo map

```
src/
├── index.ts                    # Barrel — every public export. All 72 components are here.
├── components/<Name>/
│   ├── <Name>.tsx              # Component (forwardRef + displayName)
│   ├── <Name>.styles.ts        # Variant logic (CVA, or legacy plain function)
│   └── <Name>.test.tsx         # Vitest + Testing Library (all 72 have one)
├── theme/                      # Runtime theming (ThemeProvider, createTheme, cssVars)
├── styles/                     # Shipped CSS — tokens, layers, animations
│   ├── variables.css           #   ← :root tokens + [data-theme="light"]
│   ├── index.css               #   ← entry: imports the rest, declares @layer order
│   ├── oklch-theme.css         #   ← opt-in OKLCH accent via [data-oklch-accent]
│   ├── modern-animations.css   #   ← @starting-style utilities (onyx-fade-in, …)
│   ├── reduced-motion.css      #   ← prefers-reduced-motion collapse
│   └── container-queries.css   #   ← .onyx-cq-* utilities
├── utils/                      # cn, cva re-export, slots type, polymorphic helper
└── test/setup.ts               # jest-dom matchers

playground/                     # Vite docs site — also the visual test harness
scripts/preserve-directives.js  # Re-adds "use client" to build output
tailwind-preset.cjs (+ .d.cts)  # Shipped Tailwind preset — source of every onyx-* theme alias
rollup.config.js  tailwind.config.js  vitest.config.ts
```

---

## Commands

Run from the repo root unless noted.

```bash
npm run lint             # eslint .              ✅ clean (0 problems)
npm run lint:fix
npm run typecheck        # tsc --noEmit          ✅ clean
npm test                 # vitest run            ✅ 80 files / 738 tests pass
npm run test:watch
npm run test:coverage
npm run build            # rollup → dist/{esm,cjs,types,styles}  ✅ works

cd playground
npx tsc --noEmit         # playground typecheck
npx vite build           # playground build       ✅ works
npm run dev              # docs site on :5173
```

**Standard verification loop for a library change:**

```bash
npm run lint && npm run typecheck && npm test && npm run build && (cd playground && npx tsc --noEmit && npx vite build)
```

CI ([.github/workflows/ci.yml](.github/workflows/ci.yml)) runs `lint` →
`typecheck` → `test` → `build`, then a second job that builds the library and
then the playground. It runs on Node 22 (ESLint 10 needs ≥20.19).

### Linting

[eslint.config.js](eslint.config.js) is a flat config with three scopes:

| Scope | Rules |
|---|---|
| `src/**` | `js.recommended` + `typescript-eslint` **recommendedTypeChecked** + `react-hooks` |
| `src/**/*.test.*` | same, minus the rules that fight test ergonomics |
| `playground/src/**`, `scripts/**` | syntax-only (no type information) |

Two rules are deliberately tuned; don't "fix" them back:

- `@typescript-eslint/no-empty-object-type` uses `allowInterfaces:
  'with-single-extends'`, because `interface FooProps extends
  React.HTMLAttributes<HTMLDivElement> {}` is the house pattern for giving every
  component a named props type.
- A handful of `react-hooks/set-state-in-effect` and `react-hooks/refs`
  violations carry **targeted, commented `eslint-disable-next-line`s** — the
  mount-then-animate pattern in the five overlays, and the `cloneElement` ref
  callbacks in Tooltip/Popover (which the rule can't tell run after render).
  The rules stay `error` everywhere else, so new violations are caught.

Type-aware rules mean lint needs the TS program; it is slower than `tsc` alone.

---

## ⚠️ The playground consumes `dist/`, not `src/`

`playground/node_modules/onyxkit` is a symlink to the repo root, and the root
`package.json` `exports` field points at `dist/`. So the playground imports
**built** code.

**After any change under `src/`, run `npm run build` before the playground shows it.**

Tailwind class *scanning* is the exception — `playground/tailwind.config.js`
scans `../src/**/*.{ts,tsx}` directly, so new utility classes appear without a
rebuild while the component behavior does not. This asymmetry is a common source
of "my change didn't work" confusion.

---

## Component architecture

### Anatomy

Two files per component, in `src/components/<Name>/`.

**`<Name>.styles.ts`** — variants only, no JSX. New components use CVA:

```ts
import { cva, type VariantProps } from '../../utils/cva';

export const badgeVariants = cva('base classes …', {
  variants: {
    variant: { default: '…', secondary: '…' },
    size: { sm: '…', md: '…' },
  },
  defaultVariants: { variant: 'default', size: 'md' },
});

export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
```

**30 of 72** components use CVA — though only 15 import it through
[src/utils/cva.ts](src/utils/cva.ts); the other 15 import `cva` straight from
`class-variance-authority`. That wrapper is a bare re-export, so the two are
functionally identical and this is cosmetic — prefer the wrapper in new code,
but don't churn a file only to switch it. The other **42** predate it and use a plain
function returning `cn(base, variants[variant], className)`. Both are valid —
**do not bulk-migrate**, but write new components with CVA and convert a legacy
file only when you're already changing its variants.

**`<Name>.tsx`** — always `React.forwardRef`, always set `displayName`, always
spread `...props` last so consumers can override:

```tsx
import * as React from 'react';                      // namespace import, not default
import { badgeVariants } from './Badge.styles';
import { cn } from '../../utils/cn';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant = 'default', className, ...props }, ref) => (
    <span ref={ref} className={cn(badgeVariants({ variant }), className)} {...props} />
  )
);
Badge.displayName = 'Badge';
```

### Slots (`data-slot` + `classNames`)

Multi-part components let consumers style *internal* elements, not just the root.
**62 of 72 components** accept a typed `classNames` map and **69 of 72** carry
`data-slot` attributes. The 3 with neither (Kbd, Toggle, Typography) render a
single element, where `className` is already the complete API.

Every slot union is exported from the barrel (`ButtonSlot`, `DialogSlot`, …).

Each internal element gets `data-slot="<name>"` (so it's targetable from plain
CSS) and the component accepts a `classNames` map typed with
`SlotClassNames<Slot>` from [src/utils/slots.ts](src/utils/slots.ts):

```tsx
export type ButtonSlot = 'base' | 'startContent' | 'endContent';

classNames?: SlotClassNames<ButtonSlot>;
// …
className={cn(buttonVariants({ variant, size }), classNames?.base, className)}
```

Convention: the root slot is `base`, and `classNames.base` merges *before*
`className` so a bare `className` still wins. Export the slot union from the
`.tsx` and re-export it from [src/index.ts](src/index.ts).

`Input` additionally shows the **fast-path pattern**: with no `startContent` /
`endContent` it renders a bare `<input>` identical to before; only the affix case
adds a wrapper `<div>`. Preserve that shape when adding affixes elsewhere — it
keeps the common case allocation- and DOM-free.

### `'use client'`

51 of the 72 components carry a `'use client'` directive (plus the internal
`DataTable/ColumnMenu.tsx`). Rollup strips directives, so
[scripts/preserve-directives.js](scripts/preserve-directives.js) re-adds them to
`dist/esm` and `dist/cjs` as the last build step.

**Rule: any component using hooks, event handlers, refs-into-effects, or browser
APIs needs `'use client'` at the top of its `.tsx`.** Purely presentational
components must not have it (it would opt consumers out of RSC unnecessarily).

Both quote styles are written in `src/`, and both now survive the build.
They did not always: [scripts/preserve-directives.js](scripts/preserve-directives.js)
used to test `content.includes('"use client"')`, which matched only the
double-quoted spelling and only scanned `src/components/**/*.tsx` — so the
12 single-quoted components, `theme/ThemeProvider.tsx` and every `src/utils`
hook shipped to `dist/` with no directive at all. It now skips leading
comments and tests the directive prologue itself, across all of `src/`.
**Verify with the build log: it prints `Found <n> client modules`, and that
count must match the number of `src/` modules whose prologue is `use client`
(59 today).** Don't churn a file just to normalise the quotes.

### Barrel exports

Everything ships through [src/index.ts](src/index.ts): the component, its prop
interface, its slot union, and the variant function + variant/size types from
`.styles.ts`. All 72 components are currently exported — keep it that way.
Never import from `../../index` inside a component (import cycle).

---

## Theming — two layers that must stay in sync

There are **two independent sources for the same token values**, and both are
load-bearing:

| Layer | File | Applies when |
|---|---|---|
| **CSS** | [src/styles/variables.css](src/styles/variables.css) `:root` + `[data-theme="light"]` | Always — this is the baseline, works with no React provider |
| **JS** | [src/theme/defaults.ts](src/theme/defaults.ts) → `<ThemeProvider>` | Inside a `ThemeProvider`, which injects inline CSS vars on a wrapper `<div>` |

**Change one, change the other.** Both files carry a header comment saying so.
`src/theme/__tests__/` covers merge/cssVars/createTheme but does **not** verify
the two layers agree — that check is on you.

Public theming API (all exported from the barrel):
`ThemeProvider`, `useTheme`, `createTheme`, `mergeTheme`, `themeToCssVars`,
`themeToCssString`, `defaultTheme`, plus the `Onyx*` config types.

**`ThemeProvider` re-emits the derived tokens, and it has to.**
A custom property holding `var()`/`calc()` is substituted against the element it
is *declared* on. `--onyx-accent-hover` and the `--onyx-radius-*` scale are
declared on `:root` in `variables.css`, so overriding `--onyx-accent` or
`--onyx-radius` on the provider's wrapper `<div>` left them resolving against
`:root` — a themed accent kept the stock violet hover, a themed radius kept the
stock 6px scale. [cssVars.ts](src/theme/cssVars.ts) therefore emits
`--onyx-accent-hover` / `--onyx-accent-active` and
`--onyx-radius-{xs,sm,md,xl}` itself. **Any new token defined in
`variables.css` as a `var()`/`calc()` of another token must be added there
too**, or it will silently desync inside a provider.

The theme carries a `mode` (`'dark'` by default) because the hover/active mix
differs per ground — dark lifts the accent toward white, light darkens it, since
lightening on white loses contrast. `ThemeProvider` also sets `color-scheme`
from it, so native controls inside a themed subtree render correctly.

Tokens that are plain constants — `--onyx-shadow-*`, `--onyx-border-width`,
`--onyx-disabled-opacity`, `--onyx-radius-full` — are *not* emitted, and do not
need to be: they inherit from `:root` unchanged.

### Colour tokens accept any CSS format

Every `--onyx-*` colour is a **plain CSS colour in whatever format you like** —
hex, `rgb()`, `hsl()`, `oklch()`, a named colour. Tailwind consumes them through
`color-mix()`:

```js
'onyx-accent': 'color-mix(in srgb, var(--onyx-accent) calc(<alpha-value> * 100%), transparent)'
```

Consequences worth knowing:

- **Opacity modifiers work on every colour token** — `bg-onyx-danger/10`,
  `ring-onyx-accent/70`, `border-onyx-border/40` all emit real CSS.
- **…but only for values on Tailwind's opacity scale, which steps by 5.** A bare
  slash value is a *scale lookup*, not an arbitrary value, so `bg-onyx-accent/12`
  matches nothing and emits **no CSS at all** — silently, with no build warning.
  For an off-scale opacity use the arbitrary form: `bg-onyx-accent/[0.12]`.
  This is not hypothetical: `/12` backed the Calendar range-selection fill and
  the TreeView selected row, and both rendered with no background until it was
  caught. Grep for `onyx-[a-z-]*/<n>` where `n % 5 != 0` after touching styles.
- **Never write a bare `r, g, b` tuple** into `variables.css` or `defaults.ts`.
  Tuples are not valid CSS colours and `color-mix()` will reject them, silently
  dropping the declaration.
- Consuming a token in raw CSS is just `var(--onyx-accent)` — no `rgb()` wrapper.
- This relies on `color-mix()` (Chrome 111+, Safari 16.2+, Firefox 113+), which
  the project already required for `--onyx-accent-hover` and the `oklch()` overlays.

> This replaced an earlier design where some tokens were RGB tuples and others
> were full colours. Under that split, an opacity modifier on a non-tuple token
> emitted **no CSS at all** — ~113 classes across 42 files were silently dead,
> including the shared focus ring and the whole `destructive` Button variant.
> Don't reintroduce the split.

### React 18 and 19

Both are supported (`^18 || ^19` peers). Dev dependencies stay on 18; the CI
`react-19` job reinstalls 19 and reruns typecheck + tests. Known differences:

- **`inert`**: React 18 only renders it for a string (`inert=""`), React 19
  treats it as a boolean and drops `""`. Always spread `inertProps(cond)` from
  `src/utils/inert.ts`; never write `inert` directly.
- **`useRef()` needs an argument** under React 19's types:
  `useRef<T | undefined>(undefined)`.

### The Tailwind preset is the single source of token aliases

[tailwind-preset.cjs](tailwind-preset.cjs) maps every `--onyx-*` token to a
Tailwind theme key (colors, radius, shadow, opacity, duration). It ships to npm
as `onyxkit/tailwind-preset`, and the root
[tailwind.config.js](tailwind.config.js) and
[playground/tailwind.config.js](playground/tailwind.config.js) both load it via
`presets`, so the library, the docs site and consumers all build against the
same theme. **Add a token alias in the preset, nowhere else.**

- It is plain CommonJS so it loads from both `import` and `require()` configs.
  Its types are [tailwind-preset.d.cts](tailwind-preset.d.cts) — it must be
  `.d.cts`, not `.d.ts`: the package is `"type": "module"`, so a `.d.ts` is read
  as ESM and its `export =` breaks every consumer's typecheck.
- Consumers need the preset **and** a `content` glob for
  `node_modules/onyxkit/dist/**/*.js`. Before 0.2.2 the README only asked for the
  glob, which generated zero `onyx-*` utilities: Tailwind found the class names
  but had no theme value for them, so everything rendered unstyled.
- [src/test/tailwind-preset.test.ts](src/test/tailwind-preset.test.ts) compiles
  Tailwind with only the preset (as a consumer would) and checks that the token
  utilities generate and that every token it references exists in
  `variables.css`.
- Root-only extras (`ink`, `iris`, `purple`) and the playground's marketing
  keyframes stay in their own configs; components don't use them.

### Focus rings

`ring-[1.5px] ring-onyx-accent/70 ring-offset-2 ring-offset-onyx-ink` is the
established pattern. Never use Tailwind's default blue focus ring.

### Radius & spacing

`rounded-onyx` (6px) for controls — buttons, inputs, badges. `rounded-onyx-lg`
(10px) for surfaces — cards, dialogs, sheets. Use the Tailwind spacing scale
(`p-4`, `gap-2`); no raw `px` values, no arbitrary values unless the design
genuinely requires one.

---

## Playground / docs site

The playground is both the documentation site and the primary visual test
harness. Its data model:

| File | Role |
|---|---|
| [registry.ts](playground/src/data/registry.ts) | `ComponentDoc[]` — id, name, description, category, import line, `props: PropDef[]`, optional `examples: Example[]` (title + description + code string). Drives the sidebar, the page, and the TOC. |
| [Demos.tsx](playground/src/demos/Demos.tsx) | One `<Name>Demo` per component — the kitchen-sink preview |
| [exampleDemos.tsx](playground/src/demos/exampleDemos.tsx) | Per-*example* live previews, keyed `"<docId>/<exampleId>"` |
| [App.tsx](playground/src/App.tsx) | `demoMap` (docId → kitchen-sink demo) + hash routing |
| [DocPage.tsx](playground/src/components/DocPage.tsx) | Renders header → import → examples (preview + code) → API table → right-hand TOC |
| [Sidebar.tsx](playground/src/components/Sidebar.tsx) | Categorized nav + search, driven by `registry` and `categories` |
| [ThemeToggle.tsx](playground/src/components/ThemeToggle.tsx) | Flips `data-theme` on `<html>`, persisted to `localStorage['onyx-theme']`; [index.html](playground/index.html) sets it pre-paint to avoid a flash |

Note: a doc entry does **not** have to map to a component — `theme-configurator`
is a virtual entry documenting `ThemeProvider`.

If a component has `examples`, `DocPage` renders those and skips the single
`Preview` block; the kitchen-sink demo from `demoMap` is then only a fallback.
All 73 doc pages have examples — **188 in total** — and every one has a matching
live demo, with no orphaned demos. (73 = the 72 components plus the virtual
`theme-configurator` entry; every component has a page.)

The example code string in `registry.ts` and the JSX in `exampleDemos.tsx` are
two copies of the same snippet and **can drift** — when you change one, change
the other. Most existing pairs were generated together from a single source by
[scripts/docs/gen-examples.py](scripts/docs/gen-examples.py);
[scripts/docs/fix-imports.py](scripts/docs/fix-imports.py) repairs the `onyxkit`
import list in `exampleDemos.tsx` after adding demos.

Prop tables are derived from the real TypeScript interfaces via
[scripts/docs/extract-props.mjs](scripts/docs/extract-props.mjs) (name, type,
optionality, JSDoc). If you change a component's props, re-derive rather than
hand-editing — otherwise the tables drift from the code.

---

## Adding a new component

1. `src/components/<Name>/<Name>.styles.ts` — CVA variants.
2. `src/components/<Name>/<Name>.tsx` — `forwardRef`, `displayName`, `'use client'`
   if it's interactive, slots + `data-slot` if multi-part.
3. `src/components/<Name>/<Name>.test.tsx` — see conventions below.
4. Export component + props + slot union + variant fn/types from [src/index.ts](src/index.ts).
5. Add a `ComponentDoc` entry to [registry.ts](playground/src/data/registry.ts)
   (pick an existing `category` id) with real `props` and at least one `example`.
6. Add `<Name>Demo` to [Demos.tsx](playground/src/demos/Demos.tsx) and wire it into
   `demoMap` in [App.tsx](playground/src/App.tsx); add per-example demos to
   [exampleDemos.tsx](playground/src/demos/exampleDemos.tsx) keyed `"<id>/<exampleId>"`.
7. Run the full verification loop (above). Remember: `npm run build` before the
   playground can see it.

---

## Testing conventions

Vitest + jsdom + Testing Library ([vitest.config.ts](vitest.config.ts);
`.styles.ts` files are excluded from coverage). The house style, per
[Button.test.tsx](src/components/Button/Button.test.tsx):

- renders with default props
- each variant / size applies the expected class
- `forwardRef` reaches the right DOM node
- extra props spread through (e.g. `disabled`)
- custom `className` merges

Query by role and accessible name (`getByRole('button', { name: /…/i })`), not
by test id.

**Caveat:** `toHaveClass()` asserts the class *string*, not that Tailwind emits
CSS for it, and jsdom applies no stylesheet at all. A green suite does not prove
a style renders — that is exactly how ~113 dead colour classes survived. For
anything visual, check the playground in a real browser.

**Auditing for dead classes.** The reliable check is against built CSS, not the
test suite. Build the playground, then in the browser compare every class the
DOM actually uses against the selectors the stylesheet actually defines:

```js
const rules = [...document.styleSheets].flatMap(s => { try { return [...s.cssRules] } catch { return [] } });
const flat = rs => rs.flatMap(r => r.cssRules ? [r, ...flat([...r.cssRules])] : [r]);
const blob = flat(rules).map(r => r.selectorText || '').join(' ');
const dead = [...document.querySelectorAll('*')]
  .flatMap(el => [...el.classList])
  .filter(c => c.includes('onyx') && !blob.includes('.' + CSS.escape(c)));
```

`CSS.escape` matters — Tailwind writes `.bg-onyx-surface\/60`, so a naive
string match reports false positives on every class containing `/`, `:` or `[`.

---

## Accessibility

Keep the existing bar: `aria-*` on interactive elements, `role="dialog"` +
`aria-modal="true"` on modals, `htmlFor` ↔ `id` on labels (`React.useId()` when
no `id` is supplied — see [Select.tsx](src/components/Select/Select.tsx)),
`aria-invalid` + `aria-describedby` for error states, real focus management in
overlays, and `prefers-reduced-motion` respected via the token collapse in
[reduced-motion.css](src/styles/reduced-motion.css).

---

## Code style

- `import * as React from 'react'` — never a default import.
- Export every prop interface and every style-prop type.
- Comments are sparse and explain *why*, not *what*. Match the surrounding density.
- Section dividers in long files use `// ─── Name ───`.
- Don't reformat or "tidy" code you aren't otherwise changing.

---

## Known issues / stale artifacts

Treat these as facts about the repo, not as tasks — fix them only when asked or
when directly in the way.

1. `class-variance-authority` is in `dependencies` and is *not* external, so it
   is bundled into `dist/esm/node_modules/`. `clsx` and `tailwind-merge` are
   also `dependencies` but *are* external, so npm installs them for the
   consumer and the bundle stays small.
2. `defaultTheme.colors.surfaceElevated` and `surface2` are duplicate values by
   design (alias) — don't "dedupe" one away.
3. `npm audit` reports issues in transitive **dev** dependencies (vite, postcss,
   undici). None affect the published package.
4. Git history was squashed early on, so `git log` before the `onyxkit` rename
   is not a reliable record of how the code got here.

### Recently fixed — don't reintroduce

- **Half the client components shipped without `'use client'`.**
  `preserve-directives.js` matched only the double-quoted spelling and only
  scanned `src/components/**/*.tsx`, so 12 single-quoted components,
  `ThemeProvider` and the `src/utils` hooks reached `dist/` bare — every one
  of them a crash in a React Server Component. See the `'use client'` section.
- **`Card` and `Table` had no `'use client'` at all.** Both call
  `React.createContext` (Table also `useMemo`) for their size cascade, which a
  Server Component cannot evaluate. They look presentational; they are not.
- **The Calendar and DatePicker suites only passed on an en-US machine.** Day
  labels come from `Intl.DateTimeFormat(locale, { dateStyle: 'full' })` with
  `locale` defaulting to the ambient one, while the tests hardcoded
  `January 15, 2024`. On an en-GB/en-IN box all 19 failed. The helpers now build
  the expected string the same way the component does, and one test pins
  `locale="en-US"` to cover the format itself. **Don't hardcode a formatted date
  in a test.**
- **`Lightbox` and `Command` were modals in appearance only** — no
  `role="dialog"`, no `aria-modal`, no focus trap or restore. Both now use
  [useFocusTrap](src/utils/useFocusTrap.ts) like the other four overlays.
  `Command`'s `role="option"` items were also orphaned — no `role="listbox"`
  owner, so assistive tech ignored the role — and `aria-selected` now mirrors
  the imperative `data-selected`.
- **`SearchInput`'s ArrowUp opened at index 1, not the last option.** Plain
  modular arithmetic on a `-1` "nothing selected" sentinel wraps wrong; the
  unselected case is now handled explicitly.
- **`ThemeStudio` (playground) leaked its accent onto every page.** It writes
  `--onyx-accent` and friends onto `<html>`, and its cleanup only stopped the
  timers — so navigating to a component page kept whatever colour the
  auto-cycle had reached mid-tween. It now removes them on unmount.
- **The `veil` → `onyx` rename.** Every `--veil-*` token, `veil-*` Tailwind
  alias, `.veil-*` shipped utility, `data-veil-*` attribute, `Veil*` theme type
  and `VEIL_BASE` env var is now `onyx`. The GitHub repo was renamed to
  `LittleBoy9/onyxkit` alongside it. One thing deliberately did **not** change:
  `data-theme`, the public light/dark hook, which was never namespaced.
- **`bg-veil-accent/12` emitted no CSS**, so the Calendar range fill and the
  TreeView selected row had no background. Now `/[0.12]` — see the opacity-scale
  note in the colour-token section.
- **An orphaned playground demo** (`empty-state/with-icon`) had no matching
  registry example. Removed. `registry.ts` examples and `exampleDemos.tsx` keys
  are now 1:1 in both directions.

- **`require('onyxkit')` threw for every CommonJS consumer.** The root
  `package.json` is `"type": "module"`, so Node read `dist/cjs/*.js` as ESM
  (`exports is not defined in ES module scope`). The build now writes
  `dist/cjs/package.json` (`type: commonjs`) and `dist/esm/package.json`
  (`type: module`) as its last step. Both entry points are load-tested.
- **`clsx` / `tailwind-merge` were `devDependencies`** while `dist/` imports
  them at runtime, so `npm install onyxkit` produced a package that crashed on
  import unless the consumer knew to install them by hand. They are
  `dependencies` now.
- **`ThemeProvider` did not re-emit derived tokens** — see the theming section.

- **Dead opacity classes** — see the colour-token section above.
- **Tooltip / Popover positioning.** Both portalled to `<body>` while positioned
  `absolute` with percentage offsets, so they rendered hundreds of pixels from
  their trigger (a tooltip measured 601px away, off-screen). They now use
  [useAnchoredPosition](src/utils/useAnchoredPosition.ts) — viewport `fixed`
  coordinates with flip + clamp. Any new portalled overlay must do the same.
- **Slider was not draggable.** Its `<input type="range">` was `sr-only`, so only
  keyboard worked. The input now overlays the track at `opacity-0`, full size.
- **`bg-[#141416]`** hardcoded in Textarea/Select/Combobox/OTPInput — a near-black
  that ignored the theme and broke light mode. Now `bg-onyx-surface/50`.
- **Overlay backdrops** used `bg-black/70`; now the `--onyx-overlay*` tokens, so
  they respond to the theme. No component contains a hardcoded colour any more.
- **`ScrollArea`** injected a `<style>` per instance targeting `[data-scroll-area]`,
  an attribute nothing carried — the scrollbar styling never applied. Now token-
  driven CSS in [index.css](src/styles/index.css).
- **`Avatar` / `ScrollToTop`** used hooks without `'use client'`.
- **`Rating`** used a hardcoded SVG gradient `id="half"` that collided across
  instances; now `React.useId()`.
- **`TreeView`** rendered the same icon for folders and files.
- **`MultiSelect` / `DatePicker`** positioned their popups `absolute` with no
  positioned ancestor.
- **`ColorPicker`** had `#6366f1` twice in its preset list (duplicate React key).
- **Playground `CodeBlock`** used `table-row`/`table-cell` with no `display: table`
  parent, collapsing every line onto one row.
- **Docs prop tables** marked any prop without a default as required. The
  `required` flag now comes from the real TypeScript interface.
- **`SimpleTable` is gone.** It is now `Table` — a composable primitive set
  (`Table`, `TableHeader`, `TableBody`, `TableFooter`, `TableRow`, `TableHead`,
  `TableCell`, `TableCaption`) with `size`/`striped`/`gridlines`/`hoverable`/
  `stickyHeader` cascading from the root through context. `DataTable` is built
  on those primitives and owns the data features (sorting, filtering,
  pagination, selection, expansion, column visibility/resizing); its logic lives
  in [useDataTable.ts](src/components/DataTable/useDataTable.ts). Don't
  reintroduce a second bare table component.
- **`id || React.useId()`** in Checkbox, RadioGroup, Select, Switch and Textarea —
  short-circuiting meant the hook was skipped whenever a consumer passed an `id`,
  changing hook order between renders. `useId` now always runs.
- **`Command`'s index registration.** `React.useRef(registerItem())` re-evaluates
  its argument on every render, so the item counter inflated without bound, and
  `itemCount` was read from a ref during render. Selection is now driven by
  `data-selected` on the DOM, which the item styles already keyed off.
- **`Dialog`'s focus trap never engaged when it opened after mounting** — the
  normal case. The first render after `open` flips still returns `null`, so
  `useFocusTrap({ open })` ran against an empty ref and never re-ran. It is now
  gated on `open && mounted`. `Sheet` and `Drawer` use the same mount-then-
  animate pattern and still have this bug.
- **`Dialog` had no accessible name or description wiring**; `DialogTitle` /
  `DialogDescription` now register their ids through context. **`Tabs`** had no
  `aria-controls` / `aria-labelledby`, no roving tabindex and no arrow keys.
- **`--onyx-accent-secondary` ignored an overridden accent.** It is derived now,
  in both `variables.css` and `defaults.ts` (the provider emits it next to
  `--onyx-accent`, so the `var()` resolves against the themed value).
- **`Tabs` accepted an `orientation` prop and ignored it.** It now reaches
  `TabsList` through context and sets `data-orientation` on the root.
- **`Carousel` autoplay** rebuilt its interval on every slide (uneven timing);
  it now uses functional updates and a stable callback.
- **`Lightbox` arrow keys** closed over stale handlers.
- **`ToggleGroup`** rebuilt its `value` array every render, so the context value
  and every item re-rendered each time.

## Working in this repo

- `.code-review-graph` exists here but **the graph is empty** (0 nodes / 0 files).
  Per the global `~/CLAUDE.md`, do **not** call `code-review-graph` MCP tools
  against it — use Grep / Glob / Read. The only built graph is
  `/Users/sounakdas/VITRA/TRANSLATE_PHOTO/server`.
- Reference code as clickable links: `[Button.tsx](src/components/Button/Button.tsx)`
  or `[Button.tsx:12](src/components/Button/Button.tsx#L12)`.
- Commit/push only when asked. The repo is on `main` with one commit.
- When a change is visual, the playground is the only real verification —
  `npm run build && cd playground && npm run dev`.

---

## Deploying the docs site

The playground imports the **built** library through a `file:..` symlink, so the
order is fixed: build the package, then install and build the playground.
`npm run build:playground` does the whole chain.

The docs use **hash routing**, so no SPA rewrite/redirect rules are needed on
any host.

`playground/vite.config.ts` reads `base` from `ONYX_BASE` (default `/`):

| Host | Setting |
|---|---|
| Vercel / Netlify / Cloudflare Pages (domain root) | leave `ONYX_BASE` unset |
| GitHub Pages (served at `/<repo>/`) | `ONYX_BASE=/onyxkit/` — the workflow fills this in from the repo name |

[.github/workflows/deploy-docs.yml](.github/workflows/deploy-docs.yml) builds and
publishes to GitHub Pages on every push to `main`, setting `ONYX_BASE` from the
repo name automatically. Enable it once under **Settings → Pages → Source →
GitHub Actions**.

`vite preview` must be given the *same* `ONYX_BASE` the build used, or the HTML
will reference `/onyxkit/assets/…` while the server serves from `/`.

---

## Doc sync contract

- **`CLAUDE.md` (this file) is the single source of truth** for everything a
  coding agent needs: architecture, tokens, commands, conventions, gotchas.
- **`AGENTS.md` is a pointer only.** It exists so non-Claude agents (Codex,
  Cursor, Gemini CLI, Kimi, …) that auto-load `AGENTS.md` get routed here. It
  deliberately contains no project details, so the two files cannot drift.
- When you learn something new about the project, **edit this file**. Only touch
  `AGENTS.md` if the pointer itself needs to change (e.g. the filename moves).
- If someone asks to "duplicate this into AGENTS.md", push back: duplication is
  what the split is designed to avoid.
