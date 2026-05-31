# veil-ui — Agent Guide

This file is for coding agents (Kimi Code CLI, Claude Code, etc.) working on the `veil-ui` project.

---

## Project Overview

**veil-ui** is a lightweight React UI component library built on Tailwind CSS with zero runtime overhead.

- **Philosophy**: No CSS-in-JS, no heavy dependencies. Just composed Tailwind class strings with a `cn()` helper (`clsx` + `tailwind-merge`).
- **Design System**: **Midnight Ink** — dark-first editorial aesthetic. Ink-black backgrounds (`#0f0f11`), zinc surfaces, warm amber (`#d4a373`) accents, hairline borders.
- **Stack**: React 18 + TypeScript. Bundled with Rollup into ESM + CJS + type declarations.
- **Peer Dependencies**: `react`, `react-dom`, `tailwindcss` (consumers bring their own).

---

## Component Architecture

Every component lives in its own folder under `src/components/<ComponentName>/`:

```
src/components/Button/
├── Button.tsx        # React component with forwardRef
└── Button.styles.ts  # Variant logic — CVA (class-variance-authority)
```

### .styles.ts Pattern

Components use **class-variance-authority (CVA)** for type-safe variant composition:

```ts
import { cva, type VariantProps } from '../../utils/cva';

export const myVariants = cva(
  'base classes...',
  {
    variants: {
      variant: {
        default: '...',
        outline: '...',
      },
      size: {
        sm: '...',
        md: '...',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
);

export type MyVariant = VariantProps<typeof myVariants>['variant'];
export type MySize = VariantProps<typeof myVariants>['size'];
```

Legacy plain-function pattern (pre-CVA components):

```ts
import { cn } from '../../utils/cn';

export function myStyles({ variant = 'default', className }: MyStyleProps): string {
  return cn(base, variants[variant], className);
}
```

Rules:
- **New components** should use CVA for variant logic.
- **No arbitrary values** unless the design truly needs them. Prefer Tailwind's built-in scale.
- Custom tokens (ink, amber-accent, veil radius) are defined in `tailwind.config.js`.

### .tsx Pattern

```ts
import * as React from 'react';
import { myStyles, type MyStyleProps } from './MyComponent.styles';

export interface MyComponentProps
  extends React.HTMLAttributes<HTMLElement>,
    MyStyleProps {}

export const MyComponent = React.forwardRef<HTMLElement, MyComponentProps>(
  ({ variant = 'default', className, ...props }, ref) => {
    return <element ref={ref} className={myStyles({ variant, className })} {...props} />;
  }
);

MyComponent.displayName = 'MyComponent';
```

Rules:
- Always use `React.forwardRef`.
- Always set `displayName`.
- Spread `...props` after setting className so consumers can override.
- Use native HTML elements where possible. Only add wrappers when necessary.

---

## Design System Tokens

### Colors
| Token | Value | Usage |
|-------|-------|-------|
| `ink` | `#0f0f11` | Page background |
| `zinc-900` / `zinc-950` | `#18181b` / `#09090b` | Surfaces |
| `amber-accent` | `#d4a373` | Primary accent, focus rings, active states |
| `zinc-100` | `#f4f4f5` | Primary text |
| `zinc-400` | `#a1a1aa` | Muted text |
| `zinc-600` | `#52525b` | Placeholders |

### Border & Radius
| Token | Value | Usage |
|-------|-------|-------|
| `rounded-veil` | `6px` | Buttons, inputs, badges |
| `rounded-veil-lg` | `10px` | Cards, dialogs, sheets |
| Border color | `white/10`, `white/5`, `white/8` | Hairline structure |

### Focus Rings
- `ring-[1.5px] ring-amber-accent/70 ring-offset-2 ring-offset-ink`
- Never use default Tailwind blue focus rings.

---

## Adding a New Component

1. **Plan**: Check the component master list in this file. If it's Tier 3+, discuss whether it belongs in core or as a recipe.
2. **Scaffold**: Create `src/components/<Name>/<Name>.tsx` and `<Name>.styles.ts`.
3. **Implement**: Follow the patterns above. Dark mode only. Midnight Ink aesthetic.
4. **Export**: Add to `src/index.ts`.
5. **Playground**: Add a demo section in `playground/src/App.tsx`.
6. **Verify**: Run `npm run build`, `npm run typecheck`, and `cd playground && npx tsc --noEmit && npx vite build`.

---

## Build & Test Workflow

```bash
# Build library (ESM + CJS + types)
npm run build

# Type-check root
npm run typecheck

# Type-check playground
cd playground && npx tsc --noEmit

# Build playground
cd playground && npx vite build

# Dev playground
cd playground && npm run dev
```

---

## Component Master List (70 Total)

### Foundation (13)
- [x] Button
- [x] Card (Header, Content, Footer)
- [x] Badge
- [x] Avatar
- [x] AvatarGroup
- [x] Separator
- [x] Skeleton
- [x] Tooltip
- [x] Toggle
- [x] ToggleGroup
- [x] Kbd
- [x] CopyButton
- [x] ScrollToTop

### Forms (18)
- [x] Input
- [x] Textarea
- [x] Label
- [x] Checkbox
- [x] RadioGroup
- [x] Switch
- [x] Select
- [x] OTPInput
- [x] PasswordInput
- [x] SearchInput
- [x] TagsInput
- [x] MultiSelect
- [x] DatePicker
- [x] Slider
- [x] Calendar
- [x] NumberInput
- [x] Rating
- [x] ColorPicker

### Feedback (9)
- [x] Alert (Title, Description)
- [x] Progress
- [x] Toast / useToast
- [x] Sonner
- [x] CircularProgress
- [x] EmptyState
- [x] Banner

### Navigation (9)
- [x] Breadcrumb (List, Item, Link, Page, Separator)
- [x] Pagination
- [x] Tabs (List, Trigger, Content)
- [x] Stepper
- [x] Menubar (Menu, Trigger, Content, Item, Sub)
- [x] Command (List, Group, Item)
- [x] Combobox
- [x] BottomNavigation

### Overlay (10)
- [x] Dialog (Header, Title, Description, Footer)
- [x] AlertDialog (Trigger, Content, Header, Title, Description, Footer, Cancel, Action)
- [x] Sheet (Content, Header, Title, Description, Footer, Close)
- [x] Drawer (Header, Title, Close, Content, Footer)
- [x] DropdownMenu (Trigger, Content, Item, Separator, Label)
- [x] ContextMenu (Trigger, Content, Item, Separator, Label, Group)
- [x] Popover (Trigger, Content)
- [x] HoverCard (Trigger, Content)
- [x] Tour

### Data Display (11)
- [x] DataTable
- [x] SimpleTable
- [x] TreeView
- [x] Carousel
- [x] AspectRatio
- [x] Typography (Heading, Text, Muted, Lead, Small)
- [x] Timeline
- [x] DescriptionList
- [x] Spinner

### Advanced / Layout (6)
- [x] Accordion (Item, Trigger, Content)
- [x] Collapsible (Trigger, Content)
- [x] Resizable (PanelGroup, Panel, Handle)
- [x] FileUpload
- [x] Lightbox

---

## Coding Conventions

- **Imports**: Use `* as React from 'react'` (not default import).
- **Types**: Export prop interfaces. Export style prop interfaces from `.styles.ts`.
- **Accessibility**: Include `aria-*` attributes where appropriate. Dialog uses `role="dialog" aria-modal="true"`. Inputs link labels with `htmlFor`.
- **No `px` values**: Use Tailwind spacing scale (`p-4`, `gap-2`, etc.).
- **Dark only**: Do not implement light mode. The design system is dark-first.
- **Comments**: Minimal. Code should be self-explanatory. Only comment non-obvious decisions.

---

## Plan Tracking Format

When planning batches of components, use this checklist format in the conversation. Update progress as items complete.

Example:
```
Tier 1 Batch:
- [x] Avatar
- [x] Textarea
- [ ] Checkbox  ← next
- [ ] RadioGroup
```
