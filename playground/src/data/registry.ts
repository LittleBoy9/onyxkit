export interface PropDef {
  name: string;
  type: string;
  default?: string;
  /** True when the prop has no `?` in the component's TypeScript interface. */
  required?: boolean;
  description: string;
}

export interface Example {
  id: string;
  title: string;
  description?: string;
  code: string;
}

export interface ComponentDoc {
  id: string;
  name: string;
  description: string;
  category: string;
  import: string;
  props: PropDef[];
  subComponents?: string[];
  examples?: Example[];
  /**
   * A page that documents an API rather than a component — theme-configurator
   * documents ThemeProvider. Excluded from the component count so the sidebar
   * figure cannot drift from what is actually in src/components.
   */
  virtual?: boolean;
}

export const categories = [
  { id: 'foundation', label: 'Foundation' },
  { id: 'forms', label: 'Forms' },
  { id: 'feedback', label: 'Feedback' },
  { id: 'navigation', label: 'Navigation' },
  { id: 'overlay', label: 'Overlay' },
  { id: 'data-display', label: 'Data Display' },
  { id: 'advanced', label: 'Advanced' },
];

export const registry: ComponentDoc[] = [
  // Foundation
  {
    id: 'button',
    name: 'Button',
    description: 'Interactive button element with multiple variants and sizes. Use variants for different visual hierarchies, sizes for density control, and compose with icons for action clarity.',
    category: 'foundation',
    import: "import { Button } from 'onyxkit';",
    props: [
      { name: 'variant', type: "'default' | 'outline' | 'ghost' | 'destructive'", default: "'default'", description: 'Visual style variant' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
      { name: 'radius', type: "'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'", default: "'md'", description: 'Corner rounding. Each option maps to a --onyx-radius-* token, so it follows the theme rather than hardcoding pixels.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable interactions' },
      { name: 'className', type: 'string', description: 'Additional Tailwind classes' },
      { name: 'startContent', type: "React.ReactNode", description: 'Content rendered before the label (icon, spinner, …).' },
      { name: 'endContent', type: "React.ReactNode", description: 'Content rendered after the label.' },
      { name: 'classNames', type: "SlotClassNames<ButtonSlot>", description: 'Per-slot class overrides. Slots: `base`, `startContent`, `endContent`.' },
    ],
    examples: [
      {
        id: 'variants',
        title: 'Variants',
        description: 'Use variants to communicate the importance of an action. Default for primary CTAs, outline for secondary actions, ghost for tertiary, destructive for dangerous actions.',
        code: `<div className="flex flex-wrap gap-3">
  <Button>Default</Button>
  <Button variant="outline">Outline</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="destructive">Destructive</Button>
</div>`,
      },
      {
        id: 'sizes',
        title: 'Sizes',
        description: 'Three sizes for different contexts. Small for dense UIs like tables, medium (default) for forms, large for prominent CTAs.',
        code: `<div className="flex flex-wrap items-center gap-3">
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
</div>`,
      },
      {
        id: 'states',
        title: 'States',
        description: 'Disabled state removes pointer events and reduces opacity. Combine with aria attributes for accessibility.',
        code: `<div className="flex flex-wrap gap-3">
  <Button disabled>Disabled</Button>
  <Button variant="outline" disabled>Outline Disabled</Button>
  <Button variant="ghost" disabled>Ghost Disabled</Button>
</div>`,
      },
      {
        id: 'with-icons',
        title: 'With Icons',
        description: 'Compose with any icon library. The button handles layout spacing automatically.',
        code: `import { Button } from 'onyxkit';

<Button>
  <svg width="16" height="16" viewBox="0 0 15 15" fill="none">
    <path d="M7.5 0.875C3.84187 0.875 0.875 3.84187 0.875 7.5C0.875 11.1581 3.84187 14.125 7.5 14.125C11.1581 14.125 14.125 11.1581 14.125 7.5C14.125 3.84187 11.1581 0.875 7.5 0.875ZM7.875 4.375C7.875 4.16789 7.70711 4 7.5 4C7.29289 4 7.125 4.16789 7.125 4.375V7.125H4.375C4.16789 7.125 4 7.29289 4 7.5C4 7.70711 4.16789 7.875 4.375 7.875H7.125V10.625C7.125 10.8321 7.29289 11 7.5 11C7.70711 11 7.875 10.8321 7.875 10.625V7.875H10.625C10.8321 7.875 11 7.70711 11 7.5C11 7.29289 10.8321 7.125 10.625 7.125H7.875V4.375Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
  </svg>
  New Project
</Button>`,
      },
      {
        id: 'custom-styling',
        title: 'Custom Styling',
        description: 'Override with Tailwind classes via className. Use caution to maintain accessibility and consistent hover/focus states.',
        code: `<div className="flex flex-wrap gap-3">
  <Button className="rounded-full px-6">Pill Shape</Button>
  <Button className="bg-onyx-accent/10 text-onyx-accent hover:bg-onyx-accent/20 border border-onyx-accent/20">
    Accent Subtle
  </Button>
  <Button className="w-full">Full Width</Button>
</div>`,
      },
    ],
  },
  {
    id: 'badge',
    name: 'Badge',
    description: 'Small status indicator for UI elements. Use for labels, counts, and status markers.',
    category: 'foundation',
    import: "import { Badge } from 'onyxkit';",
    props: [
      { name: 'variant', type: "'default' | 'secondary' | 'success' | 'warning' | 'danger'", default: "'default'", description: 'Color variant' },
      { name: 'className', type: 'string', description: 'Additional Tailwind classes' },
      { name: 'startContent', type: "React.ReactNode", description: 'Content rendered before the label (icon, dot, …).' },
      { name: 'endContent', type: "React.ReactNode", description: 'Content rendered after the label.' },
      { name: 'classNames', type: "SlotClassNames<BadgeSlot>", description: 'Per-slot class overrides. Slots: `base`, `startContent`, `endContent`.' },
    ],
    examples: [
      {
        id: 'variants',
        title: 'Variants',
        description: 'Color-coded badges for different semantic meanings.',
        code: `<div className="flex flex-wrap gap-2">
  <Badge>Default</Badge>
  <Badge variant="secondary">Secondary</Badge>
  <Badge variant="success">Success</Badge>
  <Badge variant="warning">Warning</Badge>
  <Badge variant="danger">Danger</Badge>
</div>`,
      },
      {
        id: 'in-context',
        title: 'In Context',
        description: 'Badges work inline with text and inside buttons.',
        code: `<div className="flex flex-wrap items-center gap-3">
  <span className="text-sm text-onyx-text-secondary">Notifications</span>
  <Badge variant="danger">12</Badge>
  <Button size="sm" variant="outline">
    Messages <Badge variant="secondary" className="ml-1.5">3</Badge>
  </Button>
</div>`,
      },
    ],
  },
  {
    id: 'avatar',
    name: 'Avatar',
    description: 'User avatar with image fallback and status indicator. Falls back to initials when no image is provided.',
    category: 'foundation',
    import: "import { Avatar } from 'onyxkit';",
    props: [
      { name: 'src', type: 'string', description: 'Image URL' },
      { name: 'alt', type: 'string', description: 'Alt text for image' },
      { name: 'name', type: 'string', description: 'Name for initials fallback' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Avatar size' },
      { name: 'shape', type: "'circle' | 'square'", default: "'circle'", description: 'Avatar shape' },
      { name: 'status', type: "'online' | 'offline' | 'away' | 'busy'", description: 'Status indicator' },
      { name: 'classNames', type: "SlotClassNames<AvatarSlot>", description: 'Per-slot class overrides. Slots: `base`, `img`, `fallback`, `status`.' },
    ],
    examples: [
      {
        id: 'sizes',
        title: 'Sizes',
        description: 'Four sizes from small (24px) to extra-large (48px).',
        code: `<div className="flex items-center gap-4">
  <Avatar size="sm" name="Alex Chen" />
  <Avatar size="md" name="Maya Rao" />
  <Avatar size="lg" name="Jon Doe" />
  <Avatar size="xl" name="Sam Park" />
</div>`,
      },
      {
        id: 'with-status',
        title: 'With Status',
        description: 'Status indicators for presence and availability.',
        code: `<div className="flex items-center gap-4">
  <Avatar size="md" name="Alex" status="online" />
  <Avatar size="md" name="Maya" status="away" />
  <Avatar size="md" name="Jon" status="busy" />
  <Avatar size="md" name="Sam" status="offline" />
</div>`,
      },
      {
        id: 'shapes',
        title: 'Shapes',
        description: 'Circle (default) or square shapes.',
        code: `<div className="flex items-center gap-4">
  <Avatar size="lg" name="Circle" shape="circle" />
  <Avatar size="lg" name="Square" shape="square" />
</div>`,
      },
      {
        id: 'image-fallback',
        title: 'Image & Fallback',
        description: 'When src is provided, the image renders. On error or when omitted, initials are generated from the name.',
        code: `<div className="flex items-center gap-4">
  <Avatar size="lg" src="https://i.pravatar.cc/150?img=11" name="With Image" />
  <Avatar size="lg" name="Fallback" />
</div>`,
      },
    ],
  },
  {
    id: 'separator',
    name: 'Separator',
    description: 'Visual divider between content sections. Use for separating unrelated content or creating visual hierarchy.',
    category: 'foundation',
    import: "import { Separator } from 'onyxkit';",
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Divider orientation' },
      { name: 'label', type: 'string', description: 'Optional centered text' },
      { name: 'classNames', type: "SlotClassNames<SeparatorSlot>", description: 'Per-slot class overrides. Slots: `base`, `line`, `label`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A simple horizontal line divider.',
        code: `<div className="space-y-4 max-w-sm">
  <p className="text-sm text-onyx-text-secondary">Content above</p>
  <Separator />
  <p className="text-sm text-onyx-text-secondary">Content below</p>
</div>`,
      },
      {
        id: 'with-label',
        title: 'With Label',
        description: 'A divider with centered text, commonly used for OAuth separators.',
        code: `<div className="max-w-sm">
  <Separator label="or continue with" />
</div>`,
      },
      {
        id: 'vertical',
        title: 'Vertical',
        description: 'Use vertical separators between inline elements.',
        code: `<div className="flex items-center gap-3 h-8">
  <span className="text-sm text-onyx-text-secondary">Item 1</span>
  <Separator orientation="vertical" />
  <span className="text-sm text-onyx-text-secondary">Item 2</span>
  <Separator orientation="vertical" />
  <span className="text-sm text-onyx-text-secondary">Item 3</span>
</div>`,
      },
    ],
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    description: 'Loading placeholder that reserves layout space while content arrives. Ships with sensible default dimensions, so a bare <Skeleton /> is visible without any sizing classes.',
    category: 'foundation',
    import: "import { Skeleton } from 'onyxkit';",
    props: [
      { name: 'shape', type: "'text' | 'rectangle' | 'rounded' | 'circle'", default: "'rectangle'", description: 'Preset shape and default size. `circle` is square so it renders as an actual circle.' },
      { name: 'animation', type: "'pulse' | 'shimmer' | 'none'", default: "'pulse'", description: 'Loading animation. `shimmer` sweeps a highlight across the block; both stop under prefers-reduced-motion.' },
      { name: 'lines', type: 'number', description: 'Render a stack of text lines instead of one block. The last line is shortened so it reads as a paragraph.' },
      { name: 'width', type: 'number | string', description: 'Convenience sizing. A number is treated as px.' },
      { name: 'height', type: 'number | string', description: 'Convenience sizing. A number is treated as px.' },
      { name: 'classNames', type: 'SlotClassNames<SkeletonSlot>', description: 'Per-slot class overrides. Slots: `base`, `line`.' },
    ],
    examples: [
      {
        id: 'shapes',
        title: "Shapes",
        description: "Each shape carries a sensible default size, so a bare Skeleton is visible without any sizing classes.",
        code: "<div className=\"w-full max-w-sm space-y-4\">\n  <Skeleton shape=\"text\" />\n  <Skeleton shape=\"rectangle\" />\n  <Skeleton shape=\"rounded\" />\n  <Skeleton shape=\"circle\" />\n</div>",
      },
      {
        id: 'lines',
        title: "Paragraph",
        description: "Pass lines to stack text placeholders. The last line is shortened so the block reads as a paragraph.",
        code: "<div className=\"w-full max-w-sm\">\n  <Skeleton lines={4} />\n</div>",
      },
      {
        id: 'animation',
        title: "Animation",
        description: "pulse fades the whole block; shimmer sweeps a highlight across it. Both stop under prefers-reduced-motion.",
        code: "<div className=\"w-full max-w-sm space-y-5\">\n  {(['pulse', 'shimmer', 'none'] as const).map((animation) => (\n    <div key={animation} className=\"space-y-2\">\n      <p className=\"text-xs text-onyx-text-muted\">animation=&quot;{animation}&quot;</p>\n      <Skeleton animation={animation} height={48} />\n    </div>\n  ))}\n</div>",
      },
      {
        id: 'card',
        title: "Card Placeholder",
        description: "Compose the shapes to mirror the layout you are waiting on, so nothing shifts when the content lands.",
        code: "<div className=\"w-full max-w-sm space-y-3\">\n  <div className=\"flex items-center gap-3\">\n    <Skeleton shape=\"circle\" />\n    <div className=\"flex-1 space-y-2\">\n      <Skeleton shape=\"text\" width=\"40%\" />\n      <Skeleton shape=\"text\" width=\"60%\" height={12} />\n    </div>\n  </div>\n  <Skeleton shape=\"rounded\" height={96} />\n  <Skeleton lines={2} />\n</div>",
      },
    ],
  },

  {
    id: 'tooltip',
    name: 'Tooltip',
    description: 'Simple hover tooltip with configurable position. Wraps any element to show contextual help on hover.',
    category: 'foundation',
    import: "import { Tooltip } from 'onyxkit';",
    props: [
      { name: 'content', type: 'ReactNode', description: 'Tooltip content', required: true },
      { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Tooltip position' },
      { name: 'delay', type: 'number', default: '200', description: 'Show delay in ms' },
      { name: 'children', type: 'ReactElement', description: 'Trigger element', required: true },
      { name: 'placement', type: "'top' | 'bottom' | 'left' | 'right'", default: "top", description: 'Preferred side to render on; flips automatically if it would overflow the viewport.' },
      { name: 'className', type: "string", description: 'Additional Tailwind classes for the root element.' },
      { name: 'offset', type: "number", default: "6", description: 'Gap between trigger and tooltip, in px.' },
      { name: 'classNames', type: "SlotClassNames<TooltipSlot>", description: 'Per-slot class overrides. Slots: `base`, `content`.' },
    ],
    examples: [
      {
        id: 'positions',
        title: 'Positions',
        description: 'Tooltips can appear on all four sides of the trigger.',
        code: `import { Tooltip, Button } from 'onyxkit';

<div className="flex flex-wrap gap-3">
  <Tooltip content="Top tooltip">
    <Button size="sm" variant="outline">Top</Button>
  </Tooltip>
  <Tooltip content="Bottom tooltip" side="bottom">
    <Button size="sm" variant="outline">Bottom</Button>
  </Tooltip>
  <Tooltip content="Left tooltip" side="left">
    <Button size="sm" variant="outline">Left</Button>
  </Tooltip>
  <Tooltip content="Right tooltip" side="right">
    <Button size="sm" variant="outline">Right</Button>
  </Tooltip>
</div>`,
      },
      {
        id: 'with-icon',
        title: 'With Icon Button',
        description: 'Common pattern for icon buttons that need accessible labels.',
        code: `<Tooltip content="Add to library">
  <button className="p-2 rounded-onyx border border-onyx-border hover:bg-onyx-surface text-onyx-text-secondary">
    <svg width="16" height="16" viewBox="0 0 15 15" fill="none">
      <path d="M7.5 0.875C3.84187 0.875 0.875 3.84187 0.875 7.5C0.875 11.1581 3.84187 14.125 7.5 14.125C11.1581 14.125 14.125 11.1581 14.125 7.5C14.125 3.84187 11.1581 0.875 7.5 0.875ZM7.875 4.375C7.875 4.16789 7.70711 4 7.5 4C7.29289 4 7.125 4.16789 7.125 4.375V7.125H4.375C4.16789 7.125 4 7.29289 4 7.5C4 7.70711 4.16789 7.875 4.375 7.875H7.125V10.625C7.125 10.8321 7.29289 11 7.5 11C7.70711 11 7.875 10.8321 7.875 10.625V7.875H10.625C10.8321 7.875 11 7.70711 11 7.5C11 7.29289 10.8321 7.125 10.625 7.125H7.875V4.375Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
    </svg>
  </button>
</Tooltip>`,
      },
    ],
  },

  // Forms
  {
    id: 'input',
    name: 'Input',
    description: 'Text input with label and error state support. Built on native input with enhanced styling for focus states, errors, and disabled appearance.',
    category: 'forms',
    import: "import { Input } from 'onyxkit';",
    props: [
      { name: 'label', type: 'string', description: 'Input label' },
      { name: 'error', type: 'string', description: 'Error message text' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable input' },
      { name: 'inputSize', type: "'sm' | 'md' | 'lg'", description: 'Field height preset.' },
      { name: 'startContent', type: "React.ReactNode", description: 'Content rendered inside the field, before the input (icon, prefix, …).' },
      { name: 'endContent', type: "React.ReactNode", description: 'Content rendered inside the field, after the input (icon, action, …).' },
      { name: 'classNames', type: "SlotClassNames<InputSlot>", description: 'Per-slot class overrides. Slots: `base`, `input`, `startContent`, `endContent`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A simple input with a placeholder.',
        code: `<Input placeholder="Enter your email" />`,
      },
      {
        id: 'with-label',
        title: 'With Label',
        description: 'Use with the Label component for accessible form fields.',
        code: `import { Label, Input } from 'onyxkit';

<div className="space-y-1.5 max-w-sm">
  <Label htmlFor="email">Email Address</Label>
  <Input id="email" placeholder="you@example.com" />
</div>`,
      },
      {
        id: 'error-state',
        title: 'Error State',
        description: 'Display validation errors with red border and helper text.',
        code: `import { Label, Input } from 'onyxkit';

<div className="space-y-1.5 max-w-sm">
  <Label htmlFor="password">Password</Label>
  <Input id="password" type="password" placeholder="••••••••" error />
  <p className="text-xs text-onyx-danger">Must be at least 8 characters</p>
</div>`,
      },
      {
        id: 'disabled',
        title: 'Disabled',
        description: 'Disabled inputs are non-interactive with reduced opacity.',
        code: `<Input placeholder="Disabled input" disabled />`,
      },
    ],
  },
  {
    id: 'textarea',
    name: 'Textarea',
    description: 'Multi-line text input with label and error states. Use for longer form responses, comments, and descriptions.',
    category: 'forms',
    import: "import { Textarea } from 'onyxkit';",
    props: [
      { name: 'label', type: 'string', description: 'Textarea label' },
      { name: 'error', type: 'string', description: 'Error message text' },
      { name: 'rows', type: 'number', default: '3', description: 'Visible row count' },
      { name: 'classNames', type: "SlotClassNames<TextareaSlot>", description: 'Per-slot class overrides. Slots: `base`, `label`, `textarea`, `error`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A textarea with placeholder and label.',
        code: `import { Textarea, Label } from 'onyxkit';

<div className="max-w-sm space-y-1.5">
  <Label>Message</Label>
  <Textarea placeholder="Type your message..." rows={4} />
</div>`,
      },
      {
        id: 'with-error',
        title: 'With Error',
        description: 'Display validation errors below the textarea.',
        code: `import { Textarea, Label } from 'onyxkit';

<div className="max-w-sm space-y-1.5">
  <Label>Bio</Label>
  <Textarea placeholder="Tell us about yourself..." rows={3} error />
  <p className="text-xs text-onyx-danger">Bio must be at least 50 characters.</p>
</div>`,
      },
    ],
  },
  {
    id: 'label',
    name: 'Label',
    description: 'Form label with optional required indicator.',
    category: 'forms',
    import: "import { Label } from 'onyxkit';",
    props: [
      { name: 'required', type: 'boolean', default: 'false', description: 'Show required asterisk' },
      { name: 'htmlFor', type: 'string', description: 'Target input id' },
      { name: 'size', type: "LabelSize", description: 'Size preset.' },
      { name: 'classNames', type: "SlotClassNames<LabelSlot>", description: 'Per-slot class overrides. Slots: `base`, `required`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Pair a label with any control using htmlFor.",
        code: "<div className=\"w-full max-w-sm space-y-2\">\n  <Label htmlFor=\"email\">Email address</Label>\n  <Input id=\"email\" type=\"email\" placeholder=\"you@example.com\" />\n</div>",
      },
      {
        id: 'required',
        title: "Required",
        description: "Set required to append an accent asterisk, hidden from screen readers.",
        code: "<div className=\"w-full max-w-sm space-y-2\">\n  <Label htmlFor=\"fullname\" required>Full name</Label>\n  <Input id=\"fullname\" placeholder=\"Ada Lovelace\" />\n</div>",
      },
    ],
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    description: 'Styled checkbox with label and indeterminate state. Use for multi-select options and binary consent.',
    category: 'forms',
    import: "import { Checkbox } from 'onyxkit';",
    props: [
      { name: 'label', type: 'string', description: 'Checkbox label' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Indeterminate state' },
      { name: 'checked', type: 'boolean', description: 'Controlled checked state' },
      { name: 'onChange', type: 'ChangeEventHandler', description: 'Change handler' },
      { name: 'classNames', type: "SlotClassNames<CheckboxSlot>", description: 'Per-slot class overrides. Slots: `base`, `control`, `input`, `icon`, `label`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'Checkboxes with labels in a vertical stack.',
        code: `<div className="space-y-3">
  <Checkbox label="Enable notifications" defaultChecked />
  <Checkbox label="Subscribe to newsletter" />
  <Checkbox label="Accept terms and conditions" />
</div>`,
      },
      {
        id: 'indeterminate',
        title: 'Indeterminate',
        description: 'Use indeterminate state for parent checkboxes in hierarchical selections.',
        code: `<Checkbox label="Select all items" indeterminate />`,
      },
      {
        id: 'disabled',
        title: 'Disabled',
        description: 'Disabled checkboxes maintain their visual state.',
        code: `<div className="space-y-3">
  <Checkbox label="Checked disabled" defaultChecked disabled />
  <Checkbox label="Unchecked disabled" disabled />
</div>`,
      },
    ],
  },
  {
    id: 'radio-group',
    name: 'RadioGroup',
    description: 'Group of radio buttons with shared selection state.',
    category: 'forms',
    import: "import { RadioGroup, RadioItem } from 'onyxkit';",
    props: [
      { name: 'name', type: 'string', description: 'Radio group name', required: true },
      { name: 'value', type: 'string', description: 'Selected value' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'vertical'", description: 'Layout direction' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Selection change handler' },
      { name: 'defaultValue', type: "string", description: 'Initial value when uncontrolled.' },
      { name: 'classNames', type: "SlotClassNames<RadioGroupSlot>", description: 'Per-slot class overrides. Slots: `base`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A named group of mutually exclusive options.",
        code: "<RadioGroup name=\"plan\" defaultValue=\"pro\">\n  <RadioItem value=\"free\" label=\"Free\" />\n  <RadioItem value=\"pro\" label=\"Pro\" />\n  <RadioItem value=\"team\" label=\"Team\" />\n</RadioGroup>",
      },
      {
        id: 'horizontal',
        title: "Horizontal",
        description: "Set orientation=\"horizontal\" for compact inline choices.",
        code: "<RadioGroup name=\"size\" defaultValue=\"md\" orientation=\"horizontal\">\n  <RadioItem value=\"sm\" label=\"Small\" />\n  <RadioItem value=\"md\" label=\"Medium\" />\n  <RadioItem value=\"lg\" label=\"Large\" />\n</RadioGroup>",
      },
      {
        id: 'controlled',
        title: "Controlled",
        description: "Track the selection with value + onValueChange.",
        code: "const [plan, setPlan] = useState('pro');\n\n<div className=\"space-y-3\">\n  <RadioGroup name=\"plan-controlled\" value={plan} onValueChange={setPlan}>\n    <RadioItem value=\"free\" label=\"Free\" />\n    <RadioItem value=\"pro\" label=\"Pro\" />\n  </RadioGroup>\n  <p className=\"text-sm text-onyx-text-muted\">Selected: {plan}</p>\n</div>",
      },
    ],
    subComponents: ['RadioItem'],
  },
  {
    id: 'switch',
    name: 'Switch',
    description: 'Toggle switch with iOS-style animation. Use for binary settings that take effect immediately.',
    category: 'forms',
    import: "import { Switch } from 'onyxkit';",
    props: [
      { name: 'label', type: 'string', description: 'Switch label' },
      { name: 'checked', type: 'boolean', description: 'Controlled state' },
      { name: 'defaultChecked', type: 'boolean', description: 'Default state' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Change handler' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Switch size' },
      { name: 'classNames', type: "SlotClassNames<SwitchSlot>", description: 'Per-slot class overrides. Slots: `base`, `control`, `input`, `track`, `thumb`, `label`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A controlled switch with a label that updates based on state.',
        code: `const [on, setOn] = useState(true);

<Switch
  label={on ? 'Notifications on' : 'Notifications off'}
  checked={on}
  onCheckedChange={setOn}
/>`,
      },
      {
        id: 'sizes',
        title: 'Sizes',
        description: 'Small for dense settings panels, medium (default) for forms.',
        code: `<div className="space-y-3">
  <Switch size="sm" label="Small switch" defaultChecked />
  <Switch size="md" label="Medium switch" defaultChecked />
</div>`,
      },
      {
        id: 'disabled',
        title: 'Disabled',
        description: 'Non-interactive switches maintain their checked state visually.',
        code: `<div className="space-y-3">
  <Switch label="Enabled" defaultChecked />
  <Switch label="Disabled checked" defaultChecked disabled />
  <Switch label="Disabled unchecked" disabled />
</div>`,
      },
    ],
  },
  {
    id: 'slider',
    name: 'Slider',
    description: 'Range value input with track and thumb.',
    category: 'forms',
    import: "import { Slider } from 'onyxkit';",
    props: [
      { name: 'value', type: 'number', description: 'Current value' },
      { name: 'min', type: 'number', default: '0', description: 'Minimum value' },
      { name: 'max', type: 'number', default: '100', description: 'Maximum value' },
      { name: 'step', type: 'number', default: '1', description: 'Step increment' },
      { name: 'onValueChange', type: '(value: number) => void', description: 'Change handler' },
      { name: 'defaultValue', type: "number", default: "0", description: 'Initial value when uncontrolled.' },
      { name: 'orientation', type: "SliderOrientation", default: "horizontal", description: 'Layout direction.' },
      { name: 'classNames', type: "SlotClassNames<SliderSlot>", description: 'Per-slot class overrides. Slots: `base`, `track`, `range`, `thumb`, `input`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Drag the track or use the arrow keys to change the value.",
        code: "const [value, setValue] = useState(40);\n\n<div className=\"w-full max-w-sm space-y-3\">\n  <Slider value={value} onValueChange={setValue} />\n  <p className=\"text-sm text-onyx-text-muted\">Value: {value}</p>\n</div>",
      },
      {
        id: 'range',
        title: "Min, Max & Step",
        description: "Constrain the range and snap to increments with step.",
        code: "const [temp, setTemp] = useState(20);\n\n<div className=\"w-full max-w-sm space-y-3\">\n  <Slider value={temp} onValueChange={setTemp} min={16} max={30} step={0.5} />\n  <p className=\"text-sm text-onyx-text-muted\">{temp}\u00b0C</p>\n</div>",
      },
    ],
  },
  {
    id: 'otp-input',
    name: 'OTPInput',
    description: 'Multi-digit code entry with paste and keyboard navigation. Optimized for 2FA codes and verification flows.',
    category: 'forms',
    import: "import { OTPInput } from 'onyxkit';",
    props: [
      { name: 'length', type: 'number', default: '6', description: 'Number of digits' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Input size' },
      { name: 'value', type: 'string', description: 'Current value' },
      { name: 'onChange', type: '(value: string) => void', description: 'Change handler' },
      { name: 'onComplete', type: '(value: string) => void', description: 'Called when all digits filled' },
      { name: 'separator', type: 'ReactNode', description: 'Digit separator' },
      { name: 'error', type: "boolean", description: 'Error state — applies danger styling and sets aria-invalid.' },
      { name: 'classNames', type: "SlotClassNames<OTPInputSlot>", description: 'Per-slot class overrides. Slots: `base`, `input`, `separator`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'Standard 6-digit OTP input with dash separator.',
        code: `import { useState } from 'react';
import { OTPInput } from 'onyxkit';

const [val, setVal] = useState('');

<div className="space-y-3">
  <OTPInput length={6} value={val} onChange={setVal} separator="-" />
  <p className="text-sm text-onyx-text-muted">Value: {val || '—'}</p>
</div>`,
      },
      {
        id: 'sizes',
        title: 'Sizes',
        description: 'Three sizes for different form densities.',
        code: `<div className="space-y-4">
  <OTPInput length={4} size="sm" />
  <OTPInput length={4} size="md" />
  <OTPInput length={4} size="lg" />
</div>`,
      },
    ],
  },

  // Feedback
  {
    id: 'alert',
    name: 'Alert',
    description: 'Inline message box for system feedback. Use for form validation summaries, action confirmations, and status updates.',
    category: 'feedback',
    import: "import { Alert, AlertTitle, AlertDescription } from 'onyxkit';",
    props: [
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: 'Alert color theme' },
      { name: 'icon', type: "React.ReactNode", description: 'Leading icon rendered beside the content.' },
      { name: 'classNames', type: "SlotClassNames<AlertSlot>", description: 'Per-slot class overrides. Slots: `base`, `icon`, `content`.' },
    ],
    subComponents: ['AlertTitle', 'AlertDescription'],
    examples: [
      {
        id: 'variants',
        title: 'Variants',
        description: 'Four semantic variants for different message types.',
        code: `import { Alert, AlertTitle, AlertDescription } from 'onyxkit';

<div className="space-y-3 max-w-md">
  <Alert variant="info">
    <AlertTitle>Heads up!</AlertTitle>
    <AlertDescription>You can add components via the CLI.</AlertDescription>
  </Alert>
  <Alert variant="success">
    <AlertTitle>Success</AlertTitle>
    <AlertDescription>Your changes have been saved.</AlertDescription>
  </Alert>
  <Alert variant="warning">
    <AlertTitle>Warning</AlertTitle>
    <AlertDescription>Your subscription expires in 3 days.</AlertDescription>
  </Alert>
  <Alert variant="error">
    <AlertTitle>Error</AlertTitle>
    <AlertDescription>Failed to save. Please try again.</AlertDescription>
  </Alert>
</div>`,
      },
      {
        id: 'without-title',
        title: 'Without Title',
        description: 'Alerts work with just a description for simpler messages.',
        code: `<Alert variant="info">
  <AlertDescription>This is a simple alert without a title.</AlertDescription>
</Alert>`,
      },
    ],
  },
  {
    id: 'progress',
    name: 'Progress',
    description: 'Linear progress indicator with determinate and indeterminate modes. Use for file uploads, form steps, and loading states.',
    category: 'feedback',
    import: "import { Progress } from 'onyxkit';",
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Current progress value' },
      { name: 'max', type: 'number', default: '100', description: 'Maximum value' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Bar thickness' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Indeterminate animation' },
      { name: 'classNames', type: "SlotClassNames<ProgressSlot>", description: 'Per-slot class overrides. Slots: `base`, `indicator`.' },
    ],
    examples: [
      {
        id: 'sizes',
        title: 'Sizes',
        description: 'Three bar thicknesses for different contexts.',
        code: `<div className="space-y-3 max-w-sm">
  <Progress value={65} size="sm" />
  <Progress value={65} size="md" />
  <Progress value={65} size="lg" />
</div>`,
      },
      {
        id: 'values',
        title: 'Values',
        description: 'Determinate progress with different completion levels.',
        code: `<div className="space-y-3 max-w-sm">
  <Progress value={0} />
  <Progress value={25} />
  <Progress value={50} />
  <Progress value={75} />
  <Progress value={100} />
</div>`,
      },
      {
        id: 'indeterminate',
        title: 'Indeterminate',
        description: 'Use when progress duration is unknown.',
        code: `<div className="max-w-sm">
  <Progress indeterminate />
</div>`,
      },
    ],
  },
  {
    id: 'toast',
    name: 'Toast',
    description: 'Stacked notification system with auto-dismiss.',
    category: 'feedback',
    import: "import { ToastProvider, useToast } from 'onyxkit';",
    props: [
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Toast style' },
      { name: 'title', type: 'string', description: 'Toast heading' },
      { name: 'description', type: 'string', description: 'Toast body text' },
      { name: 'duration', type: 'number', default: '5000', description: 'Auto-dismiss delay in ms' },
      { name: 'classNames', type: "SlotClassNames<ToastSlot>", description: 'Per-slot class overrides. Slots: `base`, `row`, `content`, `title`, `description`, `actions`, `action`, `close`.' },
      { name: 'id', type: "string", required: true, description: 'Element id. Auto-generated when omitted, and linked to the label.' },
      { name: 'action', type: "React.ReactNode", description: 'Action element rendered alongside the content.' },
      { name: 'onDismiss', type: "(id: string) => void", description: 'Called when the user dismisses it.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Call addToast from useToast anywhere inside a ToastProvider. Wrap your app once at the root.",
        code: "const { addToast } = useToast();\n\n<div className=\"flex flex-wrap gap-2\">\n  <Button\n    size=\"sm\"\n    onClick={() => addToast({ title: 'Saved', description: 'Your changes are live.' })}\n  >\n    Show toast\n  </Button>\n  <Button\n    size=\"sm\"\n    variant=\"outline\"\n    onClick={() =>\n      addToast({\n        variant: 'error',\n        title: 'Delete failed',\n        description: 'The project could not be removed.',\n      })\n    }\n  >\n    Error toast\n  </Button>\n</div>",
      },
      {
        id: 'with-action',
        title: "With Action",
        description: "Pass an action element to offer an undo or follow-up.",
        code: "const { addToast } = useToast();\n\n<Button\n  size=\"sm\"\n  variant=\"outline\"\n  onClick={() =>\n    addToast({\n      title: 'Message archived',\n      action: <Button size=\"sm\" variant=\"ghost\">Undo</Button>,\n      duration: 6000,\n    })\n  }\n>\n  Archive with undo\n</Button>",
      },
    ],
    subComponents: ['ToastProvider', 'useToast'],
  },

  // Navigation
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    description: 'Path navigation with separators and ellipsis. Helps users understand their location within a hierarchy and navigate back.',
    category: 'navigation',
    import: "import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from 'onyxkit';",
    props: [],
    subComponents: ['BreadcrumbList', 'BreadcrumbItem', 'BreadcrumbLink', 'BreadcrumbPage', 'BreadcrumbSeparator', 'BreadcrumbEllipsis'],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A standard breadcrumb trail with clickable links and current page.',
        code: `import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from 'onyxkit';

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="#">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbLink href="#">Products</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Electronics</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`,
      },
    ],
  },
  {
    id: 'pagination',
    name: 'Pagination',
    description: 'Page number controls with ellipsis and prev/next. Use for splitting large datasets across multiple pages.',
    category: 'navigation',
    import: "import { Pagination } from 'onyxkit';",
    props: [
      { name: 'currentPage', type: 'number', description: 'Active page number', required: true },
      { name: 'totalPages', type: 'number', description: 'Total page count', required: true },
      { name: 'onPageChange', type: '(page: number) => void', description: 'Page change handler', required: true },
      { name: 'siblingCount', type: 'number', default: '1', description: 'Sibling pages shown' },
      { name: 'showPreviousNext', type: "boolean", description: 'Render the previous/next arrow buttons.' },
      { name: 'classNames', type: "SlotClassNames<PaginationSlot>", description: 'Per-slot class overrides. Slots: `base`, `item`, `prev`, `next`, `ellipsis`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'Controlled pagination with page change handling.',
        code: `import { useState } from 'react';
import { Pagination } from 'onyxkit';

const [page, setPage] = useState(3);

<Pagination
  currentPage={page}
  totalPages={10}
  onPageChange={setPage}
/>`,
      },
      {
        id: 'sibling-count',
        title: 'Sibling Count',
        description: 'Adjust how many page numbers appear around the current page.',
        code: `import { useState } from 'react';
import { Pagination } from 'onyxkit';

const [page, setPage] = useState(5);

<div className="space-y-3">
  <Pagination currentPage={page} totalPages={20} onPageChange={setPage} siblingCount={1} />
  <Pagination currentPage={page} totalPages={20} onPageChange={setPage} siblingCount={2} />
</div>`,
      },
    ],
  },
  {
    id: 'tabs',
    name: 'Tabs',
    description: 'Tabbed interface with list, trigger, and content panels. Use for organizing content into sections without leaving the page.',
    category: 'navigation',
    import: "import { Tabs, TabsList, TabsTrigger, TabsContent } from 'onyxkit';",
    props: [
      { name: 'value', type: 'string', description: 'Active tab value' },
      { name: 'defaultValue', type: 'string', description: 'Default active tab' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Tab change handler' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Tab layout' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<TabsSlot>", description: 'Per-slot class overrides. Slots: `base`.' },
    ],
    subComponents: ['TabsList', 'TabsTrigger', 'TabsContent'],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A controlled tab group with three panels.',
        code: `import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent, Text } from 'onyxkit';

const [val, setVal] = useState('account');

<Tabs value={val} onValueChange={setVal}>
  <TabsList>
    <TabsTrigger value="account">Account</TabsTrigger>
    <TabsTrigger value="password">Password</TabsTrigger>
    <TabsTrigger value="settings">Settings</TabsTrigger>
  </TabsList>
  <TabsContent value="account">
    <Text size="sm">Manage your account settings and preferences.</Text>
  </TabsContent>
  <TabsContent value="password">
    <Text size="sm">Change your password and security options.</Text>
  </TabsContent>
  <TabsContent value="settings">
    <Text size="sm">Configure app-wide settings and integrations.</Text>
  </TabsContent>
</Tabs>`,
      },
      {
        id: 'vertical',
        title: 'Vertical',
        description: 'Vertical orientation for side navigation layouts.',
        code: `<Tabs orientation="vertical" defaultValue="general">
  <TabsList>
    <TabsTrigger value="general">General</TabsTrigger>
    <TabsTrigger value="security">Security</TabsTrigger>
    <TabsTrigger value="billing">Billing</TabsTrigger>
  </TabsList>
  <TabsContent value="general">
    <p className="text-sm text-onyx-text-muted">General settings content.</p>
  </TabsContent>
  <TabsContent value="security">
    <p className="text-sm text-onyx-text-muted">Security settings content.</p>
  </TabsContent>
  <TabsContent value="billing">
    <p className="text-sm text-onyx-text-muted">Billing settings content.</p>
  </TabsContent>
</Tabs>`,
      },
    ],
  },
  {
    id: 'stepper',
    name: 'Stepper',
    description: 'Progress indicator for multi-step workflows.',
    category: 'navigation',
    import: "import { Stepper } from 'onyxkit';",
    props: [
      { name: 'steps', type: 'Step[]', description: 'Array of step objects', required: true },
      { name: 'currentStep', type: 'number', description: 'Active step index (0-based)', required: true },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Layout direction' },
      { name: 'classNames', type: "SlotClassNames<StepperSlot>", description: 'Per-slot class overrides. Slots: `base`, `step`, `indicator`, `content`, `title`, `description`, `connector`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Show progress through a multi-step flow.",
        code: "<div className=\"w-full\">\n  <Stepper\n    currentStep={1}\n    steps={[\n      { title: 'Account', description: 'Create your login' },\n      { title: 'Profile', description: 'Tell us about you' },\n      { title: 'Billing', description: 'Add a payment method' },\n    ]}\n  />\n</div>",
      },
      {
        id: 'vertical',
        title: "Vertical",
        description: "Use orientation=\"vertical\" in narrow columns or sidebars.",
        code: "<div className=\"w-full max-w-xs\">\n  <Stepper\n    orientation=\"vertical\"\n    currentStep={2}\n    steps={[\n      { title: 'Order placed' },\n      { title: 'Packed' },\n      { title: 'Shipped' },\n      { title: 'Delivered' },\n    ]}\n  />\n</div>",
      },
    ],
  },

  // Overlay
  {
    id: 'dialog',
    name: 'Dialog',
    description: 'Modal dialog with portal-based overlay. Use for confirmations, forms, and focused tasks that require user attention.',
    category: 'overlay',
    import: "import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state', required: true },
      { name: 'onClose', type: '() => void', description: 'Close handler', required: true },
      { name: 'children', type: 'ReactNode', description: 'Dialog content', required: true },
      { name: 'classNames', type: "SlotClassNames<DialogSlot>", description: 'Per-slot class overrides. Slots: `base`, `overlay`, `content`.' },
      { name: 'container', type: 'HTMLElement | null', default: 'document.body', description: 'Element the dialog is portalled into. Pass one to render inside a scoped subtree (an embedded demo, a shadow root, a ThemeProvider). The overlay stays position: fixed unless the container creates a containing block.' },
      { name: 'aria-label', type: 'string', description: 'Accessible name when there is no DialogTitle.' },
      { name: 'aria-labelledby', type: 'string', description: 'Overrides the id wired up from DialogTitle.' },
      { name: 'aria-describedby', type: 'string', description: 'Overrides the id wired up from DialogDescription.' },
    ],
    subComponents: ['DialogHeader', 'DialogTitle', 'DialogDescription', 'DialogFooter'],
    examples: [
      {
        id: 'confirmation',
        title: 'Confirmation',
        description: 'A standard confirmation dialog with destructive action.',
        code: `import { useState } from 'react';
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter, Button } from 'onyxkit';

const [open, setOpen] = useState(false);

<>
  <Button onClick={() => setOpen(true)}>Delete Project</Button>
  <Dialog open={open} onClose={() => setOpen(false)}>
    <DialogHeader>
      <DialogTitle>Delete Project</DialogTitle>
      <DialogDescription>
        This action cannot be undone. This will permanently delete the project and all associated data.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>
        Cancel
      </Button>
      <Button variant="destructive" onClick={() => setOpen(false)}>
        Delete
      </Button>
    </DialogFooter>
  </Dialog>
</>`,
      },
      {
        id: 'with-form',
        title: 'With Form',
        description: 'Dialogs can contain full forms for creating or editing records.',
        code: `import { useState } from 'react';
import { Dialog, DialogHeader, DialogTitle, DialogFooter, Button, Input, Label, Textarea } from 'onyxkit';

const [open, setOpen] = useState(false);

<>
  <Button onClick={() => setOpen(true)}>New Project</Button>
  <Dialog open={open} onClose={() => setOpen(false)}>
    <DialogHeader>
      <DialogTitle>Create Project</DialogTitle>
    </DialogHeader>
    <div className="space-y-4 px-6 py-2">
      <div className="space-y-1.5">
        <Label>Project name</Label>
        <Input placeholder="My awesome project" />
      </div>
      <div className="space-y-1.5">
        <Label>Description</Label>
        <Textarea placeholder="Describe your project..." rows={3} />
      </div>
    </div>
    <DialogFooter>
      <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
      <Button onClick={() => setOpen(false)}>Create</Button>
    </DialogFooter>
  </Dialog>
</>`,
      },
    ],
  },
  {
    id: 'sheet',
    name: 'Sheet',
    description: 'Side-sliding panel with overlay backdrop.',
    category: 'overlay',
    import: "import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state', required: true },
      { name: 'onClose', type: '() => void', description: 'Close handler', required: true },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<SheetSlot>", description: 'Per-slot class overrides. Slots: `base`, `overlay`.' },
    ],
    examples: [
      {
        id: 'sides',
        title: "Sides",
        description: "A panel that slides in from any edge.",
        code: "const [side, setSide] = useState<'left' | 'right' | 'top' | 'bottom' | null>(null);\n\n<div className=\"flex flex-wrap gap-2\">\n  {(['left', 'right', 'top', 'bottom'] as const).map((s) => (\n    <Button key={s} size=\"sm\" variant=\"outline\" onClick={() => setSide(s)}>\n      {s}\n    </Button>\n  ))}\n  <Sheet open={side !== null} onClose={() => setSide(null)}>\n    <SheetContent side={side ?? 'right'}>\n      <SheetHeader>\n        <SheetTitle>Edit profile</SheetTitle>\n        <SheetDescription>\n          Make changes to your profile here.\n        </SheetDescription>\n      </SheetHeader>\n      <SheetClose>Close</SheetClose>\n    </SheetContent>\n  </Sheet>\n</div>",
      },
    ],
    subComponents: ['SheetContent', 'SheetHeader', 'SheetTitle', 'SheetDescription', 'SheetFooter', 'SheetClose'],
  },
  {
    id: 'dropdown-menu',
    name: 'DropdownMenu',
    description: 'Button-triggered menu with items and separators.',
    category: 'overlay',
    import: "import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Default open state' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Open state change' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A menu anchored to its trigger, with optional keyboard shortcut hints.",
        code: "<DropdownMenu>\n  <DropdownMenuTrigger>Options</DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuLabel>My account</DropdownMenuLabel>\n    <DropdownMenuSeparator />\n    <DropdownMenuItem shortcut=\"\u2318P\">Profile</DropdownMenuItem>\n    <DropdownMenuItem shortcut=\"\u2318S\">Settings</DropdownMenuItem>\n    <DropdownMenuSeparator />\n    <DropdownMenuItem disabled>Sign out</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>",
      },
    ],
    subComponents: ['DropdownMenuTrigger', 'DropdownMenuContent', 'DropdownMenuItem', 'DropdownMenuSeparator', 'DropdownMenuLabel'],
  },
  {
    id: 'popover',
    name: 'Popover',
    description: 'Floating content panel anchored to a trigger.',
    category: 'overlay',
    import: "import { Popover, PopoverTrigger, PopoverContent } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Default open state' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Open state change' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Click the trigger to open. Content is portalled and anchored to the trigger, flipping if it would overflow the viewport.",
        code: "<Popover>\n  <PopoverTrigger>\n    <Button variant=\"outline\">Open popover</Button>\n  </PopoverTrigger>\n  <PopoverContent className=\"w-64 p-4\">\n    <p className=\"text-sm font-medium text-onyx-text-primary\">Dimensions</p>\n    <p className=\"mt-1 text-sm text-onyx-text-muted\">\n      Set the width and height for the layer.\n    </p>\n  </PopoverContent>\n</Popover>",
      },
      {
        id: 'sides',
        title: "Sides",
        description: "Choose a preferred side; it flips automatically when there is not enough room.",
        code: "<div className=\"flex flex-wrap gap-3\">\n  {(['top', 'bottom', 'left', 'right'] as const).map((side) => (\n    <Popover key={side}>\n      <PopoverTrigger>\n        <Button size=\"sm\" variant=\"outline\">{side}</Button>\n      </PopoverTrigger>\n      <PopoverContent side={side} className=\"px-3 py-2\">\n        <p className=\"text-sm text-onyx-text-secondary\">Side: {side}</p>\n      </PopoverContent>\n    </Popover>\n  ))}\n</div>",
      },
    ],
    subComponents: ['PopoverTrigger', 'PopoverContent'],
  },
  {
    id: 'hover-card',
    name: 'HoverCard',
    description: 'Delayed preview card on hover.',
    category: 'overlay',
    import: "import { HoverCard, HoverCardTrigger, HoverCardContent } from 'onyxkit';",
    props: [
      { name: 'openDelay', type: 'number', default: '300', description: 'Open delay in ms' },
      { name: 'closeDelay', type: 'number', default: '150', description: 'Close delay in ms' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<HoverCardSlot>", description: 'Per-slot class overrides. Slots: `base`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Reveals extra detail on hover or focus, after a short delay.",
        code: "<HoverCard>\n  <HoverCardTrigger>\n    <span className=\"text-onyx-accent underline underline-offset-4 cursor-default\">\n      @onyxkit\n    </span>\n  </HoverCardTrigger>\n  <HoverCardContent className=\"w-64\">\n    <div className=\"flex gap-3\">\n      <Avatar name=\"Onyx Kit\" size=\"md\" />\n      <div>\n        <p className=\"text-sm font-medium text-onyx-text-primary\">onyxkit</p>\n        <p className=\"text-xs text-onyx-text-muted\">\n          A lightweight React component library.\n        </p>\n      </div>\n    </div>\n  </HoverCardContent>\n</HoverCard>",
      },
    ],
    subComponents: ['HoverCardTrigger', 'HoverCardContent'],
  },

  // Data Display
  {
    id: 'card',
    name: 'Card',
    description: 'Composable content container — header with leading media and a trailing action, title, description, media, content and footer, all sharing one size scale.',
    category: 'data-display',
    import: "import { Card, CardHeader, CardTitle, CardDescription, CardMedia, CardContent, CardFooter } from 'onyxkit';",
    props: [
      { name: 'variant', type: "'default' | 'elevated' | 'ghost' | 'outline' | 'accent'", default: "'default'", description: 'Visual treatment. `accent` tints the card that should pull focus.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Padding and type scale, inherited by the header, content and footer' },
      { name: 'interactive', type: 'boolean', default: 'false', description: 'Hover, press and focus affordances, and makes the card keyboard-operable with Enter and Space' },
      { name: 'action', type: 'React.ReactNode', description: 'Trailing area in the header for a menu, badge or button (CardHeader)' },
      { name: 'media', type: 'React.ReactNode', description: 'Leading icon or avatar in the header (CardHeader)' },
      { name: 'divider', type: 'boolean', default: 'false', description: 'Hairline under the header or above the footer (CardHeader / CardFooter)' },
      { name: 'as', type: "'h2' | 'h3' | 'h4' | 'h5' | 'h6'", default: "'h3'", description: 'Heading level, so the card fits the page outline (CardTitle)' },
      { name: 'ratio', type: 'string', default: "'16/9'", description: 'Aspect ratio of the media frame (CardMedia)' },
      { name: 'position', type: "'top' | 'bottom' | 'none'", default: "'top'", description: 'Which card edge the media is flush against, so the right corners round (CardMedia)' },
      { name: 'classNames', type: "SlotClassNames<CardSlot>", description: 'Per-slot class overrides. Slots: `base`.' },
    ],
    subComponents: ['CardHeader', 'CardTitle', 'CardDescription', 'CardMedia', 'CardContent', 'CardFooter'],
    examples: [
      {
        id: 'anatomy',
        title: "Anatomy",
        description: "CardTitle and CardDescription take their size from the card, so you stop hand-rolling heading classes.",
        code: "<Card className=\"max-w-sm\">\n  <CardHeader>\n    <CardTitle>Deployment</CardTitle>\n    <CardDescription>Last shipped 3 minutes ago</CardDescription>\n  </CardHeader>\n  <CardContent>Every push to main builds and deploys automatically.</CardContent>\n  <CardFooter divider>\n    <Button size=\"sm\">View logs</Button>\n    <Button size=\"sm\" variant=\"ghost\">Settings</Button>\n  </CardFooter>\n</Card>",
      },
      {
        id: 'variants',
        title: "Variants",
        description: "Five treatments, from flat to accent-tinted.",
        code: "{(['default', 'elevated', 'outline', 'ghost', 'accent'] as const).map((v) => (\n  <Card key={v} variant={v}>\n    <CardHeader>\n      <CardTitle>{v}</CardTitle>\n      <CardDescription>variant=\"{v}\"</CardDescription>\n    </CardHeader>\n  </Card>\n))}",
      },
      {
        id: 'stats',
        title: "Metric Cards",
        description: "The everyday dashboard card \u2014 a label, a number, and the delta in the header action.",
        code: "<Card size=\"sm\">\n  <CardHeader action={<Badge variant=\"success\">+12%</Badge>}>\n    <CardDescription>Revenue</CardDescription>\n    <CardTitle className=\"text-2xl tabular-nums\">\u00a348.2k</CardTitle>\n  </CardHeader>\n</Card>",
      },
      {
        id: 'media',
        title: "With Media",
        description: "CardMedia sits flush to the edge and rounds the corners on its own side.",
        code: "<Card className=\"max-w-sm\">\n  <CardMedia ratio=\"16/9\">\n    <img src=\"/photo.jpg\" alt=\"\" />\n  </CardMedia>\n  <CardHeader>\n    <CardTitle>Northern lights</CardTitle>\n    <CardDescription>Troms\u00f8, Norway \u00b7 March 2024</CardDescription>\n  </CardHeader>\n  <CardFooter>\n    <Badge variant=\"secondary\">Travel</Badge>\n    <Badge variant=\"secondary\">Photography</Badge>\n  </CardFooter>\n</Card>",
      },
      {
        id: 'interactive',
        title: "Interactive",
        description: "Set interactive for a clickable card: it lifts on hover, presses on click, takes focus, and responds to Enter and Space.",
        code: "<Card\n  interactive\n  variant={picked === p.name ? 'accent' : 'default'}\n  onClick={() => setPicked(p.name)}\n>\n  <CardHeader media={<Avatar name={p.name} size=\"sm\" />}>\n    <CardTitle>{p.name}</CardTitle>\n    <CardDescription>{p.role}</CardDescription>\n  </CardHeader>\n</Card>",
      },
      {
        id: 'header-action',
        title: "Header Action",
        description: "CardHeader takes leading media and a trailing action, so the title sits between them.",
        code: "<Card className=\"max-w-sm\">\n  <CardHeader\n    media={<Avatar name=\"Grace Hopper\" size=\"sm\" />}\n    action={<Button size=\"sm\" variant=\"ghost\">Follow</Button>}\n    divider\n  >\n    <CardTitle>Grace Hopper</CardTitle>\n    <CardDescription>Compilers, COBOL, nanoseconds</CardDescription>\n  </CardHeader>\n  <CardContent>Joined March 2024</CardContent>\n</Card>",
      },
      {
        id: 'sizes',
        title: "Sizes",
        description: "One prop moves the padding and the type together.",
        code: "{(['sm', 'md', 'lg'] as const).map((size) => (\n  <Card key={size} size={size}>\n    <CardHeader>\n      <CardTitle>size=\"{size}\"</CardTitle>\n      <CardDescription>Padding and type scale together.</CardDescription>\n    </CardHeader>\n  </Card>\n))}",
      },
    ]
  },
  {
    id: 'data-table',
    name: 'DataTable',
    description: 'A full-featured data grid built on the Table primitives: sorting (single or multi-column), global and per-column filtering, pagination, row selection, expandable rows, column visibility and column resizing — plus loading, empty and footer states.',
    category: 'data-display',
    import: "import { DataTable } from 'onyxkit';",
    props: [
      { name: 'columns', type: 'DataTableColumn<T>[]', required: true, description: 'Column definitions: key, header, cell renderer, accessor, sortable, filterable, align, width, footer.' },
      { name: 'data', type: 'T[]', required: true, description: 'Row data.' },
      { name: 'rowKey', type: '(row: T, index: number) => string', description: 'Stable identity per row. Defaults to the array index — set this when using selection or expansion.' },
      { name: 'sortable', type: 'boolean', default: 'true', description: 'Enable click-to-sort on columns that do not opt out.' },
      { name: 'multiSort', type: 'boolean', default: 'false', description: 'Stack sorts across columns; a rank badge shows the order.' },
      { name: 'defaultSort', type: 'SortState[]', description: 'Initial sort when uncontrolled.' },
      { name: 'sort', type: 'SortState[]', description: 'Controlled sort state.' },
      { name: 'onSortChange', type: '(sort: SortState[]) => void', description: 'Called with the next sort state.' },
      { name: 'searchable', type: 'boolean', default: 'false', description: 'Show a global search box in the toolbar.' },
      { name: 'columnFilters', type: 'boolean', default: 'false', description: 'Render a filter input under each filterable column header.' },
      { name: 'paginated', type: 'boolean', default: 'false', description: 'Enable the pagination bar.' },
      { name: 'pageSize', type: 'number', default: '10', description: 'Rows per page.' },
      { name: 'pageSizeOptions', type: 'number[]', default: '[5, 10, 25, 50]', description: 'Choices in the rows-per-page selector.' },
      { name: 'selectionMode', type: "'none' | 'single' | 'multiple'", default: "'none'", description: 'Row selection behaviour. Multiple adds a select-all checkbox with an indeterminate state.' },
      { name: 'selectedKeys', type: 'string[]', description: 'Controlled selection.' },
      { name: 'onSelectionChange', type: '(keys: string[]) => void', description: 'Called with the next selected row keys.' },
      { name: 'expandedContent', type: '(row: T) => ReactNode', description: 'Renders a detail row beneath each row and adds an expander column.' },
      { name: 'columnVisibility', type: 'boolean', default: 'false', description: 'Show a Columns menu for toggling column visibility.' },
      { name: 'resizableColumns', type: 'boolean', default: 'false', description: 'Drag column edges to resize.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Row density.' },
      { name: 'striped', type: 'boolean', default: 'false', description: 'Zebra striping.' },
      { name: 'gridlines', type: 'boolean', default: 'false', description: 'Vertical gridlines.' },
      { name: 'stickyHeader', type: 'boolean', default: 'false', description: 'Pin the header while the body scrolls.' },
      { name: 'maxHeight', type: 'number | string', description: 'Scroll container height.' },
      { name: 'loading', type: 'boolean', default: 'false', description: 'Render shimmering skeleton rows.' },
      { name: 'emptyMessage', type: 'ReactNode', default: "'No results.'", description: 'Shown when there are no rows.' },
      { name: 'showFooter', type: 'boolean', default: 'false', description: 'Render a footer row from each column footer.' },
      { name: 'onRowClick', type: '(row: T, index: number) => void', description: 'Row click handler; also sets a pointer cursor.' },
      { name: 'classNames', type: 'SlotClassNames<DataTableSlot>', description: 'Per-slot class overrides. Slots: `base`, `toolbar`, `search`, `table`, `thead`, `headerRow`, `th`, `tbody`, `row`, `cell`, `tfoot`, `empty`, `pagination`, `expandedRow`.' },
    ],
    examples: [
      {
        id: 'sorting',
        title: "Sorting",
        description: "Click a header to sort; click again to reverse, a third time to clear. Set multiSort to stack columns \u2014 a rank badge shows the order.",
        code: "type Row = {\n  id: string; name: string; owner: string;\n  status: 'stable' | 'beta'; downloads: number; updated: string;\n};\n\nconst rows: Row[] = [\n  { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },\n  { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },\n  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },\n  { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },\n  { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },\n  { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },\n];\n\nconst columns: DataTableColumn<Row>[] = [\n  { key: 'name', header: 'Package', sortable: true, cell: (r) => (\n    <span className=\"font-medium text-onyx-text-primary\">{r.name}</span>\n  ) },\n  { key: 'owner', header: 'Owner', sortable: true },\n  { key: 'status', header: 'Status', sortable: true, cell: (r) => (\n    <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>\n  ) },\n  { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',\n    cell: (r) => r.downloads.toLocaleString() },\n  { key: 'updated', header: 'Updated', sortable: true, align: 'right' },\n];\n\n<DataTable\n  columns={columns}\n  data={rows}\n  rowKey={(r) => r.id}\n  multiSort\n  defaultSort={[{ key: 'status', direction: 'asc' }]}\n/>",
      },
      {
        id: 'search-and-filters',
        title: "Search & Column Filters",
        description: "A global search across every column, plus per-column filter inputs.",
        code: "type Row = {\n  id: string; name: string; owner: string;\n  status: 'stable' | 'beta'; downloads: number; updated: string;\n};\n\nconst rows: Row[] = [\n  { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },\n  { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },\n  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },\n  { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },\n  { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },\n  { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },\n];\n\nconst columns: DataTableColumn<Row>[] = [\n  { key: 'name', header: 'Package', sortable: true, cell: (r) => (\n    <span className=\"font-medium text-onyx-text-primary\">{r.name}</span>\n  ) },\n  { key: 'owner', header: 'Owner', sortable: true },\n  { key: 'status', header: 'Status', sortable: true, cell: (r) => (\n    <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>\n  ) },\n  { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',\n    cell: (r) => r.downloads.toLocaleString() },\n  { key: 'updated', header: 'Updated', sortable: true, align: 'right' },\n];\n\n<DataTable\n  columns={columns}\n  data={rows}\n  rowKey={(r) => r.id}\n  searchable\n  columnFilters\n  searchPlaceholder=\"Search packages\u2026\"\n/>",
      },
      {
        id: 'pagination',
        title: "Pagination",
        description: "A pagination bar with a rows-per-page selector and a live result range.",
        code: "type Row = {\n  id: string; name: string; owner: string;\n  status: 'stable' | 'beta'; downloads: number; updated: string;\n};\n\nconst rows: Row[] = [\n  { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },\n  { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },\n  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },\n  { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },\n  { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },\n  { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },\n];\n\nconst columns: DataTableColumn<Row>[] = [\n  { key: 'name', header: 'Package', sortable: true, cell: (r) => (\n    <span className=\"font-medium text-onyx-text-primary\">{r.name}</span>\n  ) },\n  { key: 'owner', header: 'Owner', sortable: true },\n  { key: 'status', header: 'Status', sortable: true, cell: (r) => (\n    <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>\n  ) },\n  { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',\n    cell: (r) => r.downloads.toLocaleString() },\n  { key: 'updated', header: 'Updated', sortable: true, align: 'right' },\n];\n\n<DataTable\n  columns={columns}\n  data={rows}\n  rowKey={(r) => r.id}\n  paginated\n  pageSize={3}\n  pageSizeOptions={[3, 5, 10]}\n/>",
      },
      {
        id: 'selection',
        title: "Row Selection",
        description: "Checkbox selection with a select-all that goes indeterminate on partial pages. Use selectionMode=\"single\" for radio behaviour.",
        code: "type Row = {\n  id: string; name: string; owner: string;\n  status: 'stable' | 'beta'; downloads: number; updated: string;\n};\n\nconst rows: Row[] = [\n  { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },\n  { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },\n  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },\n  { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },\n  { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },\n  { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },\n];\n\nconst columns: DataTableColumn<Row>[] = [\n  { key: 'name', header: 'Package', sortable: true, cell: (r) => (\n    <span className=\"font-medium text-onyx-text-primary\">{r.name}</span>\n  ) },\n  { key: 'owner', header: 'Owner', sortable: true },\n  { key: 'status', header: 'Status', sortable: true, cell: (r) => (\n    <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>\n  ) },\n  { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',\n    cell: (r) => r.downloads.toLocaleString() },\n  { key: 'updated', header: 'Updated', sortable: true, align: 'right' },\n];\n\nconst [selected, setSelected] = useState<string[]>(['1']);\n\n<div className=\"w-full space-y-3\">\n  <DataTable\n    columns={columns}\n    data={rows}\n    rowKey={(r) => r.id}\n    selectionMode=\"multiple\"\n    selectedKeys={selected}\n    onSelectionChange={setSelected}\n  />\n  <p className=\"text-sm text-onyx-text-muted\">\n    Selected: {selected.length ? selected.join(', ') : 'none'}\n  </p>\n</div>",
      },
      {
        id: 'expandable',
        title: "Expandable Rows",
        description: "Return content from expandedContent and an expander column is added automatically.",
        code: "type Row = {\n  id: string; name: string; owner: string;\n  status: 'stable' | 'beta'; downloads: number; updated: string;\n};\n\nconst rows: Row[] = [\n  { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },\n  { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },\n  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },\n  { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },\n  { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },\n  { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },\n];\n\nconst columns: DataTableColumn<Row>[] = [\n  { key: 'name', header: 'Package', sortable: true, cell: (r) => (\n    <span className=\"font-medium text-onyx-text-primary\">{r.name}</span>\n  ) },\n  { key: 'owner', header: 'Owner', sortable: true },\n  { key: 'status', header: 'Status', sortable: true, cell: (r) => (\n    <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>\n  ) },\n  { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',\n    cell: (r) => r.downloads.toLocaleString() },\n  { key: 'updated', header: 'Updated', sortable: true, align: 'right' },\n];\n\n<DataTable\n  columns={columns}\n  data={rows.slice(0, 4)}\n  rowKey={(r) => r.id}\n  expandedContent={(r) => (\n    <div className=\"space-y-1 text-sm\">\n      <p className=\"font-medium text-onyx-text-primary\">{r.name}</p>\n      <p className=\"text-onyx-text-muted\">\n        Maintained by {r.owner} \u2014 {r.downloads.toLocaleString()} downloads, last updated {r.updated}.\n      </p>\n    </div>\n  )}\n/>",
      },
      {
        id: 'column-tools',
        title: "Column Visibility & Resizing",
        description: "Toggle columns from the Columns menu, and drag any column edge to resize it.",
        code: "type Row = {\n  id: string; name: string; owner: string;\n  status: 'stable' | 'beta'; downloads: number; updated: string;\n};\n\nconst rows: Row[] = [\n  { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },\n  { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },\n  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },\n  { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },\n  { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },\n  { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },\n];\n\nconst columns: DataTableColumn<Row>[] = [\n  { key: 'name', header: 'Package', sortable: true, cell: (r) => (\n    <span className=\"font-medium text-onyx-text-primary\">{r.name}</span>\n  ) },\n  { key: 'owner', header: 'Owner', sortable: true },\n  { key: 'status', header: 'Status', sortable: true, cell: (r) => (\n    <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>\n  ) },\n  { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',\n    cell: (r) => r.downloads.toLocaleString() },\n  { key: 'updated', header: 'Updated', sortable: true, align: 'right' },\n];\n\n<DataTable\n  columns={columns}\n  data={rows}\n  rowKey={(r) => r.id}\n  columnVisibility\n  resizableColumns\n  searchable\n/>",
      },
      {
        id: 'states',
        title: "Loading & Empty States",
        description: "Skeleton rows while data is in flight, and a configurable empty message.",
        code: "const [loading, setLoading] = useState(true);\n\n<div className=\"w-full space-y-3\">\n  <Button size=\"sm\" variant=\"outline\" onClick={() => setLoading((v) => !v)}>\n    {loading ? 'Show empty state' : 'Show loading state'}\n  </Button>\n  <DataTable\n    columns={[\n      { key: 'name', header: 'Package' },\n      { key: 'owner', header: 'Owner' },\n      { key: 'status', header: 'Status' },\n    ]}\n    data={[]}\n    loading={loading}\n    loadingRows={4}\n    emptyMessage=\"No packages match your filters.\"\n  />\n</div>",
      },
      {
        id: 'everything',
        title: "Everything At Once",
        description: "Sorting, search, pagination, selection, expansion, column tools, sticky header, striping and a footer \u2014 together.",
        code: "type Row = {\n  id: string; name: string; owner: string;\n  status: 'stable' | 'beta'; downloads: number; updated: string;\n};\n\nconst rows: Row[] = [\n  { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },\n  { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },\n  { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },\n  { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },\n  { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },\n  { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },\n];\n\nconst columns: DataTableColumn<Row>[] = [\n  { key: 'name', header: 'Package', sortable: true, cell: (r) => (\n    <span className=\"font-medium text-onyx-text-primary\">{r.name}</span>\n  ) },\n  { key: 'owner', header: 'Owner', sortable: true },\n  { key: 'status', header: 'Status', sortable: true, cell: (r) => (\n    <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>\n  ) },\n  { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',\n    cell: (r) => r.downloads.toLocaleString() },\n  { key: 'updated', header: 'Updated', sortable: true, align: 'right' },\n];\n\nconst [selected, setSelected] = useState<string[]>([]);\n\n<DataTable\n  columns={columns.map((c) =>\n    c.key === 'downloads'\n      ? { ...c, footer: rows.reduce((n, r) => n + r.downloads, 0).toLocaleString() }\n      : c.key === 'name'\n      ? { ...c, footer: 'Total' }\n      : c\n  )}\n  data={rows}\n  rowKey={(r) => r.id}\n  multiSort\n  searchable\n  paginated\n  pageSize={4}\n  selectionMode=\"multiple\"\n  selectedKeys={selected}\n  onSelectionChange={setSelected}\n  expandedContent={(r) => (\n    <p className=\"text-sm text-onyx-text-muted\">\n      {r.name} is maintained by {r.owner}.\n    </p>\n  )}\n  columnVisibility\n  resizableColumns\n  stickyHeader\n  maxHeight={260}\n  striped\n  showFooter\n/>",
      },
    ],
  },

  {
    id: 'tree-view',
    name: 'TreeView',
    description: 'An accessible hierarchical tree: single, multiple or checkbox selection with cascading, full keyboard navigation, filtering with match highlighting, custom icons, trailing content, disabled nodes and indent guides. Follows the WAI-ARIA tree pattern.',
    category: 'data-display',
    import: "import { TreeView } from 'onyxkit';",
    props: [
      { name: 'nodes', type: 'TreeNode[]', required: true, description: 'Tree data: id, label, children, icon, disabled, trailing.' },
      { name: 'selectionMode', type: "'none' | 'single' | 'multiple' | 'checkbox'", default: "'single'", description: 'How nodes are selected. `none` makes a click toggle expansion instead.' },
      { name: 'selectedIds', type: 'string[]', description: 'Controlled selection.' },
      { name: 'defaultSelectedIds', type: 'string[]', default: '[]', description: 'Initial selection when uncontrolled.' },
      { name: 'onSelectionChange', type: '(ids: string[]) => void', description: 'Called with the next selected ids.' },
      { name: 'cascadeSelection', type: 'boolean', default: 'true', description: 'In checkbox mode, selecting a branch selects all descendants; partially selected branches show an indeterminate box.' },
      { name: 'expandedIds', type: 'string[]', description: 'Controlled expansion.' },
      { name: 'defaultExpandedIds', type: 'string[]', default: '[]', description: 'Branches open on first render.' },
      { name: 'onExpandedChange', type: '(ids: string[]) => void', description: 'Called with the next expanded ids.' },
      { name: 'filter', type: 'string', description: 'Shows only matching nodes and their ancestors, auto-expanded, with the match highlighted.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Row density and icon scale.' },
      { name: 'showGuides', type: 'boolean', default: 'true', description: 'Vertical guide lines marking each level of nesting.' },
      { name: 'indent', type: 'number', default: '16', description: 'Indentation per level, in px.' },
      { name: 'emptyMessage', type: 'ReactNode', default: "'No matches.'", description: 'Shown when the filter matches nothing.' },
      { name: 'classNames', type: 'SlotClassNames<TreeViewSlot>', description: 'Per-slot class overrides. Slots: `base`, `item`, `node`, `expander`, `checkbox`, `icon`, `label`, `trailing`, `children`, `empty`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Click a row to select it; click the chevron to expand. Selecting and expanding are separate actions, so a folder can be selected without opening it.",
        code: "const tree = [\n  {\n    id: 'src', label: 'src', children: [\n      { id: 'components', label: 'components', children: [\n        { id: 'button', label: 'Button.tsx' },\n        { id: 'card', label: 'Card.tsx' },\n        { id: 'table', label: 'Table.tsx' },\n      ]},\n      { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },\n      { id: 'index', label: 'index.ts' },\n    ],\n  },\n  { id: 'readme', label: 'README.md' },\n  { id: 'lock', label: 'package-lock.json', disabled: true },\n];\n\nconst [selected, setSelected] = useState<string[]>(['button']);\n\n<div className=\"w-full max-w-xs\">\n  <TreeView\n    nodes={tree}\n    selectedIds={selected}\n    onSelectionChange={setSelected}\n    defaultExpandedIds={['src', 'components']}\n  />\n</div>",
      },
      {
        id: 'checkbox',
        title: "Checkbox Selection",
        description: "Checkbox mode with cascading: ticking a folder selects everything inside it, and a partly selected folder shows an indeterminate box.",
        code: "const tree = [\n  {\n    id: 'src', label: 'src', children: [\n      { id: 'components', label: 'components', children: [\n        { id: 'button', label: 'Button.tsx' },\n        { id: 'card', label: 'Card.tsx' },\n        { id: 'table', label: 'Table.tsx' },\n      ]},\n      { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },\n      { id: 'index', label: 'index.ts' },\n    ],\n  },\n  { id: 'readme', label: 'README.md' },\n  { id: 'lock', label: 'package-lock.json', disabled: true },\n];\n\nconst [selected, setSelected] = useState<string[]>([]);\n\n<div className=\"w-full max-w-xs space-y-3\">\n  <TreeView\n    nodes={tree}\n    selectionMode=\"checkbox\"\n    selectedIds={selected}\n    onSelectionChange={setSelected}\n    defaultExpandedIds={['src', 'components']}\n  />\n  <p className=\"text-xs text-onyx-text-muted\">{selected.length} selected</p>\n</div>",
      },
      {
        id: 'filter',
        title: "Filter",
        description: "Type to filter. Matching nodes stay visible along with their ancestors, branches auto-expand, and the matched run is highlighted.",
        code: "const tree = [\n  {\n    id: 'src', label: 'src', children: [\n      { id: 'components', label: 'components', children: [\n        { id: 'button', label: 'Button.tsx' },\n        { id: 'card', label: 'Card.tsx' },\n        { id: 'table', label: 'Table.tsx' },\n      ]},\n      { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },\n      { id: 'index', label: 'index.ts' },\n    ],\n  },\n  { id: 'readme', label: 'README.md' },\n  { id: 'lock', label: 'package-lock.json', disabled: true },\n];\n\nconst [query, setQuery] = useState('ca');\n\n<div className=\"w-full max-w-xs space-y-3\">\n  <Input inputSize=\"sm\" value={query} placeholder=\"Filter files\u2026\"\n    onChange={(e) => setQuery(e.target.value)} />\n  <TreeView nodes={tree} filter={query} />\n</div>",
      },
      {
        id: 'icons',
        title: "Icons & Trailing Content",
        description: "Each node takes a custom icon and trailing content \u2014 a count, badge or action.",
        code: "<div className=\"w-full max-w-xs\">\n  <TreeView\n    defaultExpandedIds={['inbox']}\n    nodes={[\n      {\n        id: 'inbox', label: 'Inbox', trailing: <Badge variant=\"secondary\">12</Badge>,\n        icon: (\n          <svg viewBox=\"0 0 24 24\" fill=\"none\" className=\"h-full w-full\">\n            <path d=\"M3 13h4l2 3h6l2-3h4M3 13l2.5-7h13L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Z\" stroke=\"currentColor\" strokeWidth=\"1.6\" strokeLinejoin=\"round\" />\n          </svg>\n        ),\n        children: [\n          { id: 'starred', label: 'Starred', trailing: <Badge variant=\"warning\">3</Badge> },\n          { id: 'archive', label: 'Archive' },\n        ],\n      },\n      { id: 'sent', label: 'Sent' },\n      { id: 'trash', label: 'Trash', disabled: true },\n    ]}\n  />\n</div>",
      },
      {
        id: 'keyboard',
        title: "Keyboard & Density",
        description: "Full WAI-ARIA tree navigation: arrows to move, Right/Left to expand and collapse, Home/End to jump, Enter or Space to select, and * to expand everything. Click a row, then try the keys.",
        code: "const tree = [\n  {\n    id: 'src', label: 'src', children: [\n      { id: 'components', label: 'components', children: [\n        { id: 'button', label: 'Button.tsx' },\n        { id: 'card', label: 'Card.tsx' },\n        { id: 'table', label: 'Table.tsx' },\n      ]},\n      { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },\n      { id: 'index', label: 'index.ts' },\n    ],\n  },\n  { id: 'readme', label: 'README.md' },\n  { id: 'lock', label: 'package-lock.json', disabled: true },\n];\n\n<div className=\"grid w-full gap-6 sm:grid-cols-2\">\n  {(['sm', 'lg'] as const).map((size) => (\n    <div key={size} className=\"space-y-2\">\n      <p className=\"text-xs text-onyx-text-muted\">size=&quot;{size}&quot;</p>\n      <TreeView nodes={tree} size={size} defaultExpandedIds={['src']} />\n    </div>\n  ))}\n</div>",
      },
    ],
  },

  {
    id: 'accordion',
    name: 'Accordion',
    description: 'Expandable sections with single or multiple open items. Use for FAQs, settings groups, and collapsible content.',
    category: 'data-display',
    import: "import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'onyxkit';",
    props: [
      { name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Expansion mode' },
      { name: 'collapsible', type: 'boolean', default: 'false', description: 'Allow collapsing all (single only)' },
      { name: 'icon', type: "'chevron' | 'plus' | 'none'", default: "'chevron'", description: 'Marker on every trigger. `plus` morphs into a minus when open.' },
      { name: 'iconPosition', type: "'start' | 'end'", default: "'end'", description: 'Which side the marker sits on' },
      { name: 'variant', type: "'default' | 'ghost' | 'separated'", default: "'default'", description: '`separated` gives each item its own card' },
      { name: 'headingLevel', type: '2 | 3 | 4 | 5 | 6', default: '3', description: 'Heading level wrapping each trigger, per the ARIA accordion pattern' },
      { name: 'defaultValue', type: 'string | string[]', description: 'Default open item(s)' },
      { name: 'value', type: "string | string[]", description: 'Controlled value.' },
      { name: 'onValueChange', type: "(value: string | string[]) => void", description: 'Called with the new value when it changes.' },
      { name: 'variant', type: "AccordionVariant", default: "default", description: 'Visual style variant.' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<AccordionSlot>", description: 'Per-slot class overrides. Slots: `base`.' },
    ],
    subComponents: ['AccordionItem', 'AccordionTrigger', 'AccordionContent'],
    examples: [
      {
        id: 'single',
        title: 'Single (Default)',
        description: 'Only one item can be open at a time. Use collapsible to allow closing all items.',
        code: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'onyxkit';

<Accordion type="single" collapsible defaultValue="item-1" className="max-w-sm">
  <AccordionItem value="item-1">
    <AccordionTrigger>Is it accessible?</AccordionTrigger>
    <AccordionContent>Yes. All components follow WAI-ARIA guidelines.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Is it styled?</AccordionTrigger>
    <AccordionContent>Yes. Midnight Ink design system included.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-3">
    <AccordionTrigger>Is it animated?</AccordionTrigger>
    <AccordionContent>CSS transitions only. No JS animation libraries.</AccordionContent>
  </AccordionItem>
</Accordion>`,
      },
      {
        id: 'multiple',
        title: 'Multiple',
        description: 'Allow multiple items to be expanded simultaneously.',
        code: `<Accordion type="multiple" defaultValue={['item-1']} className="max-w-sm">
  <AccordionItem value="item-1">
    <AccordionTrigger>First section</AccordionTrigger>
    <AccordionContent>This section can stay open while others are toggled.</AccordionContent>
  </AccordionItem>
  <AccordionItem value="item-2">
    <AccordionTrigger>Second section</AccordionTrigger>
    <AccordionContent>Multiple sections can be open at the same time.</AccordionContent>
  </AccordionItem>
</Accordion>`,
      },
      {
        id: 'plus-minus',
        title: "Plus / Minus",
        description: "Set icon=\"plus\" for a + that morphs into a \u2212 as the section opens. iconPosition=\"start\" moves it before the label so every heading lines up.",
        code: "<Accordion icon=\"plus\" collapsible>\n  <AccordionItem value=\"a\">\n    <AccordionTrigger>Shipping</AccordionTrigger>\n    <AccordionContent>Free over \u00a350.</AccordionContent>\n  </AccordionItem>\n  <AccordionItem value=\"b\">\n    <AccordionTrigger>Returns</AccordionTrigger>\n    <AccordionContent>30 days, no questions.</AccordionContent>\n  </AccordionItem>\n</Accordion>",
      },
      {
        id: 'separated',
        title: "Separated",
        description: "Each section as its own card, which tints as it opens.",
        code: "<Accordion variant=\"separated\" icon=\"plus\" collapsible defaultValue=\"a\">\n  <AccordionItem value=\"a\">\n    <AccordionTrigger>Billing</AccordionTrigger>\n    <AccordionContent>Cards and invoices.</AccordionContent>\n  </AccordionItem>\n  <AccordionItem value=\"b\">\n    <AccordionTrigger>Members</AccordionTrigger>\n    <AccordionContent>Invite your team.</AccordionContent>\n  </AccordionItem>\n</Accordion>",
      },
    ],
  },
  {
    id: 'collapsible',
    name: 'Collapsible',
    description: 'Simple show/hide container with trigger.',
    category: 'data-display',
    import: "import { Collapsible, CollapsibleTrigger, CollapsibleContent } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled state' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Default state' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Change handler' },
      { name: 'icon', type: "'chevron' | 'plus' | 'none'", default: "'chevron'", description: 'Marker on the trigger. `plus` morphs into a minus when open.' },
      { name: 'iconPosition', type: "'start' | 'end'", default: "'end'", description: 'Which side the marker sits on' },
      { name: 'variant', type: "'plain' | 'card'", default: "'plain'", description: '`card` wraps it in a bordered surface that tints when open' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the trigger' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<CollapsibleSlot>", description: 'Per-slot class overrides. Slots: `base`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A disclosure that shows and hides its content. Uncontrolled via defaultOpen.",
        code: "<div className=\"w-full max-w-md\">\n  <Collapsible defaultOpen>\n    <CollapsibleTrigger>What is onyxkit?</CollapsibleTrigger>\n    <CollapsibleContent>\n      <p className=\"text-sm text-onyx-text-muted\">\n        A lightweight React component library built on Tailwind CSS, with no\n        CSS-in-JS and no runtime style generation.\n      </p>\n    </CollapsibleContent>\n  </Collapsible>\n</div>",
      },
      {
        id: 'controlled',
        title: "Controlled",
        description: "Own the state with open + onOpenChange.",
        code: "const [open, setOpen] = useState(false);\n\n<div className=\"w-full max-w-md space-y-2\">\n  <Collapsible open={open} onOpenChange={setOpen}>\n    <CollapsibleTrigger>Advanced options</CollapsibleTrigger>\n    <CollapsibleContent>\n      <p className=\"text-sm text-onyx-text-muted\">Only shown while open.</p>\n    </CollapsibleContent>\n  </Collapsible>\n  <p className=\"text-xs text-onyx-text-muted\">open: {String(open)}</p>\n</div>",
      },
      {
        id: 'plus-minus',
        title: "Plus / Minus",
        description: "The same marker options as Accordion, in a card that tints when open.",
        code: "<Collapsible variant=\"card\" icon=\"plus\">\n  <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>\n  <CollapsibleContent>\n    Retry policy, timeouts and logging.\n  </CollapsibleContent>\n</Collapsible>",
      },
    ],
    subComponents: ['CollapsibleTrigger', 'CollapsibleContent'],
  },
  {
    id: 'carousel',
    name: 'Carousel',
    description: 'Slideshow with overlaid controls, swipe, dots, and auto-play.',
    category: 'data-display',
    import: "import { Carousel } from 'onyxkit';",
    props: [
      { name: 'autoPlay', type: 'boolean', default: 'false', description: 'Auto-advance slides' },
      { name: 'interval', type: 'number', default: '4000', description: 'Auto-play interval ms' },
      { name: 'showControls', type: 'boolean', default: 'true', description: 'Show prev/next buttons' },
      { name: 'showDots', type: 'boolean', default: 'true', description: 'Show dot indicators' },
      { name: 'controlsPlacement', type: "'overlay' | 'below'", default: "'overlay'", description: 'Float the arrows and dots on the slide, or put them in a row underneath' },
      { name: 'transition', type: "'slide' | 'fade'", default: "'slide'", description: 'Slide horizontally, or cross-fade in place' },
      { name: 'swipeable', type: 'boolean', default: 'true', description: 'Advance by dragging or swiping the viewport' },
      { name: 'classNames', type: "SlotClassNames<CarouselSlot>", description: 'Per-slot class overrides. Slots: `base`, `viewport`, `track`, `slide`, `controls`, `prev`, `next`, `dots`, `dot`.' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Arrow controls and dot indicators for stepping through slides.",
        code: "<div className=\"w-full max-w-md\">\n  <Carousel>\n    {['One', 'Two', 'Three'].map((label) => (\n      <div\n        key={label}\n        className=\"flex h-40 items-center justify-center rounded-onyx-lg border border-onyx-border bg-onyx-surface text-onyx-text-secondary\"\n      >\n        Slide {label}\n      </div>\n    ))}\n  </Carousel>\n</div>",
      },
      {
        id: 'controls-below',
        title: "Controls below",
        description: "Arrows and dots float on the slide by default. Set controlsPlacement=\"below\" to put them in a row underneath instead — useful when the slide content reaches the edges.",
        code: "<div className=\"w-full max-w-md\">\n  <Carousel controlsPlacement=\"below\">\n    {['One', 'Two', 'Three'].map((label) => (\n      <div\n        key={label}\n        className=\"flex h-40 items-center justify-center rounded-onyx-lg border border-onyx-border bg-onyx-surface text-onyx-text-secondary\"\n      >\n        Slide {label}\n      </div>\n    ))}\n  </Carousel>\n</div>",
      },
      {
        id: 'fade',
        title: "Cross-fade",
        description: "transition=\"fade\" stacks the slides and cross-fades between them instead of sliding horizontally. Drag or swipe still works.",
        code: "<div className=\"w-full max-w-md\">\n  <Carousel transition=\"fade\">\n    {['One', 'Two', 'Three'].map((label) => (\n      <div\n        key={label}\n        className=\"flex h-40 items-center justify-center rounded-onyx-lg border border-onyx-border bg-onyx-surface text-onyx-text-secondary\"\n      >\n        Slide {label}\n      </div>\n    ))}\n  </Carousel>\n</div>",
      },
    ],
  },
  {
    id: 'scroll-area',
    name: 'ScrollArea',
    description: 'Custom scrollable container.',
    category: 'data-display',
    import: "import { ScrollArea } from 'onyxkit';",
    props: [
      { name: 'orientation', type: "'vertical' | 'horizontal' | 'both'", default: "'vertical'", description: 'Scroll direction' },
      { name: 'classNames', type: "SlotClassNames<ScrollAreaSlot>", description: 'Per-slot class overrides. Slots: `base`, `viewport`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A scrollable region with themed scrollbars that follow the active theme.",
        code: "<div className=\"w-full max-w-sm\">\n  <ScrollArea className=\"h-40 rounded-onyx-lg border border-onyx-border p-3\">\n    <div className=\"space-y-2\">\n      {Array.from({ length: 20 }, (_, i) => (\n        <p key={i} className=\"text-sm text-onyx-text-secondary\">\n          Item number {i + 1}\n        </p>\n      ))}\n    </div>\n  </ScrollArea>\n</div>",
      },
    ],
  },

  // Advanced
  {
    id: 'command',
    name: 'Command',
    description: 'Cmd+K command palette with search and keyboard navigation.',
    category: 'advanced',
    import: "import { Command, CommandInput, CommandList, CommandGroup, CommandItem, CommandEmpty } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state', required: true },
      { name: 'onClose', type: '() => void', description: 'Close handler', required: true },
      { name: 'placeholder', type: 'string', default: "'Type a command...'", description: 'Search placeholder' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A command palette. Type to filter; groups and shortcut hints are supported.",
        code: "const [open, setOpen] = useState(false);\n\n<div>\n  <Button variant=\"outline\" onClick={() => setOpen(true)}>\n    Open command menu\n  </Button>\n  <Command open={open} onClose={() => setOpen(false)}>\n    <CommandList>\n      <CommandGroup heading=\"Navigation\">\n        <CommandItem shortcut=\"\u2318H\">Go home</CommandItem>\n        <CommandItem shortcut=\"\u2318P\">Go to projects</CommandItem>\n      </CommandGroup>\n      <CommandGroup heading=\"Actions\">\n        <CommandItem shortcut=\"\u2318N\">New file</CommandItem>\n        <CommandItem>Invite teammate</CommandItem>\n      </CommandGroup>\n    </CommandList>\n  </Command>\n</div>",
      },
    ],
    subComponents: ['CommandInput', 'CommandList', 'CommandGroup', 'CommandItem', 'CommandEmpty'],
  },
  {
    id: 'combobox',
    name: 'Combobox',
    description: 'Searchable dropdown with input filtering.',
    category: 'advanced',
    import: "import { Combobox } from 'onyxkit';",
    props: [
      { name: 'options', type: 'ComboboxOption[]', description: 'Dropdown options', required: true },
      { name: 'value', type: 'string', description: 'Selected value' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Change handler' },
      { name: 'placeholder', type: 'string', description: 'Placeholder text' },
      { name: 'disabled', type: "boolean", description: 'Disable interaction.' },
      { name: 'className', type: "string", description: 'Additional Tailwind classes for the root element.' },
      { name: 'classNames', type: "SlotClassNames<ComboboxSlot>", description: 'Per-slot class overrides. Slots: `base`, `trigger`, `value`, `icon`, `content`, `search`, `item`, `empty`, `itemIcon`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A searchable single-select. Type to filter the list.",
        code: "const [value, setValue] = useState('');\n\n<div className=\"w-full max-w-sm\">\n  <Combobox\n    value={value}\n    onValueChange={setValue}\n    placeholder=\"Pick a framework\u2026\"\n    options={[\n      { value: 'react', label: 'React' },\n      { value: 'vue', label: 'Vue' },\n      { value: 'svelte', label: 'Svelte' },\n      { value: 'solid', label: 'Solid' },\n    ]}\n  />\n</div>",
      },
    ],
  },
  {
    id: 'theme-configurator',
    virtual: true,
    name: 'Theme Configurator',
    description: 'Interactive theming playground. Customize colors, radius, and transitions at runtime using the ThemeProvider.',
    category: 'advanced',
    import: "import { ThemeProvider, createTheme } from 'onyxkit';",
    props: [
      { name: 'theme', type: 'OnyxThemeConfig', description: 'Theme configuration object' },
      { name: 'className', type: 'string', description: 'Wrapper className' },
      { name: 'children', type: 'ReactNode', description: 'Child components' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Custom Accent Color',
        description: 'Override the primary accent color for all components in the subtree.',
        code: `import { ThemeProvider, Button, Badge } from 'onyxkit';

<ThemeProvider theme={{ colors: { accent: '#2FA084' } }}>
  <Button>Accent Button</Button>
  <Badge>Themed Badge</Badge>
</ThemeProvider>`,
      },
      {
        id: 'full-theme',
        title: 'Full Theme Override',
        description: 'Override multiple tokens including semantic colors and radius.',
        code: `import { ThemeProvider, createTheme } from 'onyxkit';

const theme = createTheme({
  colors: {
    accent: '#2FA084',
    accentSecondary: '#4A4466',
    danger: '#ef4444',
    success: '#22c55e',
    warning: '#f59e0b',
  },
  radius: {
    base: '8px',
    lg: '14px',
  },
  transitions: {
    fast: '75ms',
    base: '150ms',
    slow: '300ms',
  },
});

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>`,
      },
      {
        id: 'oklch',
        title: 'OKLCH Colors',
        description: 'Use OKLCH for perceptually uniform colors that look consistent across hues.',
        code: `<ThemeProvider theme={{
  colors: {
    accent: 'oklch(65% 0.2 280)',
    danger: 'oklch(60% 0.25 25)',
    success: 'oklch(70% 0.18 145)',
  }
}}>
  <Button>OKLCH Themed</Button>
</ThemeProvider>`,
      },
    ],
  },
  {
    id: 'resizable',
    name: 'Resizable',
    description: 'Drag-to-resize panel group with size constraints, keyboard support and a reported layout.',
    category: 'advanced',
    import: "import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from 'onyxkit';",
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Axis the panels are laid out and resized along (ResizablePanelGroup)' },
      { name: 'onLayout', type: '(sizes: number[]) => void', description: 'Fired with the panel sizes, as percentages, whenever they change (ResizablePanelGroup)' },
      { name: 'keyboardStep', type: 'number', default: '5', description: 'Percentage a handle moves per arrow key press (ResizablePanelGroup)' },
      { name: 'defaultSize', type: 'number', description: 'Starting size as a percentage. Defaults to an even split. (ResizablePanel)' },
      { name: 'minSize', type: 'number', default: '10', description: 'Smallest size this panel may be squeezed to (ResizablePanel)' },
      { name: 'maxSize', type: 'number', default: '100', description: 'Largest size this panel may grow to (ResizablePanel)' },
      { name: 'withGrip', type: 'boolean', default: 'true', description: 'Show the grip marker in the middle of the seam (ResizableHandle)' },
      { name: 'resetOnDoubleClick', type: 'boolean', default: 'true', description: 'Double-clicking the handle restores the default split (ResizableHandle)' },
      { name: 'classNames', type: 'SlotClassNames<ResizableHandleSlot>', description: 'Per-slot class overrides on the handle. Slots: `base`, `grip`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Drag the handle, or focus it and use the arrow keys. Home and End go to the limits, Enter or a double-click restores the split.",
        code: "<div className=\"w-full h-40 rounded-onyx-lg border border-onyx-border overflow-hidden\">\n  <ResizablePanelGroup orientation=\"horizontal\">\n    <ResizablePanel defaultSize={35}>\n      <div className=\"h-full p-4 text-sm text-onyx-text-secondary\">Sidebar</div>\n    </ResizablePanel>\n    <ResizableHandle />\n    <ResizablePanel defaultSize={65}>\n      <div className=\"h-full p-4 text-sm text-onyx-text-secondary\">Content</div>\n    </ResizablePanel>\n  </ResizablePanelGroup>\n</div>",
      },
      {
        id: 'vertical',
        title: "Vertical",
        description: "Stack the panels and drag the seam up and down.",
        code: "<div className=\"w-full h-56 rounded-onyx-lg border border-onyx-border overflow-hidden\">\n  <ResizablePanelGroup orientation=\"vertical\">\n    <ResizablePanel defaultSize={60}>\n      <div className=\"h-full p-4 text-sm text-onyx-text-secondary\">Editor</div>\n    </ResizablePanel>\n    <ResizableHandle />\n    <ResizablePanel defaultSize={40}>\n      <div className=\"h-full p-4 text-sm text-onyx-text-secondary\">Terminal</div>\n    </ResizablePanel>\n  </ResizablePanelGroup>\n</div>",
      },
      {
        id: 'constraints',
        title: "Size Constraints",
        description: "minSize and maxSize bound each panel, and a neighbour's minimum bounds the move too \u2014 the middle panel here cannot go below 20% or above 50%.",
        code: "<div className=\"w-full h-40 rounded-onyx-lg border border-onyx-border overflow-hidden\">\n  <ResizablePanelGroup>\n    <ResizablePanel defaultSize={25} minSize={15}>\n      <div className=\"h-full p-4 text-sm\">Files</div>\n    </ResizablePanel>\n    <ResizableHandle />\n    <ResizablePanel defaultSize={50} minSize={20} maxSize={50}>\n      <div className=\"h-full p-4 text-sm\">Editor</div>\n    </ResizablePanel>\n    <ResizableHandle />\n    <ResizablePanel defaultSize={25} minSize={15}>\n      <div className=\"h-full p-4 text-sm\">Preview</div>\n    </ResizablePanel>\n  </ResizablePanelGroup>\n</div>",
      },
      {
        id: 'on-layout',
        title: "Reading the Layout",
        description: "onLayout fires with the sizes as percentages, so you can persist them.",
        code: "const [sizes, setSizes] = useState([40, 60]);\n\n<ResizablePanelGroup onLayout={setSizes}>\n  {/* … */}\n</ResizablePanelGroup>",
      },
    ],
    subComponents: ['ResizablePanel', 'ResizableHandle'],
  },
  {
    id: 'spinner',
    name: 'Spinner',
    description: 'Animated loading indicator with size variants.',
    category: 'foundation',
    import: "import { Spinner } from 'onyxkit';",
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Spinner size' },
      { name: 'label', type: 'string', description: 'Loading label text' },
      { name: 'classNames', type: "SlotClassNames<SpinnerSlot>", description: 'Per-slot class overrides. Slots: `base`, `indicator`, `label`.' },
    ],
    examples: [
      {
        id: 'sizes',
        title: "Sizes",
        description: "Three sizes to match the surrounding density.",
        code: "<div className=\"flex items-center gap-6\">\n  <Spinner size=\"sm\" />\n  <Spinner size=\"md\" />\n  <Spinner size=\"lg\" />\n</div>",
      },
      {
        id: 'with-label',
        title: "With Label",
        description: "Pass a label to announce the loading state and show text beside the indicator.",
        code: "<Spinner label=\"Loading projects\u2026\" />",
      },
    ],
  },
  {
    id: 'toggle',
    name: 'Toggle',
    description: 'Pressable button that toggles active state.',
    category: 'foundation',
    import: "import { Toggle } from 'onyxkit';",
    props: [
      { name: 'variant', type: "'default' | 'outline' | 'ghost'", default: "'default'", description: 'Visual style' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
      { name: 'pressed', type: 'boolean', description: 'Controlled pressed state' },
      { name: 'defaultPressed', type: 'boolean', default: 'false', description: 'Default pressed state' },
      { name: 'onPressedChange', type: '(pressed: boolean) => void', description: 'Press change handler' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "An on/off button. Uncontrolled by default via defaultPressed.",
        code: "<div className=\"flex gap-2\">\n  <Toggle>Bold</Toggle>\n  <Toggle defaultPressed>Italic</Toggle>\n</div>",
      },
      {
        id: 'controlled',
        title: "Controlled",
        description: "Drive the pressed state yourself with pressed + onPressedChange.",
        code: "const [pressed, setPressed] = useState(false);\n\n<div className=\"flex items-center gap-3\">\n  <Toggle pressed={pressed} onPressedChange={setPressed}>Notifications</Toggle>\n  <span className=\"text-sm text-onyx-text-muted\">{pressed ? 'On' : 'Off'}</span>\n</div>",
      },
    ],
  },
  {
    id: 'kbd',
    name: 'Kbd',
    description: 'Keyboard key display for shortcuts and commands.',
    category: 'foundation',
    import: "import { Kbd } from 'onyxkit';",
    props: [
      { name: 'children', type: 'ReactNode', description: 'Key text' },
      { name: 'size', type: "KbdSize", description: 'Size preset.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Render keyboard keys inline with surrounding text.",
        code: "<div className=\"flex items-center gap-2 text-sm text-onyx-text-secondary\">\n  Press <Kbd>\u2318</Kbd> <Kbd>K</Kbd> to open the command menu.\n</div>",
      },
      {
        id: 'sizes',
        title: "Sizes",
        description: "Match the key size to the text around it.",
        code: "<div className=\"flex items-center gap-3\">\n  <Kbd size=\"sm\">Esc</Kbd>\n  <Kbd size=\"md\">Enter</Kbd>\n  <Kbd size=\"lg\">Space</Kbd>\n</div>",
      },
    ],
  },
  {
    id: 'select',
    name: 'Select',
    description: 'Fully themed dropdown built on the ARIA combobox pattern, with keyboard navigation, option groups and validation states.',
    category: 'forms',
    import: "import { Select } from 'onyxkit';",
    props: [
      { name: 'options', type: 'SelectOption[]', description: 'Options to choose from. Each takes value, label, optional disabled and group.', required: true },
      { name: 'value', type: 'string', description: 'Selected value (controlled)' },
      { name: 'defaultValue', type: 'string', description: 'Initial value (uncontrolled)' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Fired with the newly selected value' },
      { name: 'label', type: 'string', description: 'Field label, wired to the trigger with htmlFor' },
      { name: 'error', type: 'string', description: 'Error message; also sets aria-invalid and aria-describedby' },
      { name: 'placeholder', type: 'string', default: "'Select an option'", description: 'Shown while nothing is selected' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Control size' },
      { name: 'name', type: 'string', description: 'Form field name. A hidden input carries the value so it posts with a form.' },
      { name: 'emptyMessage', type: 'string', default: "'No options'", description: 'Rendered when options is empty' },
      { name: 'native', type: 'boolean', default: 'false', description: 'Render a real <select> instead. The OS draws the popup — unstyleable, but it is the native wheel picker on touch devices.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the control' },
      { name: 'classNames', type: "SlotClassNames<SelectSlot>", description: 'Per-slot class overrides. Slots: `base`, `label`, `trigger`, `value`, `icon`, `listbox`, `option`, `groupLabel`, `empty`, `error`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Click or press Up/Down to open. The popup is a real listbox, so it follows your theme.",
        code: "<div className=\"w-full max-w-sm\">\n  <Select\n    label=\"Country\"\n    options={[\n      { value: 'uk', label: 'United Kingdom' },\n      { value: 'de', label: 'Germany' },\n      { value: 'jp', label: 'Japan' },\n    ]}\n  />\n</div>",
      },
      {
        id: 'error',
        title: "Error State",
        description: "Pass error to show a message and wire up aria-invalid.",
        code: "<div className=\"w-full max-w-sm\">\n  <Select\n    label=\"Region\"\n    error=\"Please choose a region\"\n    options={[\n      { value: 'eu', label: 'Europe' },\n      { value: 'na', label: 'North America' },\n    ]}\n  />\n</div>",
      },
      {
        id: 'groups',
        title: "Option Groups",
        description: "Give options a group and consecutive matches render under one heading.",
        code: "<div className=\"w-full max-w-sm\">\n  <Select\n    label=\"Timezone\"\n    defaultValue=\"lon\"\n    options={[\n      { value: 'lon', label: 'London', group: 'Europe' },\n      { value: 'ber', label: 'Berlin', group: 'Europe' },\n      { value: 'tyo', label: 'Tokyo', group: 'Asia' },\n      { value: 'sin', label: 'Singapore', group: 'Asia' },\n    ]}\n  />\n</div>",
      },
      {
        id: 'disabled-options',
        title: "Disabled Options",
        description: "Disabled rows are skipped by the keyboard and cannot be clicked.",
        code: "<div className=\"w-full max-w-sm\">\n  <Select\n    label=\"Plan\"\n    options={[\n      { value: 'free', label: 'Free' },\n      { value: 'pro', label: 'Pro' },\n      { value: 'ent', label: 'Enterprise (contact sales)', disabled: true },\n    ]}\n  />\n</div>",
      },
      {
        id: 'native',
        title: "Native",
        description: "Opt back into a real <select> when you want the OS picker on touch devices.",
        code: "<div className=\"w-full max-w-sm\">\n  <Select\n    native\n    label=\"Country\"\n    options={[\n      { value: 'uk', label: 'United Kingdom' },\n      { value: 'de', label: 'Germany' },\n    ]}\n  />\n</div>",
      },
    ],
  },
  {
    id: 'floating-button',
    name: 'FloatingButton',
    description: 'Floating action button that pins to a viewport corner, with an optional speed dial of secondary actions.',
    category: 'foundation',
    import: "import { FloatingButton } from 'onyxkit';",
    props: [
      { name: 'icon', type: 'React.ReactNode', description: 'Glyph inside the button. Defaults to a plus.' },
      { name: 'label', type: 'string', description: 'Text beside the icon. Implies the extended, pill-shaped form.' },
      { name: 'variant', type: "'primary' | 'secondary' | 'surface' | 'danger'", default: "'primary'", description: 'Colour treatment' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
      { name: 'position', type: "'bottom-right' | 'bottom-left' | 'bottom-center' | 'top-right' | 'top-left' | 'static'", default: "'bottom-right'", description: 'Where it pins. `static` keeps it in normal flow.' },
      { name: 'offset', type: 'number', default: '24', description: 'Distance from the viewport edges, in px' },
      { name: 'badge', type: 'number', description: 'Count shown in a corner bubble' },
      { name: 'badgeMax', type: 'number', default: '99', description: 'Counts above this render as `n+`' },
      { name: 'actions', type: 'FloatingButtonAction[]', description: 'Turns the button into a speed dial revealing these on open' },
      { name: 'open', type: 'boolean', description: 'Open state of the dial (controlled)' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Initial open state (uncontrolled)' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Fired when the dial opens or closes' },
      { name: 'openOnHover', type: 'boolean', default: 'false', description: 'Reveal the dial on hover as well as click' },
      { name: 'backdrop', type: 'boolean', default: 'false', description: 'Dim the page behind an open dial' },
      { name: 'openIconRotation', type: 'number', default: '45', description: 'Icon rotation while the dial is open, in degrees' },
      { name: 'hidden', type: 'boolean', default: 'false', description: 'Animate the button out without unmounting it' },
      { name: 'classNames', type: 'SlotClassNames<FloatingButtonSlot>', description: 'Per-slot class overrides. Slots: `base`, `icon`, `label`, `badge`, `dial`, `action`, `actionButton`, `actionLabel`, `backdrop`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Pinned to the bottom-right of its container. Use position=\"static\" to keep it in normal flow.",
        code: "<div className=\"flex gap-3\">\n  <FloatingButton position=\"static\" aria-label=\"Add\" />\n  <FloatingButton position=\"static\" variant=\"secondary\" aria-label=\"Add\" />\n  <FloatingButton position=\"static\" variant=\"surface\" aria-label=\"Add\" />\n  <FloatingButton position=\"static\" variant=\"danger\" aria-label=\"Delete\" />\n</div>",
      },
      {
        id: 'sizes',
        title: "Sizes & Extended",
        description: "Pass a label and the button grows into an extended pill.",
        code: "<div className=\"flex items-center gap-3\">\n  <FloatingButton position=\"static\" size=\"sm\" aria-label=\"Add\" />\n  <FloatingButton position=\"static\" size=\"md\" aria-label=\"Add\" />\n  <FloatingButton position=\"static\" size=\"lg\" aria-label=\"Add\" />\n  <FloatingButton position=\"static\" label=\"New post\" />\n</div>",
      },
      {
        id: 'badge',
        title: "Badge",
        description: "Counts above badgeMax collapse to n+.",
        code: "<div className=\"flex gap-4\">\n  <FloatingButton position=\"static\" variant=\"surface\" badge={3} aria-label=\"Messages\" />\n  <FloatingButton position=\"static\" variant=\"surface\" badge={250} aria-label=\"Messages\" />\n</div>",
      },
      {
        id: 'speed-dial',
        title: "Speed Dial",
        description: "Give it actions and it becomes a dial. Escape or an outside click closes it; closed actions stay out of the tab order.",
        code: "<FloatingButton\n  position=\"static\"\n  aria-label=\"Create\"\n  actions={[\n    { id: 'doc', label: 'Document', icon: <DocIcon />, onClick: () => {} },\n    { id: 'img', label: 'Image', icon: <ImageIcon />, onClick: () => {} },\n    { id: 'link', label: 'Link', icon: <LinkIcon />, onClick: () => {} },\n  ]}\n/>",
      },
    ],
  },
  {
    id: 'video-player',
    name: 'VideoPlayer',
    description: 'Themed video player with a seek bar, volume, playback speed, picture-in-picture, fullscreen and keyboard shortcuts.',
    category: 'data-display',
    import: "import { VideoPlayer } from 'onyxkit';",
    props: [
      { name: 'src', type: 'string', description: 'Video source URL', required: true },
      { name: 'poster', type: 'string', description: 'Image shown before playback starts' },
      { name: 'aspectRatio', type: 'string', default: "'16/9'", description: 'Aspect ratio of the frame' },
      { name: 'nativeControls', type: 'boolean', default: 'false', description: "Use the browser's own controls instead of the themed ones" },
      { name: 'playbackRates', type: 'number[]', default: '[0.5, 0.75, 1, 1.25, 1.5, 2]', description: 'Speeds offered in the settings menu' },
      { name: 'skipSeconds', type: 'number', default: '10', description: 'Seconds skipped by the arrow keys and skip buttons. The amount is drawn inside the button icons.' },
      { name: 'skipBackSeconds', type: 'number', description: 'Overrides skipSeconds for the back button only, e.g. back 10 / forward 5' },
      { name: 'skipForwardSeconds', type: 'number', description: 'Overrides skipSeconds for the forward button only' },
      { name: 'showSkipButtons', type: 'boolean', default: 'true', description: 'Show the skip back/forward buttons' },
      { name: 'showVolume', type: 'boolean', default: 'true', description: 'Show the mute button and volume slider' },
      { name: 'showPip', type: 'boolean', default: 'true', description: 'Show the picture-in-picture button' },
      { name: 'showFullscreen', type: 'boolean', default: 'true', description: 'Show the fullscreen button' },
      { name: 'showSettings', type: 'boolean', default: 'true', description: 'Show the playback speed menu' },
      { name: 'autoHideDelay', type: 'number', default: '2500', description: 'Hide the controls after this many ms of no pointer movement. 0 keeps them.' },
      { name: 'actions', type: 'React.ReactNode', description: 'Extra nodes at the right end of the control bar' },
      { name: 'onPlaybackError', type: '(message: string) => void', description: 'Fired when the media element reports an error' },
      { name: 'classNames', type: 'SlotClassNames<VideoPlayerSlot>', description: 'Per-slot class overrides. Slots: `base`, `video`, `poster`, `scrim`, `controls`, `seek`, `time`, `button`, `bigPlay`, `menu`, `error`.' },
    ],
    examples: [
      {
        id: 'try-your-own',
        title: "Try Any Video",
        description: "Paste a direct .mp4 or .webm link and drive it with the themed controls, tweaking every prop live. YouTube and Vimeo links are detected and shown in the provider's own player \u2014 they serve adaptive streams rather than a file a <video> element can load, so onyxkit's controls cannot drive them.",
        code: "<VideoPlayer\n  src={url}\n  aspectRatio=\"16/9\"\n  skipSeconds={10}\n  onPlaybackError={setError}\n/>",
      },
      {
        id: 'basic',
        title: "Basic",
        description: "Themed controls over a standard video element. Keyboard: space or k to play, arrows to seek and change volume, m to mute, f for fullscreen.",
        code: "<VideoPlayer\n  src=\"/sample.mp4\"\n  poster=\"/sample-poster.jpg\"\n/>",
      },
      {
        id: 'skip',
        title: "Asymmetric Skip",
        description: "The jump length is drawn inside each button, and back and forward can differ \u2014 a common pattern is back 10, forward 30 to jump ad breaks.",
        code: "<VideoPlayer\n  src=\"/sample.mp4\"\n  skipBackSeconds={10}\n  skipForwardSeconds={5}\n/>",
      },
      {
        id: 'minimal',
        title: "Minimal",
        description: "Turn individual controls off for a stripped-back player.",
        code: "<VideoPlayer\n  src=\"/sample.mp4\"\n  showSkipButtons={false}\n  showSettings={false}\n  showPip={false}\n  autoHideDelay={0}\n/>",
      },
      {
        id: 'native',
        title: "Native Controls",
        description: "Hand playback UI back to the browser when you want its built-in captions and cast menus.",
        code: "<VideoPlayer src=\"/sample.mp4\" nativeControls />",
      },
    ],
  },
  {
    id: 'aspect-ratio',
    name: 'AspectRatio',
    description: 'Container that maintains a given width-to-height ratio.',
    category: 'data-display',
    import: "import { AspectRatio } from 'onyxkit';",
    props: [
      { name: 'ratio', type: 'number', default: '1.777 (16/9)', description: 'Width/height ratio' },
      { name: 'classNames', type: "SlotClassNames<AspectRatioSlot>", description: 'Per-slot class overrides. Slots: `base`, `content`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Reserve space at a fixed ratio so content never causes layout shift.",
        code: "<div className=\"w-full max-w-sm\">\n  <AspectRatio ratio={16 / 9}>\n    <div className=\"h-full w-full rounded-onyx-lg border border-onyx-border bg-onyx-surface flex items-center justify-center text-sm text-onyx-text-muted\">\n      16 / 9\n    </div>\n  </AspectRatio>\n</div>",
      },
      {
        id: 'square',
        title: "Square",
        description: "Pass ratio={1} for square media such as avatars or album art.",
        code: "<div className=\"w-40\">\n  <AspectRatio ratio={1}>\n    <div className=\"h-full w-full rounded-onyx-lg border border-onyx-border bg-onyx-surface flex items-center justify-center text-sm text-onyx-text-muted\">\n      1 / 1\n    </div>\n  </AspectRatio>\n</div>",
      },
    ],
  },
  {
    id: 'typography',
    name: 'Typography',
    description: 'Text primitives: Heading, Text, Muted, Lead, and Small.',
    category: 'foundation',
    import: "import { Heading, Text, Muted, Lead, Small } from 'onyxkit';",
    props: [
      { name: 'as', type: "'h1' | 'h2' | 'h3' | 'h4'", default: "'h2'", description: 'Heading tag (Heading only)' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Text size (Text only)' },
    ],
    examples: [
      {
        id: 'scale',
        title: "Type Scale",
        description: "Semantic text components that keep sizing and colour consistent.",
        code: "<div className=\"space-y-3\">\n  <Heading as=\"h1\">Heading level one</Heading>\n  <Heading as=\"h2\">Heading level two</Heading>\n  <Lead>A lead paragraph introduces the section with slightly larger text.</Lead>\n  <Text>Body text uses the primary text colour at a comfortable reading size.</Text>\n  <Muted>Muted text de-emphasises secondary information.</Muted>\n  <Small>Small text is for captions and footnotes.</Small>\n</div>",
      },
    ],
    subComponents: ['Heading', 'Text', 'Muted', 'Lead', 'Small'],
  },
  {
    id: 'alert-dialog',
    name: 'AlertDialog',
    description: 'Modal dialog that interrupts the user with a critical confirmation.',
    category: 'overlay',
    import: "import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state', required: true },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Open change handler', required: true },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A modal that interrupts to confirm a destructive action.",
        code: "const [open, setOpen] = useState(false);\n\n<AlertDialog open={open} onOpenChange={setOpen}>\n  <AlertDialogTrigger>Delete project</AlertDialogTrigger>\n  <AlertDialogContent>\n    <AlertDialogHeader>\n      <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>\n      <AlertDialogDescription>\n        This permanently deletes the project and everything in it.\n        This action cannot be undone.\n      </AlertDialogDescription>\n    </AlertDialogHeader>\n    <AlertDialogFooter>\n      <AlertDialogCancel>Cancel</AlertDialogCancel>\n      <AlertDialogAction>Delete</AlertDialogAction>\n    </AlertDialogFooter>\n  </AlertDialogContent>\n</AlertDialog>",
      },
    ],
    subComponents: ['AlertDialogTrigger', 'AlertDialogContent', 'AlertDialogHeader', 'AlertDialogTitle', 'AlertDialogDescription', 'AlertDialogFooter', 'AlertDialogCancel', 'AlertDialogAction'],
  },
  {
    id: 'context-menu',
    name: 'ContextMenu',
    description: 'Right-click context menu displayed at cursor position.',
    category: 'overlay',
    import: "import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuLabel } from 'onyxkit';",
    props: [
      { name: 'children', type: 'ReactNode', description: 'Trigger and content', required: true },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Right-click the area below to open the menu at the pointer.",
        code: "<ContextMenu>\n  <ContextMenuTrigger>\n    <div className=\"flex h-28 w-full max-w-sm items-center justify-center rounded-onyx-lg border border-dashed border-onyx-border text-sm text-onyx-text-muted\">\n      Right-click here\n    </div>\n  </ContextMenuTrigger>\n  <ContextMenuContent>\n    <ContextMenuLabel>Actions</ContextMenuLabel>\n    <ContextMenuSeparator />\n    <ContextMenuItem>Cut</ContextMenuItem>\n    <ContextMenuItem>Copy</ContextMenuItem>\n    <ContextMenuItem>Paste</ContextMenuItem>\n  </ContextMenuContent>\n</ContextMenu>",
      },
    ],
    subComponents: ['ContextMenuTrigger', 'ContextMenuContent', 'ContextMenuItem', 'ContextMenuSeparator', 'ContextMenuLabel', 'ContextMenuGroup'],
  },
  {
    id: 'calendar',
    name: 'Calendar',
    description: 'Month grid with single, range and multiple selection, optional time, validation and full control over the visible month.',
    category: 'forms',
    import: "import { Calendar } from 'onyxkit';",
    props: [
      { name: 'mode', type: "'single' | 'range' | 'multiple'", default: "'single'", description: 'What a click selects' },
      { name: 'value', type: 'Date', description: 'Selected date (single mode, controlled)' },
      { name: 'defaultValue', type: 'Date', description: 'Initial date (single mode, uncontrolled)' },
      { name: 'onValueChange', type: '(date: Date | undefined) => void', description: 'Fired on selection in single mode' },
      { name: 'range', type: 'DateRange', description: 'Selected range as { from, to } (range mode, controlled)' },
      { name: 'defaultRange', type: 'DateRange', description: 'Initial range (range mode, uncontrolled)' },
      { name: 'onRangeChange', type: '(range: DateRange) => void', description: 'Fired when a range opens and when it closes' },
      { name: 'dates', type: 'Date[]', description: 'Selected dates (multiple mode, controlled)' },
      { name: 'defaultDates', type: 'Date[]', description: 'Initial dates (multiple mode, uncontrolled)' },
      { name: 'onDatesChange', type: '(dates: Date[]) => void', description: 'Fired on toggle in multiple mode' },
      { name: 'month', type: 'Date', description: 'Visible month (controlled)' },
      { name: 'defaultMonth', type: 'Date', description: 'Initially visible month' },
      { name: 'onMonthChange', type: '(month: Date) => void', description: 'Fired when the visible month changes' },
      { name: 'numberOfMonths', type: 'number', default: '1', description: 'How many months to show side by side' },
      { name: 'minDate', type: 'Date', description: 'Earliest selectable day. Also stops month navigation.' },
      { name: 'maxDate', type: 'Date', description: 'Latest selectable day. Also stops month navigation.' },
      { name: 'disabledDates', type: '(date: Date) => boolean', description: 'Return true to block a day' },
      { name: 'minRangeDays', type: 'number', description: 'Inclusive minimum length of a completed range' },
      { name: 'maxRangeDays', type: 'number', description: 'Inclusive maximum length of a completed range' },
      { name: 'blockRangeOverDisabled', type: 'boolean', default: 'false', description: 'Refuse a range that spans a disabled day' },
      { name: 'onInvalid', type: '(reason: CalendarInvalidReason, date: Date) => void', description: 'Fired when a pick is refused' },
      { name: 'error', type: 'string', description: 'Message under the grid; overrides the built-in validation text' },
      { name: 'withTime', type: 'boolean', default: 'false', description: 'Show time inputs; one for single, two for range' },
      { name: 'timeStep', type: 'number', default: '60', description: 'Minute granularity of the time inputs' },
      { name: 'weekStartsOn', type: '0 | 1 | 2 | 3 | 4 | 5 | 6', default: '0', description: 'First day of the week (0 is Sunday)' },
      { name: 'locale', type: 'string', description: 'BCP 47 tag for weekday and month names' },
      { name: 'showWeekNumbers', type: 'boolean', default: 'false', description: 'Show the ISO week number column' },
      { name: 'showOutsideDays', type: 'boolean', default: 'true', description: 'Render days from the neighbouring months' },
      { name: 'fixedWeeks', type: 'boolean', default: 'true', description: 'Always six rows, so the height never jumps' },
      { name: 'footer', type: 'React.ReactNode', description: 'Rendered under the grid' },
      { name: 'disabled', type: 'boolean', description: 'Disable all interaction' },
      { name: 'classNames', type: 'SlotClassNames<CalendarSlot>', description: 'Per-slot class overrides. Slots: `base`, `months`, `month`, `header`, `nav`, `title`, `grid`, `weekday`, `weekNumber`, `day`, `time`, `footer`, `error`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A month grid for picking a single date.",
        code: "const [date, setDate] = useState<Date | undefined>(new Date());\n\n<div className=\"space-y-2\">\n  <Calendar value={date} onValueChange={setDate} />\n  <p className=\"text-sm text-onyx-text-muted\">\n    {date ? date.toDateString() : 'No date selected'}\n  </p>\n</div>",
      },
      {
        id: 'disabled-dates',
        title: "Disabled Dates",
        description: "Pass disabledDates to block specific days \u2014 here, weekends.",
        code: "const [date, setDate] = useState<Date | undefined>();\n\n<Calendar\n  value={date}\n  onValueChange={setDate}\n  disabledDates={(d) => d.getDay() === 0 || d.getDay() === 6}\n/>",
      },
      {
        id: 'range',
        title: "Date Range",
        description: "Click a start then an end. Hovering previews the span, and picking earlier than the start swaps the ends.",
        code: "const [range, setRange] = useState<DateRange>({});\n\n<div className=\"space-y-2\">\n  <Calendar mode=\"range\" range={range} onRangeChange={setRange} />\n  <p className=\"text-sm text-onyx-text-muted\">\n    {range.from ? range.from.toDateString() : '—'}\n    {range.to ? ` → ${range.to.toDateString()}` : ''}\n  </p>\n</div>",
      },
      {
        id: 'two-months',
        title: "Two Months",
        description: "Show more than one month at a time — the usual shape for booking a range.",
        code: "const [range, setRange] = useState<DateRange>({});\n\n<Calendar\n  mode=\"range\"\n  numberOfMonths={2}\n  range={range}\n  onRangeChange={setRange}\n/>",
      },
      {
        id: 'validation',
        title: "Validation",
        description: "Bound the selectable window and the range length. A refused pick keeps the open range and explains itself.",
        code: "const today = new Date();\nconst [range, setRange] = useState<DateRange>({});\n\n<Calendar\n  mode=\"range\"\n  range={range}\n  onRangeChange={setRange}\n  minDate={today}\n  maxDate={new Date(today.getFullYear(), today.getMonth() + 2, 0)}\n  minRangeDays={2}\n  maxRangeDays={7}\n  onInvalid={(reason) => console.log(reason)}\n/>",
      },
      {
        id: 'with-time',
        title: "With Time",
        description: "Add a time to the selection. The time survives picking a different day.",
        code: "const [date, setDate] = useState<Date | undefined>(new Date());\n\n<div className=\"space-y-2\">\n  <Calendar withTime timeStep={15} value={date} onValueChange={setDate} />\n  <p className=\"text-sm text-onyx-text-muted\">\n    {date ? date.toLocaleString() : 'No date selected'}\n  </p>\n</div>",
      },
      {
        id: 'multiple',
        title: "Multiple Dates",
        description: "Toggle any number of days on and off.",
        code: "const [dates, setDates] = useState<Date[]>([]);\n\n<div className=\"space-y-2\">\n  <Calendar mode=\"multiple\" dates={dates} onDatesChange={setDates} />\n  <p className=\"text-sm text-onyx-text-muted\">{dates.length} selected</p>\n</div>",
      },
      {
        id: 'week-numbers',
        title: "Week Numbers & Locale",
        description: "ISO week numbers, a Monday week start, and month and weekday names from any locale.",
        code: "<Calendar\n  showWeekNumbers\n  weekStartsOn={1}\n  locale=\"en-GB\"\n/>",
      },
    ],
  },
  {
    id: 'toggle-group',
    name: 'ToggleGroup',
    description: 'Group of toggle buttons with single or multiple selection.',
    category: 'foundation',
    import: "import { ToggleGroup, ToggleGroupItem } from 'onyxkit';",
    props: [
      { name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Selection mode' },
      { name: 'value', type: 'string | string[]', description: 'Controlled value' },
      { name: 'defaultValue', type: 'string | string[]', description: 'Default value' },
      { name: 'onValueChange', type: '(value: string | string[]) => void', description: 'Change handler' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable all items' },
      { name: 'className', type: "string", description: 'Additional Tailwind classes for the root element.' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<ToggleGroupSlot>", description: 'Per-slot class overrides. Slots: `base`.' },
    ],
    examples: [
      {
        id: 'single',
        title: "Single Selection",
        description: "Only one item can be active at a time.",
        code: "<ToggleGroup type=\"single\" defaultValue=\"center\">\n  <ToggleGroupItem value=\"left\" ariaLabel=\"Align left\">Left</ToggleGroupItem>\n  <ToggleGroupItem value=\"center\" ariaLabel=\"Align center\">Center</ToggleGroupItem>\n  <ToggleGroupItem value=\"right\" ariaLabel=\"Align right\">Right</ToggleGroupItem>\n</ToggleGroup>",
      },
      {
        id: 'multiple',
        title: "Multiple Selection",
        description: "Set type=\"multiple\" to allow any number of active items.",
        code: "<ToggleGroup type=\"multiple\" defaultValue={['bold']}>\n  <ToggleGroupItem value=\"bold\" ariaLabel=\"Bold\">B</ToggleGroupItem>\n  <ToggleGroupItem value=\"italic\" ariaLabel=\"Italic\">I</ToggleGroupItem>\n  <ToggleGroupItem value=\"underline\" ariaLabel=\"Underline\">U</ToggleGroupItem>\n</ToggleGroup>",
      },
    ],
    subComponents: ['ToggleGroupItem'],
  },
  {
    id: 'empty-state',
    name: 'EmptyState',
    description: 'Placeholder for empty lists, search results, and error states.',
    category: 'data-display',
    import: "import { EmptyState } from 'onyxkit';",
    props: [
      { name: 'icon', type: 'ReactNode', description: 'Icon or illustration' },
      { name: 'heading', type: 'ReactNode', description: 'Title text' },
      { name: 'description', type: 'ReactNode', description: 'Secondary text' },
      { name: 'action', type: 'ReactNode', description: 'CTA button or link' },
      { name: 'variant', type: "'dashed' | 'solid' | 'plain'", default: "'dashed'", description: 'Chrome around the state. `plain` drops the border and background for dropping inside a card or table.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Scales padding, the icon disc and the type' },
      { name: 'secondaryAction', type: 'React.ReactNode', description: 'Lower-emphasis action beside the primary one' },
      { name: 'hideIcon', type: 'boolean', default: 'false', description: 'Drop the icon disc entirely' },
      { name: 'decorated', type: 'boolean', description: 'Accent bloom and grid behind the content. On by default except for `plain`.' },
      { name: 'classNames', type: "SlotClassNames<EmptyStateSlot>", description: 'Per-slot class overrides. Slots: `base`, `icon`, `title`, `description`, `action`, `decoration`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Explain why a surface is empty and offer the next action.",
        code: "<EmptyState\n  heading=\"No projects yet\"\n  description=\"Create your first project to get started.\"\n  action={<Button size=\"sm\">New project</Button>}\n/>",
      },
      {
        id: 'variants',
        title: "Variants",
        description: "`dashed` reads as a slot waiting to be filled, `solid` as a destination, `plain` drops all chrome for dropping inside a card or table.",
        code: "<div className=\"grid gap-4 sm:grid-cols-3\">\n  <EmptyState variant=\"dashed\" size=\"sm\" heading=\"Dashed\" />\n  <EmptyState variant=\"solid\" size=\"sm\" heading=\"Solid\" />\n  <EmptyState variant=\"plain\" size=\"sm\" heading=\"Plain\" />\n</div>",
      },
      {
        id: 'sizes',
        title: "Sizes",
        description: "Scales the padding, the icon disc and the type together.",
        code: "<div className=\"space-y-4\">\n  <EmptyState size=\"sm\" heading=\"Small\" description=\"For a table or a narrow panel.\" />\n  <EmptyState size=\"lg\" heading=\"Large\" description=\"For a full page with nothing on it yet.\" />\n</div>",
      },
      {
        id: 'two-actions',
        title: "Two Actions",
        description: "A primary call to action with a lower-emphasis alternative beside it.",
        code: "<EmptyState\n  heading=\"No documents\"\n  description=\"Start from scratch, or bring in what you already have.\"\n  action={<Button size=\"sm\">New document</Button>}\n  secondaryAction={<Button size=\"sm\" variant=\"outline\">Import</Button>}\n/>",
      },
    ],
  },
  {
    id: 'copy-button',
    name: 'CopyButton',
    description: 'One-click copy to clipboard with visual feedback.',
    category: 'data-display',
    import: "import { CopyButton } from 'onyxkit';",
    props: [
      { name: 'text', type: 'string', description: 'Text to copy', required: true },
      { name: 'copiedLabel', type: 'string', default: "'Copied!'", description: 'Label after copy' },
      { name: 'defaultLabel', type: 'string', default: "'Copy'", description: 'Default label' },
      { name: 'classNames', type: "SlotClassNames<CopyButtonSlot>", description: 'Per-slot class overrides. Slots: `base`, `icon`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Copies text to the clipboard and swaps to a confirmation for two seconds.",
        code: "<CopyButton text=\"npm install onyxkit\" />",
      },
      {
        id: 'custom-labels',
        title: "Custom Labels",
        description: "Override the idle and copied labels for context-specific wording.",
        code: "<CopyButton\n  text=\"onyx_sk_live_51H...\"\n  defaultLabel=\"Copy key\"\n  copiedLabel=\"Key copied\"\n/>",
      },
    ],
  },
  {
    id: 'circular-progress',
    name: 'CircularProgress',
    description: 'SVG ring progress indicator with percentage label.',
    category: 'feedback',
    import: "import { CircularProgress } from 'onyxkit';",
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Progress 0–100' },
      { name: 'size', type: 'number', default: '40', description: 'Diameter in px' },
      { name: 'strokeWidth', type: 'number', default: '3', description: 'Ring thickness' },
      { name: 'showValue', type: 'boolean', default: 'true', description: 'Show percentage' },
      { name: 'classNames', type: "SlotClassNames<CircularProgressSlot>", description: 'Per-slot class overrides. Slots: `base`, `svg`, `track`, `indicator`, `label`.' },
    ],
    examples: [
      {
        id: 'values',
        title: "Values",
        description: "A ring that fills from 0 to 100.",
        code: "<div className=\"flex items-center gap-6\">\n  <CircularProgress value={25} />\n  <CircularProgress value={60} />\n  <CircularProgress value={100} />\n</div>",
      },
      {
        id: 'sizes',
        title: "Size & Stroke",
        description: "Tune size and strokeWidth; hide the readout with showValue={false}.",
        code: "<div className=\"flex items-center gap-6\">\n  <CircularProgress value={70} size={32} strokeWidth={2} showValue={false} />\n  <CircularProgress value={70} size={56} strokeWidth={4} />\n  <CircularProgress value={70} size={80} strokeWidth={6} />\n</div>",
      },
    ],
  },
  {
    id: 'avatar-group',
    name: 'AvatarGroup',
    description: 'Stacked avatars with overflow counter.',
    category: 'data-display',
    import: "import { AvatarGroup } from 'onyxkit';",
    props: [
      { name: 'limit', type: 'number', default: '3', description: 'Max visible avatars' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<AvatarGroupSlot>", description: 'Per-slot class overrides. Slots: `base`, `item`, `overflow`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Overlapping avatars with an overflow count once the limit is passed.",
        code: "<AvatarGroup limit={3}>\n  <Avatar name=\"AL\" />\n  <Avatar name=\"GH\" />\n  <Avatar name=\"MK\" />\n  <Avatar name=\"RS\" />\n  <Avatar name=\"TW\" />\n</AvatarGroup>",
      },
      {
        id: 'limit',
        title: "Limit",
        description: "Raise the limit to show more faces before collapsing.",
        code: "<div className=\"flex flex-col gap-4\">\n  <AvatarGroup limit={2}>\n    <Avatar name=\"AL\" />\n    <Avatar name=\"GH\" />\n    <Avatar name=\"MK\" />\n    <Avatar name=\"RS\" />\n  </AvatarGroup>\n  <AvatarGroup limit={4}>\n    <Avatar name=\"AL\" />\n    <Avatar name=\"GH\" />\n    <Avatar name=\"MK\" />\n    <Avatar name=\"RS\" />\n  </AvatarGroup>\n</div>",
      },
    ],
  },
  {
    id: 'table',
    name: 'Table',
    description: 'Composable table primitives — Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell and TableCaption. Density, striping, gridlines, hover and a sticky header all cascade from the root. For sorting, filtering, pagination and selection, use DataTable, which is built on these primitives.',
    category: 'data-display',
    import: "import {\n  Table, TableHeader, TableBody, TableFooter,\n  TableRow, TableHead, TableCell, TableCaption,\n} from 'onyxkit';",
    subComponents: ['TableHeader', 'TableBody', 'TableFooter', 'TableRow', 'TableHead', 'TableCell', 'TableCaption'],
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Row density. Cascades to every head and cell.' },
      { name: 'striped', type: 'boolean', default: 'false', description: 'Zebra striping on body rows.' },
      { name: 'bordered', type: 'boolean', default: 'true', description: 'Outer border and rounded container.' },
      { name: 'gridlines', type: 'boolean', default: 'false', description: 'Vertical gridlines between columns.' },
      { name: 'hoverable', type: 'boolean', default: 'true', description: 'Row hover highlight.' },
      { name: 'stickyHeader', type: 'boolean', default: 'false', description: 'Keep the header visible while the body scrolls. Pair with maxHeight.' },
      { name: 'maxHeight', type: 'number | string', description: 'Constrains the scroll container, e.g. 360 or "24rem".' },
      { name: 'classNames', type: 'SlotClassNames<TableSlot>', description: 'Per-slot class overrides. Slots: `base`, `table`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Compose the primitives directly for full control over markup.",
        code: "<Table>\n  <TableHeader>\n    <TableRow>\n      <TableHead>Name</TableHead>\n      <TableHead>Role</TableHead>\n      <TableHead align=\"right\">Commits</TableHead>\n    </TableRow>\n  </TableHeader>\n  <TableBody>\n    <TableRow>\n      <TableCell>Ada Lovelace</TableCell>\n      <TableCell>Engineer</TableCell>\n      <TableCell align=\"right\">1,204</TableCell>\n    </TableRow>\n    <TableRow>\n      <TableCell>Grace Hopper</TableCell>\n      <TableCell>Admiral</TableCell>\n      <TableCell align=\"right\">982</TableCell>\n    </TableRow>\n    <TableRow>\n      <TableCell>Alan Turing</TableCell>\n      <TableCell>Researcher</TableCell>\n      <TableCell align=\"right\">1,733</TableCell>\n    </TableRow>\n  </TableBody>\n</Table>",
      },
      {
        id: 'density',
        title: "Density, Striping & Gridlines",
        description: "size cascades to every head and cell. Combine with striped and gridlines to tune information density.",
        code: "<div className=\"w-full space-y-6\">\n  {(['sm', 'md', 'lg'] as const).map((size) => (\n    <Table key={size} size={size} striped gridlines>\n      <TableHeader>\n        <TableRow>\n          <TableHead>size=&quot;{size}&quot;</TableHead>\n          <TableHead>Status</TableHead>\n          <TableHead align=\"right\">Value</TableHead>\n        </TableRow>\n      </TableHeader>\n      <TableBody>\n        <TableRow>\n          <TableCell>First row</TableCell>\n          <TableCell><Badge variant=\"success\">Active</Badge></TableCell>\n          <TableCell align=\"right\">128</TableCell>\n        </TableRow>\n        <TableRow>\n          <TableCell>Second row</TableCell>\n          <TableCell><Badge variant=\"warning\">Pending</Badge></TableCell>\n          <TableCell align=\"right\">64</TableCell>\n        </TableRow>\n      </TableBody>\n    </Table>\n  ))}\n</div>",
      },
      {
        id: 'sticky',
        title: "Sticky Header",
        description: "Pin the header and cap the height so long tables stay readable.",
        code: "<Table stickyHeader maxHeight={220}>\n  <TableHeader sticky>\n    <TableRow>\n      <TableHead>#</TableHead>\n      <TableHead>Event</TableHead>\n      <TableHead align=\"right\">Duration</TableHead>\n    </TableRow>\n  </TableHeader>\n  <TableBody>\n    {Array.from({ length: 14 }, (_, i) => (\n      <TableRow key={i}>\n        <TableCell>{i + 1}</TableCell>\n        <TableCell>Build step {i + 1}</TableCell>\n        <TableCell align=\"right\">{(i * 37) % 90}s</TableCell>\n      </TableRow>\n    ))}\n  </TableBody>\n</Table>",
      },
      {
        id: 'footer',
        title: "Footer & Caption",
        description: "TableFooter carries totals; TableCaption describes the table for assistive tech.",
        code: "<Table>\n  <TableCaption>Quarterly revenue by region, in thousands.</TableCaption>\n  <TableHeader>\n    <TableRow>\n      <TableHead>Region</TableHead>\n      <TableHead align=\"right\">Q1</TableHead>\n      <TableHead align=\"right\">Q2</TableHead>\n    </TableRow>\n  </TableHeader>\n  <TableBody>\n    <TableRow>\n      <TableCell>Europe</TableCell>\n      <TableCell align=\"right\">412</TableCell>\n      <TableCell align=\"right\">508</TableCell>\n    </TableRow>\n    <TableRow>\n      <TableCell>Americas</TableCell>\n      <TableCell align=\"right\">386</TableCell>\n      <TableCell align=\"right\">441</TableCell>\n    </TableRow>\n  </TableBody>\n  <TableFooter>\n    <TableRow>\n      <TableCell>Total</TableCell>\n      <TableCell align=\"right\">798</TableCell>\n      <TableCell align=\"right\">949</TableCell>\n    </TableRow>\n  </TableFooter>\n</Table>",
      },
    ],
  },

  {
    id: 'password-input',
    name: 'PasswordInput',
    description: 'Password field with show/hide visibility toggle.',
    category: 'forms',
    import: "import { PasswordInput } from 'onyxkit';",
    props: [
      { name: 'placeholder', type: 'string', description: 'Placeholder text' },
      { name: 'classNames', type: "SlotClassNames<PasswordInputSlot>", description: 'Per-slot class overrides. Slots: `base`, `input`, `toggle`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A password field with a built-in show/hide toggle.",
        code: "<div className=\"w-full max-w-sm\">\n  <PasswordInput placeholder=\"Enter your password\" />\n</div>",
      },
    ],
  },
  {
    id: 'search-input',
    name: 'SearchInput',
    description: 'Search field with icon, clear button, loading state, and fuzzy suggestions.',
    category: 'forms',
    import: "import { SearchInput } from 'onyxkit';",
    props: [
      { name: 'loading', type: 'boolean', description: 'Show spinner' },
      { name: 'onClear', type: '() => void', description: 'Clear handler' },
      { name: 'suggestions', type: 'readonly (string | SearchSuggestion)[]', description: 'Suggestions to offer while typing. Plain strings are shorthand for `{ value }`. Omit it and the field stays a plain search input.' },
      { name: 'matchMode', type: "'fuzzy' | 'contains' | 'startsWith' | 'exact'", default: "'fuzzy'", description: 'How the query is matched. Fuzzy also accepts subsequences, while still ranking exact, prefix and substring hits above them.' },
      { name: 'caseSensitive', type: 'boolean', default: 'false', description: 'Match case exactly' },
      { name: 'maxSuggestions', type: 'number', default: '8', description: 'Maximum suggestions shown. 0 shows every match.' },
      { name: 'highlightMatches', type: 'boolean', default: 'true', description: 'Emphasise the characters the query matched' },
      { name: 'openOnFocus', type: 'boolean', default: 'false', description: 'Open the list on focus, before anything is typed' },
      { name: 'emptyMessage', type: 'React.ReactNode', description: 'Rendered when the query matches nothing. Omit to show no list at all.' },
      { name: 'onSuggestionSelect', type: '(suggestion: SearchSuggestion) => void', description: 'Called when a suggestion is chosen' },
      { name: 'filterSuggestions', type: '(query: string, suggestions: readonly SearchSuggestion[]) => SuggestionMatch[]', description: 'Replace the built-in ranking entirely' },
      { name: 'classNames', type: "SlotClassNames<SearchInputSlot>", description: 'Per-slot class overrides. Slots: `base`, `icon`, `input`, `clear`, `spinner`, `listbox`, `option`, `optionLabel`, `optionDescription`, `highlight`, `empty`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A search field with a leading icon and a clear button once there is a value.",
        code: "const [query, setQuery] = useState('');\n\n<div className=\"w-full max-w-sm\">\n  <SearchInput\n    placeholder=\"Search components\u2026\"\n    value={query}\n    onChange={(e) => setQuery(e.target.value)}\n    onClear={() => setQuery('')}\n  />\n</div>",
      },
      {
        id: 'loading',
        title: "Loading",
        description: "Set loading while results are in flight; the spinner replaces the clear button.",
        code: "<div className=\"w-full max-w-sm\">\n  <SearchInput placeholder=\"Searching\u2026\" value=\"onyx\" loading readOnly />\n</div>",
      },
      {
        id: 'suggestions',
        title: "Fuzzy suggestions",
        description: "Pass suggestions and the field becomes a combobox. Matching is fuzzy by default \u2014 \"crsl\" finds Carousel \u2014 and the matched characters are emphasised. Arrow keys move, Enter picks, Escape closes.",
        code: "<div className=\"w-full max-w-sm\">\n  <SearchInput\n    placeholder=\"Try 'crsl' or 'dtp'\u2026\"\n    suggestions={[\n      'Carousel', 'Card', 'Calendar', 'Checkbox',\n      'Combobox', 'Command', 'DatePicker', 'DataTable',\n    ]}\n    emptyMessage=\"No components match\"\n    onSuggestionSelect={(s) => console.log(s.value)}\n  />\n</div>",
      },
      {
        id: 'match-modes',
        title: "Match modes",
        description: "Tighten the matching with matchMode. exact takes only a full match, startsWith only a prefix, contains only a literal substring \u2014 and each suggestion can carry a description.",
        code: "<div className=\"w-full max-w-sm\">\n  <SearchInput\n    placeholder=\"Prefix matching\u2026\"\n    matchMode=\"startsWith\"\n    openOnFocus\n    suggestions={[\n      { value: 'Card', description: 'A surface container' },\n      { value: 'Carousel', description: 'Slideshow with controls' },\n      { value: 'Calendar', description: 'Date grid' },\n      { value: 'Combobox', description: 'Filterable select' },\n    ]}\n  />\n</div>",
      },
    ],
  },
  {
    id: 'tags-input',
    name: 'TagsInput',
    description: 'Free-text tag chips with add/remove support.',
    category: 'forms',
    import: "import { TagsInput } from 'onyxkit';",
    props: [
      { name: 'tags', type: 'string[]', description: 'Controlled tags' },
      { name: 'defaultTags', type: 'string[]', description: 'Default tags' },
      { name: 'onTagsChange', type: '(tags: string[]) => void', description: 'Change handler' },
      { name: 'placeholder', type: 'string', default: "'Add tag...'", description: 'Input placeholder' },
      { name: 'maxTags', type: 'number', description: 'Max tag count' },
      { name: 'classNames', type: "SlotClassNames<TagsInputSlot>", description: 'Per-slot class overrides. Slots: `base`, `tag`, `remove`, `input`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Type and press Enter or comma to add a tag; Backspace removes the last one.",
        code: "const [tags, setTags] = useState(['react', 'tailwind']);\n\n<div className=\"w-full max-w-sm space-y-2\">\n  <TagsInput tags={tags} onTagsChange={setTags} placeholder=\"Add a technology\u2026\" />\n  <p className=\"text-xs text-onyx-text-muted\">{tags.length} tag(s)</p>\n</div>",
      },
      {
        id: 'max-tags',
        title: "Max Tags",
        description: "Cap the list with maxTags \u2014 the input hides once the limit is reached.",
        code: "const [tags, setTags] = useState(['one', 'two']);\n\n<div className=\"w-full max-w-sm\">\n  <TagsInput tags={tags} onTagsChange={setTags} maxTags={3} />\n</div>",
      },
    ],
  },
  {
    id: 'multi-select',
    name: 'MultiSelect',
    description: 'Dropdown with checkbox multi-selection.',
    category: 'forms',
    import: "import { MultiSelect } from 'onyxkit';",
    props: [
      { name: 'options', type: 'MultiSelectOption[]', description: 'Dropdown options', required: true },
      { name: 'value', type: 'string[]', description: 'Selected values' },
      { name: 'onValueChange', type: '(value: string[]) => void', description: 'Change handler' },
      { name: 'defaultValue', type: "string[]", default: "[]", description: 'Initial value when uncontrolled.' },
      { name: 'placeholder', type: "string", default: "Select items...", description: 'Placeholder text shown when empty.' },
      { name: 'disabled', type: "boolean", description: 'Disable interaction.' },
      { name: 'classNames', type: "SlotClassNames<MultiSelectSlot>", description: 'Per-slot class overrides. Slots: `base`, `trigger`, `value`, `icon`, `content`, `item`, `checkbox`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Pick several options from a dropdown; selections show as a summary.",
        code: "const [value, setValue] = useState(['react']);\n\n<div className=\"w-full max-w-sm\">\n  <MultiSelect\n    value={value}\n    onValueChange={setValue}\n    placeholder=\"Choose frameworks\u2026\"\n    options={[\n      { value: 'react', label: 'React' },\n      { value: 'vue', label: 'Vue' },\n      { value: 'svelte', label: 'Svelte' },\n      { value: 'angular', label: 'Angular', disabled: true },\n    ]}\n  />\n</div>",
      },
    ],
  },
  {
    id: 'date-picker',
    name: 'DatePicker',
    description: 'Date selection using Calendar inside a dropdown.',
    category: 'forms',
    import: "import { DatePicker } from 'onyxkit';",
    props: [
      { name: 'value', type: 'Date', description: 'Selected date' },
      { name: 'onValueChange', type: '(date: Date | undefined) => void', description: 'Change handler' },
      { name: 'placeholder', type: 'string', default: "'Pick a date...'", description: 'Placeholder text' },
      { name: 'disabledDates', type: '(date: Date) => boolean', description: 'Disable specific dates' },
      { name: 'classNames', type: "SlotClassNames<DatePickerSlot>", description: 'Per-slot class overrides. Slots: `base`, `trigger`, `value`, `icon`, `popover`.' },
      { name: 'defaultValue', type: "Date", description: 'Initial value when uncontrolled.' },
      { name: 'disabled', type: "boolean", description: 'Disable interaction.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A trigger button that opens a calendar popover.",
        code: "const [date, setDate] = useState<Date | undefined>();\n\n<div className=\"w-full max-w-xs\">\n  <DatePicker value={date} onValueChange={setDate} placeholder=\"Pick a date\u2026\" />\n</div>",
      },
    ],
  },
  {
    id: 'menubar',
    name: 'Menubar',
    description: 'Horizontal menu bar with dropdowns and nested submenus.',
    category: 'navigation',
    import: "import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from 'onyxkit';",
    props: [
      { name: 'children', type: 'ReactNode', description: 'Menu items', required: true },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A horizontal application menu bar.",
        code: "<Menubar>\n  <MenubarMenu>\n    <MenubarTrigger>File</MenubarTrigger>\n    <MenubarContent>\n      <MenubarItem>New file</MenubarItem>\n      <MenubarItem>Open\u2026</MenubarItem>\n      <MenubarSeparator />\n      <MenubarItem>Save</MenubarItem>\n    </MenubarContent>\n  </MenubarMenu>\n  <MenubarMenu>\n    <MenubarTrigger>Edit</MenubarTrigger>\n    <MenubarContent>\n      <MenubarLabel>History</MenubarLabel>\n      <MenubarItem>Undo</MenubarItem>\n      <MenubarItem>Redo</MenubarItem>\n    </MenubarContent>\n  </MenubarMenu>\n</Menubar>",
      },
    ],
    subComponents: ['MenubarMenu', 'MenubarTrigger', 'MenubarContent', 'MenubarItem', 'MenubarSeparator', 'MenubarLabel', 'MenubarSub', 'MenubarSubTrigger', 'MenubarSubContent'],
  },
  {
    id: 'drawer',
    name: 'Drawer',
    description: 'Slide-in panel from any side — bottom sheet on mobile.',
    category: 'overlay',
    import: "import { Drawer, DrawerHeader, DrawerTitle, DrawerContent, DrawerFooter } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state', required: true },
      { name: 'onClose', type: '() => void', description: 'Close handler', required: true },
      { name: 'side', type: "'top' | 'right' | 'bottom' | 'left'", default: "'right'", description: 'Slide direction' },
      { name: 'children', type: "React.ReactNode", required: true, description: 'Content rendered inside the component.' },
      { name: 'classNames', type: "SlotClassNames<DrawerSlot>", description: 'Per-slot class overrides. Slots: `base`, `overlay`, `panel`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A slide-over panel with a header, body and footer.",
        code: "const [open, setOpen] = useState(false);\n\n<div>\n  <Button variant=\"outline\" onClick={() => setOpen(true)}>Open drawer</Button>\n  <Drawer open={open} onClose={() => setOpen(false)}>\n    <DrawerHeader>\n      <DrawerTitle>Notifications</DrawerTitle>\n      <DrawerClose onClick={() => setOpen(false)}>\u00d7</DrawerClose>\n    </DrawerHeader>\n    <DrawerContent>\n      <p className=\"text-sm text-onyx-text-muted\">You have no new notifications.</p>\n    </DrawerContent>\n    <DrawerFooter>\n      <Button size=\"sm\" onClick={() => setOpen(false)}>Done</Button>\n    </DrawerFooter>\n  </Drawer>\n</div>",
      },
      {
        id: 'sides',
        title: "Four Directions",
        description: "`side` opens the panel from any edge \u2014 right for details, left for navigation, bottom for mobile sheets, top for banners and search.",
        code: "const [side, setSide] = useState<'top' | 'right' | 'bottom' | 'left'>('right');\n\n<Drawer open={open} side={side} onClose={close}>\n  <DrawerHeader>\n    <DrawerTitle>Opens from the {side}</DrawerTitle>\n    <DrawerClose onClick={close}>\u00d7</DrawerClose>\n  </DrawerHeader>\n  <DrawerContent>\u2026</DrawerContent>\n</Drawer>",
      },
    ],
    subComponents: ['DrawerHeader', 'DrawerTitle', 'DrawerClose', 'DrawerContent', 'DrawerFooter'],
  },
  {
    id: 'tour',
    name: 'Tour',
    description: 'Onboarding spotlight with step-by-step tooltips.',
    category: 'overlay',
    import: "import { Tour } from 'onyxkit';",
    props: [
      { name: 'steps', type: 'TourStep[]', description: 'Tour steps', required: true },
      { name: 'open', type: 'boolean', description: 'Controlled open state', required: true },
      { name: 'onClose', type: '() => void', description: 'Close handler', required: true },
      { name: 'onComplete', type: '() => void', description: 'Completion handler' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A guided walkthrough. Each step targets an element by CSS selector and spotlights it.",
        code: "const [open, setOpen] = useState(false);\n\n<div className=\"space-y-4\">\n  <div className=\"flex gap-3\">\n    <Button id=\"tour-save\" size=\"sm\">Save</Button>\n    <Button id=\"tour-share\" size=\"sm\" variant=\"outline\">Share</Button>\n  </div>\n  <Button size=\"sm\" variant=\"ghost\" onClick={() => setOpen(true)}>\n    Start tour\n  </Button>\n  <Tour\n    open={open}\n    onClose={() => setOpen(false)}\n    onComplete={() => setOpen(false)}\n    steps={[\n      {\n        target: '#tour-save',\n        title: 'Save your work',\n        description: 'Changes are stored instantly and versioned automatically.',\n      },\n      {\n        target: '#tour-share',\n        title: 'Share with the team',\n        description: 'Invite collaborators or generate a public link.',\n      },\n    ]}\n  />\n</div>",
      },
    ],
  },
  {
    id: 'sonner',
    name: 'Sonner',
    description: 'Stacked toast notifications with promise support.',
    category: 'feedback',
    import: "import { SonnerProvider, useSonner } from 'onyxkit';",
    props: [
      { name: 'type', type: "'success' | 'error' | 'loading' | 'info'", default: "'info'", description: 'Toast type' },
      { name: 'title', type: 'string', description: 'Toast title' },
      { name: 'description', type: 'string', description: 'Toast body' },
      { name: 'duration', type: 'number', default: '4000', description: 'Auto-dismiss ms' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A stacked toaster. Wrap the subtree in SonnerProvider, then call addToast from useSonner.",
        code: "<SonnerProvider>\n  <SonnerDemoButtons />\n</SonnerProvider>",
      },
    ],
  },
  {
    id: 'file-upload',
    name: 'FileUpload',
    description: 'A drop zone with click-to-browse, image thumbnails, list or grid previews, and validation for file type, size and count. Sizing is controllable and the accept rule is enforced on drops as well as through the picker.',
    category: 'forms',
    import: "import { FileUpload } from 'onyxkit';",
    props: [
      { name: 'files', type: 'FileUploadFile[]', description: 'Controlled file list. Each entry carries the underlying File and, for images, a preview URL.' },
      { name: 'onFilesChange', type: '(files: FileUploadFile[]) => void', description: 'Called with the next accepted files.' },
      { name: 'onReject', type: '(rejections: FileRejection[]) => void', description: 'Called with anything rejected by accept, maxSize or maxFiles, each with a reason.' },
      { name: 'accept', type: 'string', description: 'Accept rule, e.g. "image/*,.pdf". Enforced on drop as well as in the file picker.' },
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Allow more than one file.' },
      { name: 'maxSize', type: 'number', description: 'Maximum size per file, in bytes.' },
      { name: 'maxFiles', type: 'number', description: 'Maximum number of files.' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable the drop zone and picker.' },
      { name: 'icon', type: 'ReactNode', description: 'Glyph shown in the drop zone.' },
      { name: 'title', type: 'ReactNode', default: "'Click or drag files to upload'", description: 'Headline inside the drop zone.' },
      { name: 'hint', type: 'ReactNode', description: 'Secondary line. Derived from accept and maxSize when omitted.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Drop zone padding and text scale.' },
      { name: 'height', type: "number | string | 'auto'", description: 'Drop zone height — a number (px), any CSS length, or auto to size to content.' },
      { name: 'width', type: 'number | string', description: 'Drop zone width. Fills its container by default.' },
      { name: 'preview', type: "'none' | 'list' | 'grid'", default: "'list'", description: 'How accepted files are shown. Grid renders image thumbnails.' },
      { name: 'classNames', type: 'SlotClassNames<FileUploadSlot>', description: 'Per-slot class overrides. Slots: `base`, `dropzone`, `icon`, `title`, `hint`, `input`, `list`, `item`, `thumb`, `fileName`, `fileSize`, `remove`, `error`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Click or drop files. Images get a thumbnail; anything else falls back to a file glyph.",
        code: "const [files, setFiles] = useState<FileUploadFile[]>([]);\n\n<div className=\"w-full max-w-sm\">\n  <FileUpload files={files} onFilesChange={setFiles} multiple />\n</div>",
      },
      {
        id: 'validation',
        title: "Accept, Size & Count",
        description: "accept is enforced on drops as well as through the picker. Rejections surface an inline message and fire onReject.",
        code: "const [files, setFiles] = useState<FileUploadFile[]>([]);\n\n<div className=\"w-full max-w-sm\">\n  <FileUpload\n    files={files}\n    onFilesChange={setFiles}\n    onReject={(rejections) => console.warn('rejected', rejections)}\n    accept=\"image/*\"\n    maxSize={2 * 1024 * 1024}\n    maxFiles={3}\n    multiple\n  />\n</div>",
      },
      {
        id: 'grid',
        title: "Grid Preview",
        description: "preview=\"grid\" lays accepted files out as thumbnails, with a remove control on hover.",
        code: "const [files, setFiles] = useState<FileUploadFile[]>([]);\n\n<div className=\"w-full max-w-md\">\n  <FileUpload\n    files={files}\n    onFilesChange={setFiles}\n    accept=\"image/*\"\n    multiple\n    preview=\"grid\"\n    title=\"Drop images here\"\n  />\n</div>",
      },
      {
        id: 'sizing',
        title: "Icon, Size & Height",
        description: "Swap the icon, pick a density, and set an explicit height \u2014 or leave it to size to its content.",
        code: "<div className=\"w-full space-y-4\">\n  <FileUpload size=\"sm\" title=\"Small\" />\n  <FileUpload\n    size=\"lg\"\n    height={200}\n    title=\"Tall drop zone\"\n    hint=\"height={200}\"\n    icon={\n      <svg viewBox=\"0 0 24 24\" fill=\"none\" className=\"h-full w-full\">\n        <path d=\"M12 17V7m0 0-4 4m4-4 4 4\" stroke=\"currentColor\" strokeWidth=\"1.7\" strokeLinecap=\"round\" strokeLinejoin=\"round\" />\n        <rect x=\"3.5\" y=\"3.5\" width=\"17\" height=\"17\" rx=\"3\" stroke=\"currentColor\" strokeWidth=\"1.7\" />\n      </svg>\n    }\n  />\n</div>",
      },
    ],
  },

  {
    id: 'timeline',
    name: 'Timeline',
    description: 'A sequence of events along a vertical or horizontal axis. Each item takes a variant, an optional icon rendered inside the dot, and free-form title, description and time. Horizontal timelines stack vertically on narrow screens.',
    category: 'data-display',
    import: "import { Timeline } from 'onyxkit';",
    props: [
      { name: 'items', type: 'TimelineItemData[]', required: true, description: 'Items: id, title, description, time, variant and an optional icon.' },
      { name: 'orientation', type: "'vertical' | 'horizontal'", default: "'vertical'", description: 'Axis the timeline runs along.' },
      { name: 'responsive', type: 'boolean', default: 'true', description: 'Horizontal timelines stack vertically below the sm breakpoint. Set false to stay horizontal at every width.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Dot and text scale. Icons are sized to match.' },
      { name: 'classNames', type: 'SlotClassNames<TimelineSlot>', description: 'Per-slot class overrides. Slots: `base`, `item`, `indicator`, `dot`, `icon`, `connector`, `content`, `title`, `description`, `time`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A vertical sequence. The connector grows to fill the rail between dots, so it can never collapse.",
        code: "<Timeline\n  items={[\n    { id: '1', title: 'Order placed', time: '09:14', variant: 'success' },\n    { id: '2', title: 'Payment confirmed', description: 'Charged to \u2022\u2022\u2022\u2022 4242', time: '09:15', variant: 'success' },\n    { id: '3', title: 'Preparing shipment', description: 'Packing at the Leeds warehouse', time: '11:02', variant: 'active' },\n    { id: '4', title: 'Out for delivery', time: 'Expected tomorrow' },\n  ]}\n/>",
      },
      {
        id: 'icons',
        title: "Custom Icons",
        description: "Pass any node as `icon` and it renders inside the dot, sized to match the timeline.",
        code: "const checkIcon = (\n  <svg viewBox=\"0 0 24 24\" fill=\"none\">\n    <path d=\"m5 12.5 4.5 4.5L19 7\" stroke=\"currentColor\" strokeWidth=\"2.4\" strokeLinecap=\"round\" strokeLinejoin=\"round\" />\n  </svg>\n);\n\nconst truckIcon = (\n  <svg viewBox=\"0 0 24 24\" fill=\"none\">\n    <path d=\"M2.5 7.5h11v9h-11zM13.5 11h4l3 3v2.5h-7z\" stroke=\"currentColor\" strokeWidth=\"1.8\" strokeLinejoin=\"round\" />\n    <circle cx=\"7\" cy=\"17.5\" r=\"1.8\" stroke=\"currentColor\" strokeWidth=\"1.8\" />\n    <circle cx=\"17\" cy=\"17.5\" r=\"1.8\" stroke=\"currentColor\" strokeWidth=\"1.8\" />\n  </svg>\n);\n\nconst clockIcon = (\n  <svg viewBox=\"0 0 24 24\" fill=\"none\">\n    <circle cx=\"12\" cy=\"12\" r=\"8.5\" stroke=\"currentColor\" strokeWidth=\"1.8\" />\n    <path d=\"M12 7.5V12l3 2\" stroke=\"currentColor\" strokeWidth=\"1.8\" strokeLinecap=\"round\" strokeLinejoin=\"round\" />\n  </svg>\n);\n\nconst alertIcon = (\n  <svg viewBox=\"0 0 24 24\" fill=\"none\">\n    <path d=\"M12 8v5M12 16.5h.01\" stroke=\"currentColor\" strokeWidth=\"2.2\" strokeLinecap=\"round\" />\n    <circle cx=\"12\" cy=\"12\" r=\"8.5\" stroke=\"currentColor\" strokeWidth=\"1.8\" />\n  </svg>\n);\n\n<Timeline\n  items={[\n    { id: '1', title: 'Order placed', time: '09:14', variant: 'success', icon: checkIcon },\n    { id: '2', title: 'Payment confirmed', time: '09:15', variant: 'success', icon: checkIcon },\n    { id: '3', title: 'Out for delivery', description: 'Driver assigned', time: '11:02', variant: 'active', icon: truckIcon },\n    { id: '4', title: 'Delivery delayed', description: 'Weather disruption on the route', time: '14:30', variant: 'warning', icon: alertIcon },\n    { id: '5', title: 'Estimated arrival', time: 'Tomorrow, 09:00', icon: clockIcon },\n  ]}\n/>",
      },
      {
        id: 'horizontal',
        title: "Horizontal",
        description: "Set orientation=\"horizontal\" to run along the x-axis \u2014 good for checkout or onboarding progress.",
        code: "const checkIcon = (\n  <svg viewBox=\"0 0 24 24\" fill=\"none\">\n    <path d=\"m5 12.5 4.5 4.5L19 7\" stroke=\"currentColor\" strokeWidth=\"2.4\" strokeLinecap=\"round\" strokeLinejoin=\"round\" />\n  </svg>\n);\n\n<Timeline\n  orientation=\"horizontal\"\n  items={[\n    { id: '1', title: 'Cart', time: 'Done', variant: 'success', icon: checkIcon },\n    { id: '2', title: 'Address', time: 'Done', variant: 'success', icon: checkIcon },\n    { id: '3', title: 'Payment', time: 'In progress', variant: 'active' },\n    { id: '4', title: 'Confirm', time: 'Pending' },\n  ]}\n/>",
      },
      {
        id: 'responsive',
        title: "Responsive",
        description: "Horizontal timelines stack vertically below the sm breakpoint so they stay readable \u2014 narrow this window to see it flip. Pass responsive={false} to keep it horizontal at every width.",
        code: "<Timeline\n  orientation=\"horizontal\"\n  items={[\n    { id: '1', title: 'Draft', description: 'Created by Ada', variant: 'success' },\n    { id: '2', title: 'In review', description: 'Two approvals needed', variant: 'active' },\n    { id: '3', title: 'Published', description: 'Goes live automatically' },\n  ]}\n/>",
      },
      {
        id: 'variants',
        title: "Variants & Sizes",
        description: "Five semantic variants, and three sizes that scale the dot, icon and text together.",
        code: "const checkIcon = (\n  <svg viewBox=\"0 0 24 24\" fill=\"none\">\n    <path d=\"m5 12.5 4.5 4.5L19 7\" stroke=\"currentColor\" strokeWidth=\"2.4\" strokeLinecap=\"round\" strokeLinejoin=\"round\" />\n  </svg>\n);\n\nconst alertIcon = (\n  <svg viewBox=\"0 0 24 24\" fill=\"none\">\n    <path d=\"M12 8v5M12 16.5h.01\" stroke=\"currentColor\" strokeWidth=\"2.2\" strokeLinecap=\"round\" />\n    <circle cx=\"12\" cy=\"12\" r=\"8.5\" stroke=\"currentColor\" strokeWidth=\"1.8\" />\n  </svg>\n);\n\n<div className=\"w-full space-y-8\">\n  {(['sm', 'md', 'lg'] as const).map((size) => (\n    <Timeline\n      key={size}\n      size={size}\n      items={[\n        { id: `${size}-1`, title: `size=\"${size}\" \u2014 default` },\n        { id: `${size}-2`, title: 'active', variant: 'active' },\n        { id: `${size}-3`, title: 'success', variant: 'success', icon: checkIcon },\n        { id: `${size}-4`, title: 'warning', variant: 'warning', icon: alertIcon },\n        { id: `${size}-5`, title: 'error', variant: 'error', icon: alertIcon },\n      ]}\n    />\n  ))}\n</div>",
      },
    ],
  },

  {
    id: 'rating',
    name: 'Rating',
    description: 'Star rating with half-star support and read-only mode.',
    category: 'forms',
    import: "import { Rating } from 'onyxkit';",
    props: [
      { name: 'value', type: 'number', description: 'Controlled rating 0–max' },
      { name: 'onValueChange', type: '(value: number) => void', description: 'Change handler' },
      { name: 'max', type: 'number', default: '5', description: 'Max stars' },
      { name: 'readonly', type: 'boolean', default: 'false', description: 'Disable interaction' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Star size' },
      { name: 'defaultValue', type: "number", default: "0", description: 'Initial value when uncontrolled.' },
      { name: 'classNames', type: "SlotClassNames<RatingSlot>", description: 'Per-slot class overrides. Slots: `base`, `item`, `icon`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Click a star to set the rating; hover to preview.",
        code: "const [rating, setRating] = useState(3);\n\n<div className=\"flex items-center gap-3\">\n  <Rating value={rating} onValueChange={setRating} />\n  <span className=\"text-sm text-onyx-text-muted\">{rating} / 5</span>\n</div>",
      },
      {
        id: 'readonly',
        title: "Read-only & Sizes",
        description: "Set readonly to display a score, and size to fit the context.",
        code: "<div className=\"flex flex-col gap-3\">\n  <Rating value={4} readonly size=\"sm\" />\n  <Rating value={3.5} readonly size=\"md\" />\n  <Rating value={5} readonly size=\"lg\" />\n</div>",
      },
    ],
  },
  {
    id: 'number-input',
    name: 'NumberInput',
    description: 'Number field with increment/decrement stepper buttons.',
    category: 'forms',
    import: "import { NumberInput } from 'onyxkit';",
    props: [
      { name: 'value', type: 'number', description: 'Controlled value' },
      { name: 'onValueChange', type: '(value: number) => void', description: 'Change handler' },
      { name: 'min', type: 'number', description: 'Minimum value' },
      { name: 'max', type: 'number', description: 'Maximum value' },
      { name: 'step', type: 'number', default: '1', description: 'Step increment' },
      { name: 'defaultValue', type: "number", description: 'Initial value when uncontrolled.' },
      { name: 'classNames', type: "SlotClassNames<NumberInputSlot>", description: 'Per-slot class overrides. Slots: `base`, `input`, `increment`, `decrement`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Increment and decrement buttons flank the field; the value clamps to min/max.",
        code: "const [qty, setQty] = useState(1);\n\n<div className=\"flex items-center gap-3\">\n  <NumberInput value={qty} onValueChange={setQty} min={1} max={10} />\n  <span className=\"text-sm text-onyx-text-muted\">Quantity: {qty}</span>\n</div>",
      },
      {
        id: 'step',
        title: "Custom Step",
        description: "Use step for fractional or coarse increments.",
        code: "const [price, setPrice] = useState(9.5);\n\n<NumberInput value={price} onValueChange={setPrice} min={0} max={100} step={0.5} />",
      },
    ],
  },
  {
    id: 'color-picker',
    name: 'ColorPicker',
    description: 'Hex color input with preset swatch grid.',
    category: 'forms',
    import: "import { ColorPicker } from 'onyxkit';",
    props: [
      { name: 'value', type: 'string', description: 'Hex color value' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Change handler' },
      { name: 'classNames', type: "SlotClassNames<ColorPickerSlot>", description: 'Per-slot class overrides. Slots: `base`, `header`, `preview`, `input`, `swatches`, `swatch`.' },
      { name: 'defaultValue', type: "string", default: "#6366f1", description: 'Initial value when uncontrolled.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A hex field with a live preview and a preset swatch grid.",
        code: "const [color, setColor] = useState('#7B6BF7');\n\n<div className=\"w-full max-w-xs\">\n  <ColorPicker value={color} onValueChange={setColor} />\n</div>",
      },
    ],
  },
  {
    id: 'bottom-navigation',
    name: 'BottomNavigation',
    description: 'Mobile tab bar with icon and label items.',
    category: 'navigation',
    import: "import { BottomNavigation } from 'onyxkit';",
    props: [
      { name: 'items', type: 'BottomNavItem[]', description: 'Navigation items', required: true },
      { name: 'value', type: 'string', description: 'Active item value' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Selection handler' },
      { name: 'classNames', type: "SlotClassNames<BottomNavigationSlot>", description: 'Per-slot class overrides. Slots: `base`, `item`, `icon`, `label`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A mobile tab bar with icon and label items.",
        code: "const [tab, setTab] = useState('home');\n\n<div className=\"relative w-full max-w-sm h-24 rounded-onyx-lg border border-onyx-border overflow-hidden\">\n  <BottomNavigation\n    className=\"absolute\"\n    value={tab}\n    onValueChange={setTab}\n    items={[\n      { value: 'home', label: 'Home', icon: (\n        <svg viewBox=\"0 0 15 15\" fill=\"none\" className=\"h-5 w-5\"><path d=\"M7.5 1.5l6 5v7h-4v-4h-4v4h-4v-7l6-5z\" stroke=\"currentColor\" strokeWidth=\"1.1\" strokeLinejoin=\"round\"/></svg>\n      ) },\n      { value: 'search', label: 'Search', icon: (\n        <svg viewBox=\"0 0 15 15\" fill=\"none\" className=\"h-5 w-5\"><circle cx=\"6.5\" cy=\"6.5\" r=\"4.5\" stroke=\"currentColor\" strokeWidth=\"1.1\"/><path d=\"M10 10l3 3\" stroke=\"currentColor\" strokeWidth=\"1.1\" strokeLinecap=\"round\"/></svg>\n      ) },\n      { value: 'profile', label: 'Profile', icon: (\n        <svg viewBox=\"0 0 15 15\" fill=\"none\" className=\"h-5 w-5\"><circle cx=\"7.5\" cy=\"5\" r=\"2.5\" stroke=\"currentColor\" strokeWidth=\"1.1\"/><path d=\"M2.5 13c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5\" stroke=\"currentColor\" strokeWidth=\"1.1\" strokeLinecap=\"round\"/></svg>\n      ) },\n    ]}\n  />\n</div>",
      },
    ],
  },
  {
    id: 'lightbox',
    name: 'Lightbox',
    description: 'Image zoom overlay with gallery navigation.',
    category: 'overlay',
    import: "import { Lightbox } from 'onyxkit';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state', required: true },
      { name: 'onClose', type: '() => void', description: 'Close handler', required: true },
      { name: 'images', type: 'string[]', description: 'Image URLs', required: true },
      { name: 'currentIndex', type: 'number', default: '0', description: 'Current image index' },
      { name: 'onIndexChange', type: '(index: number) => void', description: 'Index change handler' },
      { name: 'classNames', type: "SlotClassNames<LightboxSlot>", description: 'Per-slot class overrides. Slots: `base`, `close`, `prev`, `next`, `image`, `counter`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "A full-screen image viewer with previous/next navigation.",
        code: "const images = [\n  'https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=1200',\n  'https://images.unsplash.com/photo-1465101162946-4377e57745c3?w=1200',\n];\nconst [open, setOpen] = useState(false);\nconst [index, setIndex] = useState(0);\n\n<div>\n  <div className=\"flex gap-2\">\n    {images.map((src, i) => (\n      <button\n        key={src}\n        onClick={() => { setIndex(i); setOpen(true); }}\n        className=\"h-20 w-28 overflow-hidden rounded-onyx border border-onyx-border\"\n      >\n        <img src={src} alt=\"\" className=\"h-full w-full object-cover\" />\n      </button>\n    ))}\n  </div>\n  <Lightbox\n    open={open}\n    onClose={() => setOpen(false)}\n    images={images}\n    currentIndex={index}\n    onIndexChange={setIndex}\n  />\n</div>",
      },
      {
        id: 'gallery',
        title: "Gallery",
        description: "Six images. Arrow keys move through them, Escape closes, and the counter tracks position.",
        code: "const images = [\n  '/photos/1.jpg', '/photos/2.jpg', '/photos/3.jpg',\n  '/photos/4.jpg', '/photos/5.jpg', '/photos/6.jpg',\n];\n\n<Lightbox\n  images={images}\n  open={open}\n  currentIndex={index}\n  onIndexChange={setIndex}\n  onClose={() => setOpen(false)}\n/>",
      },
      {
        id: 'mixed-sizes',
        title: "Mixed Dimensions",
        description: "Tall, wide, square and panoramic in one set \u2014 each is contained in the frame rather than cropped, so the aspect ratio is preserved and the viewport never overflows.",
        code: "// portrait, landscape, square and panorama in one gallery\nconst images = [\n  '/tall.jpg',      // 2:3\n  '/wide.jpg',      // 16:9\n  '/square.jpg',    // 1:1\n  '/panorama.jpg',  // 32:9\n];\n\n<Lightbox images={images} open={open} currentIndex={index}\n  onIndexChange={setIndex} onClose={close} />",
      },
    ],
  },
  {
    id: 'scroll-to-top',
    name: 'ScrollToTop',
    description: 'A floating button that fades in past a scroll threshold, with a ring that fills to show how far down the page you are. Can scroll the window or any scrollable element.',
    category: 'foundation',
    import: "import { ScrollToTop } from 'onyxkit';",
    props: [
      { name: 'threshold', type: 'number', default: '400', description: 'Scroll distance, in px, before the button appears.' },
      { name: 'showProgress', type: 'boolean', default: 'true', description: 'Ring around the button that fills with scroll progress.' },
      { name: 'showPercentage', type: 'boolean', default: 'false', description: 'Replaces the arrow with the scroll percentage.' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size.' },
      { name: 'position', type: "'bottom-right' | 'bottom-left' | 'bottom-center'", default: "'bottom-right'", description: 'Where it docks in the viewport.' },
      { name: 'offset', type: 'number', default: '24', description: 'Distance from the viewport edges, in px.' },
      { name: 'icon', type: 'ReactNode', description: 'Custom glyph. Defaults to an upward arrow.' },
      { name: 'target', type: 'RefObject<HTMLElement | null>', description: 'Scrollable element to track and scroll. Defaults to the window.' },
      { name: 'smooth', type: 'boolean', default: 'true', description: 'Smooth scrolling. Automatically disabled under prefers-reduced-motion.' },
      { name: 'label', type: 'string', default: "'Scroll to top'", description: 'Accessible name.' },
      { name: 'classNames', type: 'SlotClassNames<ScrollToTopSlot>', description: 'Per-slot class overrides. Slots: `base`, `ring`, `ringTrack`, `ringProgress`, `icon`, `percent`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Scroll this page \u2014 the button fades in past the threshold and its ring fills to show how far down you are.",
        code: "<ScrollToTop threshold={200} />",
      },
      {
        id: 'variants',
        title: "Size, Position & Percentage",
        description: "Dock it to any bottom corner, pick a size, and swap the arrow for a live percentage. These render inline so you can compare them.",
        code: "<div className=\"flex flex-wrap items-center gap-6\">\n  {(['sm', 'md', 'lg'] as const).map((size) => (\n    <div key={size} className=\"flex flex-col items-center gap-2\">\n      <div className=\"relative h-16 w-16\">\n        <ScrollToTop size={size} threshold={0} offset={0} className=\"!absolute !inset-0 !m-auto\" />\n      </div>\n      <span className=\"text-xs text-onyx-text-muted\">{size}</span>\n    </div>\n  ))}\n  <div className=\"flex flex-col items-center gap-2\">\n    <div className=\"relative h-16 w-16\">\n      <ScrollToTop showPercentage threshold={0} offset={0} className=\"!absolute !inset-0 !m-auto\" />\n    </div>\n    <span className=\"text-xs text-onyx-text-muted\">percentage</span>\n  </div>\n</div>",
      },
    ],
  },

  {
    id: 'description-list',
    name: 'DescriptionList',
    description: 'Key-value pairs in a styled two-column layout.',
    category: 'data-display',
    import: "import { DescriptionList } from 'onyxkit';",
    props: [
      { name: 'items', type: 'DescriptionItem[]', description: 'Key-value pairs', required: true },
      { name: 'classNames', type: "SlotClassNames<DescriptionListSlot>", description: 'Per-slot class overrides. Slots: `base`, `item`, `term`, `detail`.' },
    ],
    examples: [
      {
        id: 'basic',
        title: "Basic",
        description: "Key-value pairs in a two-column layout.",
        code: "<DescriptionList\n  items={[\n    { term: 'Plan', detail: 'Pro (annual)' },\n    { term: 'Seats', detail: '12 of 20 used' },\n    { term: 'Renews', detail: '14 March 2027' },\n  ]}\n/>",
      },
    ],
  },
  {
    id: 'banner',
    name: 'Banner',
    description: 'Sticky announcement bar with variants and dismiss.',
    category: 'feedback',
    import: "import { Banner } from 'onyxkit';",
    props: [
      { name: 'variant', type: "'default' | 'info' | 'warning' | 'success' | 'error'", default: "'default'", description: 'Visual style' },
      { name: 'dismissible', type: 'boolean', default: 'false', description: 'Show close button' },
      { name: 'icon', type: 'ReactNode', description: 'Leading icon' },
      { name: 'onDismiss', type: "() => void", description: 'Called when the user dismisses it.' },
      { name: 'classNames', type: "SlotClassNames<BannerSlot>", description: 'Per-slot class overrides. Slots: `base`, `icon`, `content`, `close`.' },
    ],
    examples: [
      {
        id: 'variants',
        title: "Variants",
        description: "Semantic colours for announcements and system messages.",
        code: "<div className=\"w-full space-y-2\">\n  <Banner>A neutral announcement.</Banner>\n  <Banner variant=\"info\">A new version is available.</Banner>\n  <Banner variant=\"success\">Your changes have been saved.</Banner>\n  <Banner variant=\"warning\">Your trial ends in 3 days.</Banner>\n  <Banner variant=\"error\">We could not reach the server.</Banner>\n</div>",
      },
      {
        id: 'dismissible',
        title: "Dismissible",
        description: "Set dismissible and handle onDismiss to let people close it.",
        code: "const [open, setOpen] = useState(true);\n\n<div className=\"w-full\">\n  {open ? (\n    <Banner variant=\"info\" dismissible onDismiss={() => setOpen(false)}>\n      Scheduled maintenance on Sunday at 02:00 UTC.\n    </Banner>\n  ) : (\n    <Button size=\"sm\" variant=\"outline\" onClick={() => setOpen(true)}>\n      Show banner again\n    </Button>\n  )}\n</div>",
      },
    ],
  },
];
