# veil-ui

A lightweight, zero-runtime-overhead React UI component library built on Tailwind CSS.

## Philosophy

- **No CSS-in-JS** — Styles are plain Tailwind class strings, not generated at runtime.
- **No heavy dependencies** — Just `clsx` + `tailwind-merge` for class composition.
- **Plain object variants** — No `class-variance-authority`, no runtime variant libraries. Just base + variant maps merged with `cn()`.
- **Bring your own Tailwind** — React, React DOM, and Tailwind CSS are peer dependencies.

## Install

```bash
npm install veil-ui clsx tailwind-merge react react-dom tailwindcss
```

Make sure Tailwind is scanning the library files in your `tailwind.config.js`:

```js
module.exports = {
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/veil-ui/dist/**/*.{js,ts,tsx}',
  ],
  // ...
};
```

## Usage

```tsx
import { Button, Card, CardHeader, CardContent, Input, Badge, Dialog } from 'veil-ui';

export default function App() {
  return (
    <>
      <Button variant="destructive" size="lg">
        Delete
      </Button>

      <Card>
        <CardHeader>
          <h3>Title</h3>
        </CardHeader>
        <CardContent>
          <p>Content goes here.</p>
        </CardContent>
      </Card>

      <Input label="Email" placeholder="you@example.com" error="Invalid email" />

      <Badge variant="success">Live</Badge>
    </>
  );
}
```

## Components

| Component | Description |
|-----------|-------------|
| `Button` | default, outline, ghost, destructive variants; sm, md, lg sizes |
| `Card` | Composable with `CardHeader`, `CardContent`, `CardFooter` |
| `Input` | Label support, error states, accessible |
| `Badge` | default, secondary, success, warning, danger variants |
| `Dialog` | Portal-based overlay with header, title, description, footer slots |

## Development

```bash
# Install dependencies
npm install

# Build the library
npm run build

# Run the playground
npm install --prefix playground
npm run dev --prefix playground
```

## License

MIT
