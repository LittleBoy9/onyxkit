import type { ReactNode } from 'react';
import {
  Button, Badge, Input, Textarea, Alert, AlertTitle, AlertDescription, Avatar,
  Switch, Checkbox, Progress, CircularProgress, Spinner, Slider, Rating, Kbd,
  Toggle, Separator, Skeleton, Banner, EmptyState, Select, Card, CardHeader,
  CardContent, Label, SearchInput, NumberInput, Timeline,
  Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell,
  DataTable, TreeView, ScrollToTop, FileUpload, CardTitle, CardDescription, CardFooter,
} from 'veil-uikit';

/**
 * `default` is the COMPONENT's default — a value equal to it is omitted from the
 * generated snippet. `initial` is where the playground starts, when a more
 * interesting value makes for a better demo.
 */
type ControlBase = {
  prop: string;
  label?: string;
  /**
   * Demo-only control that shapes the preview but is not a real prop on the
   * component — kept out of the generated snippet so it stays copy-pasteable.
   */
  demoOnly?: boolean;
};

export type Control =
  | (ControlBase & { type: 'enum'; options: string[]; default: string; initial?: string })
  | (ControlBase & { type: 'boolean'; default: boolean; initial?: boolean })
  | (ControlBase & { type: 'text'; default: string; initial?: string })
  | (ControlBase & { type: 'number'; min: number; max: number; step?: number; default: number; initial?: number });

export interface PlaygroundConfig {
  /** JSX tag name used in the generated snippet. */
  tag: string;
  controls: Control[];
  /** Editable children, when the component takes a text child. */
  children?: { label: string; default: string };
  render: (props: Record<string, unknown>, children: string) => ReactNode;
  /** Rendered instead of `{children}` in the snippet. */
  snippetChildren?: (children: string) => string;
  /**
   * Attributes the demo hardcodes (not exposed as controls) but which the
   * snippet must include to reproduce the preview.
   */
  extraAttrs?: string[];
}

const p = <T,>(v: unknown) => v as T;

const DEMO_TREE = [
  { id: 'src', label: 'src', children: [
    { id: 'components', label: 'components', children: [
      { id: 'button', label: 'Button.tsx' },
      { id: 'card', label: 'Card.tsx' },
    ]},
    { id: 'index', label: 'index.ts' },
  ]},
  { id: 'readme', label: 'README.md' },
];

const TICK = (
  <svg viewBox="0 0 24 24" fill="none">
    <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
const VAN = (
  <svg viewBox="0 0 24 24" fill="none">
    <path d="M2.5 7.5h11v9h-11zM13.5 11h4l3 3v2.5h-7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <circle cx="7" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.8" />
    <circle cx="17" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

type PkgRow = { id: string; name: string; owner: string; downloads: number };

const PKG_ROWS: PkgRow[] = [
  { id: '1', name: 'veil-ui', owner: 'Ada Lovelace', downloads: 1240 },
  { id: '2', name: 'react', owner: 'Meta', downloads: 98200 },
  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', downloads: 44100 },
  { id: '4', name: 'vite', owner: 'Evan You', downloads: 61300 },
  { id: '5', name: 'vitest', owner: 'Anthony Fu', downloads: 21800 },
];

export const playgrounds: Record<string, PlaygroundConfig> = {
  button: {
    tag: 'Button',
    children: { label: 'Label', default: 'Click me' },
    controls: [
      { prop: 'variant', type: 'enum', options: ['default', 'outline', 'ghost', 'destructive'], default: 'default' },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'radius', type: 'enum', options: ['none', 'sm', 'md', 'lg', 'xl', 'full'], default: 'md' },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props, children) => <Button {...props}>{children}</Button>,
  },

  badge: {
    tag: 'Badge',
    children: { label: 'Label', default: 'Badge' },
    controls: [
      { prop: 'variant', type: 'enum', options: ['default', 'secondary', 'success', 'warning', 'destructive'], default: 'default' },
    ],
    render: (props, children) => <Badge {...props}>{children}</Badge>,
  },

  input: {
    tag: 'Input',
    controls: [
      { prop: 'inputSize', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'placeholder', type: 'text', default: 'you@example.com' },
      { prop: 'error', type: 'boolean', default: false },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props) => <div className="w-full max-w-sm"><Input {...props} /></div>,
  },

  textarea: {
    tag: 'Textarea',
    controls: [
      { prop: 'label', type: 'text', default: 'Message' },
      { prop: 'placeholder', type: 'text', default: 'Tell us more…' },
      { prop: 'error', type: 'text', default: '' },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props) => <div className="w-full max-w-sm"><Textarea {...props} /></div>,
  },

  alert: {
    tag: 'Alert',
    controls: [
      { prop: 'variant', type: 'enum', options: ['default', 'info', 'success', 'warning', 'destructive'], default: 'default' },
      { prop: 'title', label: 'Title', type: 'text', default: 'Heads up' },
      { prop: 'body', label: 'Description', type: 'text', default: 'This is an alert message.' },
    ],
    render: ({ title, body, ...props }) => (
      <Alert {...props} className="w-full max-w-md">
        {p<string>(title) ? <AlertTitle>{p<string>(title)}</AlertTitle> : null}
        <AlertDescription>{p<string>(body)}</AlertDescription>
      </Alert>
    ),
    snippetChildren: () => '',
  },

  avatar: {
    tag: 'Avatar',
    controls: [
      { prop: 'name', type: 'text', default: 'Ada Lovelace' },
      { prop: 'size', type: 'enum', options: ['xs', 'sm', 'md', 'lg', 'xl'], default: 'md' },
      { prop: 'shape', type: 'enum', options: ['circle', 'square'], default: 'circle' },
      { prop: 'status', type: 'enum', options: ['none', 'online', 'offline', 'busy', 'away'], default: 'none' },
    ],
    render: ({ status, ...props }) => (
      <Avatar {...props} {...(status !== 'none' ? { status: p<never>(status) } : {})} />
    ),
  },

  switch: {
    tag: 'Switch',
    controls: [
      { prop: 'label', type: 'text', default: 'Enable notifications' },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'defaultChecked', type: 'boolean', default: true },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props) => <Switch {...props} />,
  },

  checkbox: {
    tag: 'Checkbox',
    controls: [
      { prop: 'label', type: 'text', default: 'Accept terms' },
      { prop: 'defaultChecked', type: 'boolean', default: false },
      { prop: 'indeterminate', type: 'boolean', default: false },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props) => <Checkbox {...props} />,
  },

  progress: {
    tag: 'Progress',
    controls: [
      { prop: 'value', type: 'number', min: 0, max: 100, default: 60 },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'indeterminate', type: 'boolean', default: false },
    ],
    render: (props) => <div className="w-full max-w-sm"><Progress {...props} /></div>,
  },

  'circular-progress': {
    tag: 'CircularProgress',
    controls: [
      { prop: 'value', type: 'number', min: 0, max: 100, default: 65 },
      { prop: 'size', type: 'number', min: 24, max: 120, step: 4, default: 56 },
      { prop: 'strokeWidth', type: 'number', min: 1, max: 12, default: 4 },
      { prop: 'showValue', type: 'boolean', default: true },
    ],
    render: (props) => <CircularProgress {...props} />,
  },

  spinner: {
    tag: 'Spinner',
    controls: [
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'label', type: 'text', default: '' },
    ],
    render: (props) => <Spinner {...props} />,
  },

  slider: {
    tag: 'Slider',
    controls: [
      { prop: 'defaultValue', type: 'number', min: 0, max: 100, default: 45 },
      { prop: 'min', type: 'number', min: 0, max: 50, default: 0 },
      { prop: 'max', type: 'number', min: 50, max: 200, default: 100 },
      { prop: 'step', type: 'number', min: 1, max: 25, default: 1 },
    ],
    render: (props) => <div className="w-full max-w-sm"><Slider {...props} /></div>,
  },

  rating: {
    tag: 'Rating',
    controls: [
      { prop: 'defaultValue', type: 'number', min: 0, max: 5, default: 3 },
      { prop: 'max', type: 'number', min: 3, max: 10, default: 5 },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'readonly', type: 'boolean', default: false },
    ],
    render: (props) => <Rating {...props} />,
  },

  kbd: {
    tag: 'Kbd',
    children: { label: 'Key', default: '⌘K' },
    controls: [{ prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' }],
    render: (props, children) => <Kbd {...props}>{children}</Kbd>,
  },

  toggle: {
    tag: 'Toggle',
    children: { label: 'Label', default: 'Bold' },
    controls: [
      { prop: 'variant', type: 'enum', options: ['default', 'outline'], default: 'default' },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'defaultPressed', type: 'boolean', default: false },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props, children) => <Toggle {...props}>{children}</Toggle>,
  },

  separator: {
    tag: 'Separator',
    controls: [
      { prop: 'orientation', type: 'enum', options: ['horizontal', 'vertical'], default: 'horizontal' },
      { prop: 'label', type: 'text', default: '' },
    ],
    render: (props) => (
      <div className={p<string>(props.orientation) === 'vertical' ? 'h-16' : 'w-full max-w-sm'}>
        <Separator {...props} />
      </div>
    ),
  },

  skeleton: {
    tag: 'Skeleton',
    controls: [
      { prop: 'shape', type: 'enum', options: ['text', 'rectangle', 'rounded', 'circle'], default: 'rectangle' },
      { prop: 'animation', type: 'enum', options: ['pulse', 'shimmer', 'none'], default: 'pulse' },
      { prop: 'lines', type: 'number', min: 1, max: 6, default: 1 },
      { prop: 'height', type: 'number', min: 0, max: 160, step: 8, default: 0 },
    ],
    render: ({ lines, height, ...props }) => (
      <div className="w-full max-w-sm">
        <Skeleton
          {...props}
          lines={Number(lines) > 1 ? Number(lines) : undefined}
          height={Number(height) > 0 ? Number(height) : undefined}
        />
      </div>
    ),
  },

  banner: {
    tag: 'Banner',
    children: { label: 'Message', default: 'A new version is available.' },
    controls: [
      { prop: 'variant', type: 'enum', options: ['default', 'info', 'success', 'warning', 'error'], default: 'info' },
      { prop: 'dismissible', type: 'boolean', default: false },
    ],
    render: (props, children) => <div className="w-full"><Banner {...props}>{children}</Banner></div>,
  },

  'empty-state': {
    tag: 'EmptyState',
    controls: [
      { prop: 'heading', type: 'text', default: 'No results found' },
      { prop: 'description', type: 'text', default: 'Try adjusting your filters.' },
    ],
    render: (props) => <EmptyState {...props} />,
  },

  select: {
    tag: 'Select',
    controls: [
      { prop: 'label', type: 'text', default: 'Country' },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'error', type: 'text', default: '' },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props) => (
      <div className="w-full max-w-sm">
        <Select
          {...props}
          options={[
            { value: 'uk', label: 'United Kingdom' },
            { value: 'de', label: 'Germany' },
            { value: 'jp', label: 'Japan' },
          ]}
        />
      </div>
    ),
  },

  card: {
    tag: 'Card',
    controls: [
      { prop: 'variant', type: 'enum', options: ['default', 'elevated', 'outline', 'ghost', 'accent'], default: 'default' },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'interactive', type: 'boolean', default: false },
    ],
    render: (props) => (
      <Card {...props} className="w-full max-w-sm">
        <CardHeader action={<Badge variant="success">Live</Badge>}>
          <CardTitle>Project settings</CardTitle>
          <CardDescription>Build and deployment</CardDescription>
        </CardHeader>
        <CardContent>Manage how this project is built and deployed.</CardContent>
        <CardFooter divider>
          <Button size="sm">Save</Button>
          <Button size="sm" variant="ghost">Cancel</Button>
        </CardFooter>
      </Card>
    ),
    snippetChildren: () =>
      '\n  <CardHeader action={<Badge variant="success">Live</Badge>}>\n    <CardTitle>Project settings</CardTitle>\n    <CardDescription>Build and deployment</CardDescription>\n  </CardHeader>\n  <CardContent>…</CardContent>\n  <CardFooter divider>…</CardFooter>\n',
  },

  label: {
    tag: 'Label',
    children: { label: 'Text', default: 'Email address' },
    controls: [
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'required', type: 'boolean', default: false },
    ],
    render: (props, children) => <Label {...props}>{children}</Label>,
  },

  'search-input': {
    tag: 'SearchInput',
    controls: [
      { prop: 'placeholder', type: 'text', default: 'Search components…' },
      { prop: 'loading', type: 'boolean', default: false },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props) => <div className="w-full max-w-sm"><SearchInput {...props} /></div>,
  },

  'number-input': {
    tag: 'NumberInput',
    controls: [
      { prop: 'defaultValue', type: 'number', min: 0, max: 50, default: 1 },
      { prop: 'min', type: 'number', min: 0, max: 10, default: 0 },
      { prop: 'max', type: 'number', min: 10, max: 100, default: 10 },
      { prop: 'step', type: 'number', min: 1, max: 10, default: 1 },
      { prop: 'disabled', type: 'boolean', default: false },
    ],
    render: (props) => <NumberInput {...props} />,
  },

  table: {
    tag: 'Table',
    controls: [
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'striped', type: 'boolean', default: false },
      { prop: 'gridlines', type: 'boolean', default: false },
      { prop: 'hoverable', type: 'boolean', default: true },
      { prop: 'bordered', type: 'boolean', default: true },
    ],
    render: (props) => (
      <Table {...props} className="min-w-[320px]">
        <TableHeader>
          <TableRow>
            <TableHead>Package</TableHead>
            <TableHead>Status</TableHead>
            <TableHead align="right">Downloads</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>veil-ui</TableCell>
            <TableCell><Badge variant="warning">beta</Badge></TableCell>
            <TableCell align="right">1,240</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>react</TableCell>
            <TableCell><Badge variant="success">stable</Badge></TableCell>
            <TableCell align="right">98,200</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>tailwindcss</TableCell>
            <TableCell><Badge variant="success">stable</Badge></TableCell>
            <TableCell align="right">44,100</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>Total</TableCell>
            <TableCell align="right">143,540</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    ),
    snippetChildren: () => '\n  <TableHeader>…</TableHeader>\n  <TableBody>…</TableBody>\n  <TableFooter>…</TableFooter>\n',
  },

  'data-table': {
    tag: 'DataTable',
    controls: [
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'searchable', type: 'boolean', default: false, initial: true },
      { prop: 'paginated', type: 'boolean', default: false, initial: true },
      { prop: 'multiSort', type: 'boolean', default: false },
      { prop: 'columnFilters', type: 'boolean', default: false },
      { prop: 'columnVisibility', type: 'boolean', default: false },
      { prop: 'resizableColumns', type: 'boolean', default: false },
      { prop: 'striped', type: 'boolean', default: false },
      { prop: 'gridlines', type: 'boolean', default: false },
      { prop: 'loading', type: 'boolean', default: false },
    ],
    render: (props) => (
      <DataTable
        {...props}
        pageSize={3}
        pageSizeOptions={[3, 5, 10]}
        selectionMode="multiple"
        rowKey={(r) => r.id}
        columns={[
          { key: 'name', header: 'Package', sortable: true },
          { key: 'owner', header: 'Owner', sortable: true },
          { key: 'downloads', header: 'Downloads', sortable: true, align: 'right' },
        ]}
        data={PKG_ROWS}
      />
    ),
    snippetChildren: () => '',
    extraAttrs: [
      'columns={columns}',
      'data={rows}',
      'rowKey={(r) => r.id}',
      'pageSize={3}',
      'pageSizeOptions={[3, 5, 10]}',
      'selectionMode="multiple"',
    ],
  },

  'tree-view': {
    tag: 'TreeView',
    controls: [
      { prop: 'selectionMode', type: 'enum', options: ['none', 'single', 'multiple', 'checkbox'], default: 'single' },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'showGuides', type: 'boolean', default: true },
      { prop: 'cascadeSelection', type: 'boolean', default: true },
      { prop: 'indent', type: 'number', min: 8, max: 40, default: 16 },
      { prop: 'filter', type: 'text', default: '' },
    ],
    render: (props) => (
      <div className="w-full max-w-xs">
        <TreeView {...props} nodes={DEMO_TREE} defaultExpandedIds={['src', 'components']} />
      </div>
    ),
    snippetChildren: () => '',
    extraAttrs: ['nodes={nodes}', "defaultExpandedIds={['src', 'components']}"],
  },

  'scroll-to-top': {
    tag: 'ScrollToTop',
    controls: [
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'showProgress', type: 'boolean', default: true },
      { prop: 'showPercentage', type: 'boolean', default: false },
      { prop: 'threshold', type: 'number', min: 0, max: 800, step: 50, default: 400, initial: 0 },
    ],
    render: (props) => (
      // pinned inline so the floating button is visible inside the preview
      <div className="relative h-20 w-20">
        <ScrollToTop {...props} offset={0} className="!absolute !inset-0 !m-auto" />
      </div>
    ),
    snippetChildren: () => '',
  },

  'file-upload': {
    tag: 'FileUpload',
    controls: [
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'preview', type: 'enum', options: ['none', 'list', 'grid'], default: 'list' },
      { prop: 'title', type: 'text', default: 'Click or drag files to upload' },
      { prop: 'accept', type: 'text', default: '', initial: 'image/*' },
      { prop: 'multiple', type: 'boolean', default: false, initial: true },
      { prop: 'disabled', type: 'boolean', default: false },
      { prop: 'height', type: 'number', min: 0, max: 320, step: 20, default: 0 },
    ],
    render: ({ height, ...props }) => (
      <div className="w-full max-w-sm">
        <FileUpload {...props} height={Number(height) > 0 ? Number(height) : undefined} />
      </div>
    ),
    snippetChildren: () => '',
  },

  timeline: {
    tag: 'Timeline',
    controls: [
      { prop: 'orientation', type: 'enum', options: ['vertical', 'horizontal'], default: 'vertical' },
      { prop: 'size', type: 'enum', options: ['sm', 'md', 'lg'], default: 'md' },
      { prop: 'responsive', type: 'boolean', default: true },
      { prop: 'withIcons', label: 'icons', type: 'boolean', default: false, initial: true, demoOnly: true },
      { prop: 'variant', label: 'last item', type: 'enum', options: ['default', 'active', 'success', 'warning', 'error'], default: 'default', initial: 'active', demoOnly: true },
    ],
    render: ({ withIcons, variant, ...props }) => (
      <Timeline
        {...props}
        items={[
          { id: '1', title: 'Order placed', description: 'Reference #4821', time: '09:14',
            variant: 'success', icon: withIcons ? TICK : undefined },
          { id: '2', title: 'Packed', time: '11:02',
            variant: 'success', icon: withIcons ? TICK : undefined },
          { id: '3', title: 'Out for delivery', description: 'Driver assigned', time: 'Today',
            variant: p<'default' | 'active' | 'success' | 'warning' | 'error'>(variant),
            icon: withIcons ? VAN : undefined },
        ]}
      />
    ),
    snippetChildren: () => '',
    extraAttrs: ['items={items}'],
  },
};
