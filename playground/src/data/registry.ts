export interface PropDef {
  name: string;
  type: string;
  default?: string;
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
    import: "import { Button } from 'veil-ui';",
    props: [
      { name: 'variant', type: "'default' | 'outline' | 'ghost' | 'destructive'", default: "'default'", description: 'Visual style variant' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable interactions' },
      { name: 'className', type: 'string', description: 'Additional Tailwind classes' },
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
        code: `import { Button } from 'veil-ui';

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
  <Button className="bg-veil-accent/10 text-veil-accent hover:bg-veil-accent/20 border border-veil-accent/20">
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
    import: "import { Badge } from 'veil-ui';",
    props: [
      { name: 'variant', type: "'default' | 'secondary' | 'success' | 'warning' | 'danger'", default: "'default'", description: 'Color variant' },
      { name: 'className', type: 'string', description: 'Additional Tailwind classes' },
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
  <span className="text-sm text-veil-text-secondary">Notifications</span>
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
    import: "import { Avatar } from 'veil-ui';",
    props: [
      { name: 'src', type: 'string', description: 'Image URL' },
      { name: 'alt', type: 'string', description: 'Alt text for image' },
      { name: 'name', type: 'string', description: 'Name for initials fallback' },
      { name: 'size', type: "'sm' | 'md' | 'lg' | 'xl'", default: "'md'", description: 'Avatar size' },
      { name: 'shape', type: "'circle' | 'square'", default: "'circle'", description: 'Avatar shape' },
      { name: 'status', type: "'online' | 'offline' | 'away' | 'busy'", description: 'Status indicator' },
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
    import: "import { Separator } from 'veil-ui';",
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Divider orientation' },
      { name: 'label', type: 'string', description: 'Optional centered text' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A simple horizontal line divider.',
        code: `<div className="space-y-4 max-w-sm">
  <p className="text-sm text-veil-text-secondary">Content above</p>
  <Separator />
  <p className="text-sm text-veil-text-secondary">Content below</p>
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
  <span className="text-sm text-veil-text-secondary">Item 1</span>
  <Separator orientation="vertical" />
  <span className="text-sm text-veil-text-secondary">Item 2</span>
  <Separator orientation="vertical" />
  <span className="text-sm text-veil-text-secondary">Item 3</span>
</div>`,
      },
    ],
  },
  {
    id: 'skeleton',
    name: 'Skeleton',
    description: 'Loading placeholder with pulse animation. Use to reduce perceived loading time and prevent layout shift.',
    category: 'foundation',
    import: "import { Skeleton } from 'veil-ui';",
    props: [
      { name: 'shape', type: "'rectangle' | 'circle'", default: "'rectangle'", description: 'Skeleton shape' },
      { name: 'className', type: 'string', description: 'Set width/height via classes' },
    ],
    examples: [
      {
        id: 'card-loading',
        title: 'Card Loading',
        description: 'A common card skeleton pattern with avatar, title, and content placeholders.',
        code: `import { Skeleton } from 'veil-ui';

<div className="space-y-3 max-w-sm">
  <div className="flex items-center gap-3">
    <Skeleton shape="circle" className="h-10 w-10" />
    <div className="space-y-2 flex-1">
      <Skeleton className="h-4 w-1/3" />
      <Skeleton className="h-3 w-1/2" />
    </div>
  </div>
  <Skeleton className="h-24 w-full" />
</div>`,
      },
      {
        id: 'text-loading',
        title: 'Text Loading',
        description: 'Paragraph skeletons for content-heavy pages.',
        code: `<div className="space-y-2 max-w-sm">
  <Skeleton className="h-4 w-full" />
  <Skeleton className="h-4 w-[90%]" />
  <Skeleton className="h-4 w-[80%]" />
  <Skeleton className="h-4 w-[60%]" />
</div>`,
      },
    ],
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    description: 'Simple hover tooltip with configurable position. Wraps any element to show contextual help on hover.',
    category: 'foundation',
    import: "import { Tooltip } from 'veil-ui';",
    props: [
      { name: 'content', type: 'ReactNode', description: 'Tooltip content' },
      { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Tooltip position' },
      { name: 'delay', type: 'number', default: '200', description: 'Show delay in ms' },
      { name: 'children', type: 'ReactElement', description: 'Trigger element' },
    ],
    examples: [
      {
        id: 'positions',
        title: 'Positions',
        description: 'Tooltips can appear on all four sides of the trigger.',
        code: `import { Tooltip, Button } from 'veil-ui';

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
  <button className="p-2 rounded-veil border border-veil-border hover:bg-veil-surface text-veil-text-secondary">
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
    import: "import { Input } from 'veil-ui';",
    props: [
      { name: 'label', type: 'string', description: 'Input label' },
      { name: 'error', type: 'string', description: 'Error message text' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable input' },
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
        code: `import { Label, Input } from 'veil-ui';

<div className="space-y-1.5 max-w-sm">
  <Label htmlFor="email">Email Address</Label>
  <Input id="email" placeholder="you@example.com" />
</div>`,
      },
      {
        id: 'error-state',
        title: 'Error State',
        description: 'Display validation errors with red border and helper text.',
        code: `import { Label, Input } from 'veil-ui';

<div className="space-y-1.5 max-w-sm">
  <Label htmlFor="password">Password</Label>
  <Input id="password" type="password" placeholder="••••••••" error />
  <p className="text-xs text-veil-danger">Must be at least 8 characters</p>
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
    import: "import { Textarea } from 'veil-ui';",
    props: [
      { name: 'label', type: 'string', description: 'Textarea label' },
      { name: 'error', type: 'string', description: 'Error message text' },
      { name: 'rows', type: 'number', default: '3', description: 'Visible row count' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A textarea with placeholder and label.',
        code: `import { Textarea, Label } from 'veil-ui';

<div className="max-w-sm space-y-1.5">
  <Label>Message</Label>
  <Textarea placeholder="Type your message..." rows={4} />
</div>`,
      },
      {
        id: 'with-error',
        title: 'With Error',
        description: 'Display validation errors below the textarea.',
        code: `import { Textarea, Label } from 'veil-ui';

<div className="max-w-sm space-y-1.5">
  <Label>Bio</Label>
  <Textarea placeholder="Tell us about yourself..." rows={3} error />
  <p className="text-xs text-veil-danger">Bio must be at least 50 characters.</p>
</div>`,
      },
    ],
  },
  {
    id: 'label',
    name: 'Label',
    description: 'Form label with optional required indicator.',
    category: 'forms',
    import: "import { Label } from 'veil-ui';",
    props: [
      { name: 'required', type: 'boolean', default: 'false', description: 'Show required asterisk' },
      { name: 'htmlFor', type: 'string', description: 'Target input id' },
    ],
  },
  {
    id: 'checkbox',
    name: 'Checkbox',
    description: 'Styled checkbox with label and indeterminate state. Use for multi-select options and binary consent.',
    category: 'forms',
    import: "import { Checkbox } from 'veil-ui';",
    props: [
      { name: 'label', type: 'string', description: 'Checkbox label' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Indeterminate state' },
      { name: 'checked', type: 'boolean', description: 'Controlled checked state' },
      { name: 'onChange', type: 'ChangeEventHandler', description: 'Change handler' },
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
    import: "import { RadioGroup, RadioItem } from 'veil-ui';",
    props: [
      { name: 'name', type: 'string', description: 'Radio group name' },
      { name: 'value', type: 'string', description: 'Selected value' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'vertical'", description: 'Layout direction' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Selection change handler' },
    ],
    subComponents: ['RadioItem'],
  },
  {
    id: 'switch',
    name: 'Switch',
    description: 'Toggle switch with iOS-style animation. Use for binary settings that take effect immediately.',
    category: 'forms',
    import: "import { Switch } from 'veil-ui';",
    props: [
      { name: 'label', type: 'string', description: 'Switch label' },
      { name: 'checked', type: 'boolean', description: 'Controlled state' },
      { name: 'defaultChecked', type: 'boolean', description: 'Default state' },
      { name: 'onCheckedChange', type: '(checked: boolean) => void', description: 'Change handler' },
      { name: 'size', type: "'sm' | 'md'", default: "'md'", description: 'Switch size' },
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
    import: "import { Slider } from 'veil-ui';",
    props: [
      { name: 'value', type: 'number', description: 'Current value' },
      { name: 'min', type: 'number', default: '0', description: 'Minimum value' },
      { name: 'max', type: 'number', default: '100', description: 'Maximum value' },
      { name: 'step', type: 'number', default: '1', description: 'Step increment' },
      { name: 'onValueChange', type: '(value: number) => void', description: 'Change handler' },
    ],
  },
  {
    id: 'otp-input',
    name: 'OTPInput',
    description: 'Multi-digit code entry with paste and keyboard navigation. Optimized for 2FA codes and verification flows.',
    category: 'forms',
    import: "import { OTPInput } from 'veil-ui';",
    props: [
      { name: 'length', type: 'number', default: '6', description: 'Number of digits' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Input size' },
      { name: 'value', type: 'string', description: 'Current value' },
      { name: 'onChange', type: '(value: string) => void', description: 'Change handler' },
      { name: 'onComplete', type: '(value: string) => void', description: 'Called when all digits filled' },
      { name: 'separator', type: 'ReactNode', description: 'Digit separator' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'Standard 6-digit OTP input with dash separator.',
        code: `import { useState } from 'react';
import { OTPInput } from 'veil-ui';

const [val, setVal] = useState('');

<div className="space-y-3">
  <OTPInput length={6} value={val} onChange={setVal} separator="-" />
  <p className="text-sm text-veil-text-muted">Value: {val || '—'}</p>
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
    import: "import { Alert, AlertTitle, AlertDescription } from 'veil-ui';",
    props: [
      { name: 'variant', type: "'info' | 'success' | 'warning' | 'error'", default: "'info'", description: 'Alert color theme' },
    ],
    subComponents: ['AlertTitle', 'AlertDescription'],
    examples: [
      {
        id: 'variants',
        title: 'Variants',
        description: 'Four semantic variants for different message types.',
        code: `import { Alert, AlertTitle, AlertDescription } from 'veil-ui';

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
    import: "import { Progress } from 'veil-ui';",
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Current progress value' },
      { name: 'max', type: 'number', default: '100', description: 'Maximum value' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Bar thickness' },
      { name: 'indeterminate', type: 'boolean', default: 'false', description: 'Indeterminate animation' },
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
    import: "import { ToastProvider, useToast } from 'veil-ui';",
    props: [
      { name: 'variant', type: "'default' | 'success' | 'warning' | 'error'", default: "'default'", description: 'Toast style' },
      { name: 'title', type: 'string', description: 'Toast heading' },
      { name: 'description', type: 'string', description: 'Toast body text' },
      { name: 'duration', type: 'number', default: '5000', description: 'Auto-dismiss delay in ms' },
    ],
    subComponents: ['ToastProvider', 'useToast'],
  },

  // Navigation
  {
    id: 'breadcrumb',
    name: 'Breadcrumb',
    description: 'Path navigation with separators and ellipsis. Helps users understand their location within a hierarchy and navigate back.',
    category: 'navigation',
    import: "import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from 'veil-ui';",
    props: [],
    subComponents: ['BreadcrumbList', 'BreadcrumbItem', 'BreadcrumbLink', 'BreadcrumbPage', 'BreadcrumbSeparator', 'BreadcrumbEllipsis'],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A standard breadcrumb trail with clickable links and current page.',
        code: `import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator } from 'veil-ui';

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
    import: "import { Pagination } from 'veil-ui';",
    props: [
      { name: 'currentPage', type: 'number', description: 'Active page number' },
      { name: 'totalPages', type: 'number', description: 'Total page count' },
      { name: 'onPageChange', type: '(page: number) => void', description: 'Page change handler' },
      { name: 'siblingCount', type: 'number', default: '1', description: 'Sibling pages shown' },
    ],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'Controlled pagination with page change handling.',
        code: `import { useState } from 'react';
import { Pagination } from 'veil-ui';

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
import { Pagination } from 'veil-ui';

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
    import: "import { Tabs, TabsList, TabsTrigger, TabsContent } from 'veil-ui';",
    props: [
      { name: 'value', type: 'string', description: 'Active tab value' },
      { name: 'defaultValue', type: 'string', description: 'Default active tab' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Tab change handler' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Tab layout' },
    ],
    subComponents: ['TabsList', 'TabsTrigger', 'TabsContent'],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A controlled tab group with three panels.',
        code: `import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent, Text } from 'veil-ui';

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
    <p className="text-sm text-veil-text-muted">General settings content.</p>
  </TabsContent>
  <TabsContent value="security">
    <p className="text-sm text-veil-text-muted">Security settings content.</p>
  </TabsContent>
  <TabsContent value="billing">
    <p className="text-sm text-veil-text-muted">Billing settings content.</p>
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
    import: "import { Stepper } from 'veil-ui';",
    props: [
      { name: 'steps', type: 'Step[]', description: 'Array of step objects' },
      { name: 'currentStep', type: 'number', description: 'Active step index (0-based)' },
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Layout direction' },
    ],
  },

  // Overlay
  {
    id: 'dialog',
    name: 'Dialog',
    description: 'Modal dialog with portal-based overlay. Use for confirmations, forms, and focused tasks that require user attention.',
    category: 'overlay',
    import: "import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'onClose', type: '() => void', description: 'Close handler' },
      { name: 'children', type: 'ReactNode', description: 'Dialog content' },
    ],
    subComponents: ['DialogHeader', 'DialogTitle', 'DialogDescription', 'DialogFooter'],
    examples: [
      {
        id: 'confirmation',
        title: 'Confirmation',
        description: 'A standard confirmation dialog with destructive action.',
        code: `import { useState } from 'react';
import { Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter, Button } from 'veil-ui';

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
import { Dialog, DialogHeader, DialogTitle, DialogFooter, Button, Input, Label, Textarea } from 'veil-ui';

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
    import: "import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter, SheetClose } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'onClose', type: '() => void', description: 'Close handler' },
    ],
    subComponents: ['SheetContent', 'SheetHeader', 'SheetTitle', 'SheetDescription', 'SheetFooter', 'SheetClose'],
  },
  {
    id: 'dropdown-menu',
    name: 'DropdownMenu',
    description: 'Button-triggered menu with items and separators.',
    category: 'overlay',
    import: "import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Default open state' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Open state change' },
    ],
    subComponents: ['DropdownMenuTrigger', 'DropdownMenuContent', 'DropdownMenuItem', 'DropdownMenuSeparator', 'DropdownMenuLabel'],
  },
  {
    id: 'popover',
    name: 'Popover',
    description: 'Floating content panel anchored to a trigger.',
    category: 'overlay',
    import: "import { Popover, PopoverTrigger, PopoverContent } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Default open state' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Open state change' },
    ],
    subComponents: ['PopoverTrigger', 'PopoverContent'],
  },
  {
    id: 'hover-card',
    name: 'HoverCard',
    description: 'Delayed preview card on hover.',
    category: 'overlay',
    import: "import { HoverCard, HoverCardTrigger, HoverCardContent } from 'veil-ui';",
    props: [
      { name: 'openDelay', type: 'number', default: '300', description: 'Open delay in ms' },
      { name: 'closeDelay', type: 'number', default: '150', description: 'Close delay in ms' },
    ],
    subComponents: ['HoverCardTrigger', 'HoverCardContent'],
  },
  {
    id: 'tooltip',
    name: 'Tooltip',
    description: 'Simple hover tooltip.',
    category: 'overlay',
    import: "import { Tooltip } from 'veil-ui';",
    props: [
      { name: 'content', type: 'ReactNode', description: 'Tooltip content' },
      { name: 'side', type: "'top' | 'bottom' | 'left' | 'right'", default: "'top'", description: 'Position' },
    ],
  },

  // Data Display
  {
    id: 'card',
    name: 'Card',
    description: 'Content container with header, content, and footer slots. Use for dashboards, settings panels, and grouped content.',
    category: 'data-display',
    import: "import { Card, CardHeader, CardContent, CardFooter } from 'veil-ui';",
    props: [
      { name: 'className', type: 'string', description: 'Additional classes' },
    ],
    subComponents: ['CardHeader', 'CardContent', 'CardFooter'],
    examples: [
      {
        id: 'basic',
        title: 'Basic',
        description: 'A simple card with content only.',
        code: `import { Card, CardContent } from 'veil-ui';

<Card className="max-w-sm">
  <CardContent>
    <p className="text-sm text-veil-text-muted">
      Cards provide a flexible container for related content.
    </p>
  </CardContent>
</Card>`,
      },
      {
        id: 'with-header-footer',
        title: 'With Header & Footer',
        description: 'The complete card layout with title, content, and action buttons.',
        code: `import { Card, CardHeader, CardContent, CardFooter, Button } from 'veil-ui';

<Card className="max-w-sm">
  <CardHeader>
    <h3 className="font-semibold text-veil-text-primary">Team Plan</h3>
    <p className="text-sm text-veil-text-muted">$29/month per user</p>
  </CardHeader>
  <CardContent>
    <ul className="space-y-2 text-sm text-veil-text-secondary">
      <li> Unlimited projects </li>
      <li> Priority support </li>
      <li> Advanced analytics </li>
    </ul>
  </CardContent>
  <CardFooter className="gap-2">
    <Button size="sm">Upgrade</Button>
    <Button size="sm" variant="outline">Learn more</Button>
  </CardFooter>
</Card>`,
      },
      {
        id: 'interactive',
        title: 'Interactive',
        description: 'Cards can contain interactive elements like inputs and switches.',
        code: `import { Card, CardHeader, CardContent, Input, Switch, Label } from 'veil-ui';

<Card className="max-w-sm">
  <CardHeader>
    <h3 className="font-semibold text-veil-text-primary">Settings</h3>
  </CardHeader>
  <CardContent className="space-y-4">
    <div className="space-y-1.5">
      <Label>Display name</Label>
      <Input placeholder="Your name" />
    </div>
    <div className="flex items-center justify-between">
      <Label className="mb-0">Email notifications</Label>
      <Switch defaultChecked />
    </div>
  </CardContent>
</Card>`,
      },
    ],
  },
  {
    id: 'data-table',
    name: 'DataTable',
    description: 'Sortable data table with typed columns.',
    category: 'data-display',
    import: "import { DataTable } from 'veil-ui';",
    props: [
      { name: 'columns', type: 'DataTableColumn<T>[]', description: 'Column definitions' },
      { name: 'data', type: 'T[]', description: 'Table data' },
      { name: 'sortColumn', type: 'string', description: 'Active sort column' },
      { name: 'sortDirection', type: "'asc' | 'desc'", description: 'Sort direction' },
      { name: 'onSort', type: '(column: string) => void', description: 'Sort handler' },
    ],
  },
  {
    id: 'tree-view',
    name: 'TreeView',
    description: 'Hierarchical tree with expand/collapse and selection.',
    category: 'data-display',
    import: "import { TreeView } from 'veil-ui';",
    props: [
      { name: 'nodes', type: 'TreeNode[]', description: 'Tree data structure' },
      { name: 'selectedId', type: 'string', description: 'Selected node id' },
      { name: 'onSelect', type: '(id: string) => void', description: 'Selection handler' },
      { name: 'defaultExpandedIds', type: 'string[]', description: 'Initially expanded nodes' },
    ],
  },
  {
    id: 'accordion',
    name: 'Accordion',
    description: 'Expandable sections with single or multiple open items. Use for FAQs, settings groups, and collapsible content.',
    category: 'data-display',
    import: "import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'veil-ui';",
    props: [
      { name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Expansion mode' },
      { name: 'collapsible', type: 'boolean', default: 'false', description: 'Allow collapsing all (single only)' },
      { name: 'defaultValue', type: 'string | string[]', description: 'Default open item(s)' },
    ],
    subComponents: ['AccordionItem', 'AccordionTrigger', 'AccordionContent'],
    examples: [
      {
        id: 'single',
        title: 'Single (Default)',
        description: 'Only one item can be open at a time. Use collapsible to allow closing all items.',
        code: `import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from 'veil-ui';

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
    ],
  },
  {
    id: 'collapsible',
    name: 'Collapsible',
    description: 'Simple show/hide container with trigger.',
    category: 'data-display',
    import: "import { Collapsible, CollapsibleTrigger, CollapsibleContent } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled state' },
      { name: 'defaultOpen', type: 'boolean', default: 'false', description: 'Default state' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Change handler' },
    ],
    subComponents: ['CollapsibleTrigger', 'CollapsibleContent'],
  },
  {
    id: 'carousel',
    name: 'Carousel',
    description: 'Slideshow with controls, dots, and auto-play.',
    category: 'data-display',
    import: "import { Carousel } from 'veil-ui';",
    props: [
      { name: 'autoPlay', type: 'boolean', default: 'false', description: 'Auto-advance slides' },
      { name: 'interval', type: 'number', default: '4000', description: 'Auto-play interval ms' },
      { name: 'showControls', type: 'boolean', default: 'true', description: 'Show prev/next buttons' },
      { name: 'showDots', type: 'boolean', default: 'true', description: 'Show dot indicators' },
    ],
  },
  {
    id: 'scroll-area',
    name: 'ScrollArea',
    description: 'Custom scrollable container.',
    category: 'data-display',
    import: "import { ScrollArea } from 'veil-ui';",
    props: [
      { name: 'orientation', type: "'vertical' | 'horizontal' | 'both'", default: "'vertical'", description: 'Scroll direction' },
    ],
  },

  // Advanced
  {
    id: 'command',
    name: 'Command',
    description: 'Cmd+K command palette with search and keyboard navigation.',
    category: 'advanced',
    import: "import { Command, CommandInput, CommandList, CommandGroup, CommandItem, CommandEmpty } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'onClose', type: '() => void', description: 'Close handler' },
      { name: 'placeholder', type: 'string', default: "'Type a command...'", description: 'Search placeholder' },
    ],
    subComponents: ['CommandInput', 'CommandList', 'CommandGroup', 'CommandItem', 'CommandEmpty'],
  },
  {
    id: 'combobox',
    name: 'Combobox',
    description: 'Searchable dropdown with input filtering.',
    category: 'advanced',
    import: "import { Combobox } from 'veil-ui';",
    props: [
      { name: 'options', type: 'ComboboxOption[]', description: 'Dropdown options' },
      { name: 'value', type: 'string', description: 'Selected value' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Change handler' },
      { name: 'placeholder', type: 'string', description: 'Placeholder text' },
    ],
  },
  {
    id: 'resizable',
    name: 'Resizable',
    description: 'Drag-to-resize panel group.',
    category: 'advanced',
    import: "import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from 'veil-ui';",
    props: [
      { name: 'orientation', type: "'horizontal' | 'vertical'", default: "'horizontal'", description: 'Resize direction' },
    ],
    subComponents: ['ResizablePanel', 'ResizableHandle'],
  },
  {
    id: 'spinner',
    name: 'Spinner',
    description: 'Animated loading indicator with size variants.',
    category: 'foundation',
    import: "import { Spinner } from 'veil-ui';",
    props: [
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Spinner size' },
      { name: 'label', type: 'string', description: 'Loading label text' },
    ],
  },
  {
    id: 'toggle',
    name: 'Toggle',
    description: 'Pressable button that toggles active state.',
    category: 'foundation',
    import: "import { Toggle } from 'veil-ui';",
    props: [
      { name: 'variant', type: "'default' | 'outline' | 'ghost'", default: "'default'", description: 'Visual style' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
      { name: 'pressed', type: 'boolean', description: 'Controlled pressed state' },
      { name: 'defaultPressed', type: 'boolean', default: 'false', description: 'Default pressed state' },
      { name: 'onPressedChange', type: '(pressed: boolean) => void', description: 'Press change handler' },
    ],
  },
  {
    id: 'kbd',
    name: 'Kbd',
    description: 'Keyboard key display for shortcuts and commands.',
    category: 'foundation',
    import: "import { Kbd } from 'veil-ui';",
    props: [
      { name: 'children', type: 'ReactNode', description: 'Key text' },
    ],
  },
  {
    id: 'select',
    name: 'Select',
    description: 'Styled native select dropdown with label and error states.',
    category: 'forms',
    import: "import { Select } from 'veil-ui';",
    props: [
      { name: 'options', type: 'SelectOption[]', description: 'Dropdown options' },
      { name: 'label', type: 'string', description: 'Field label' },
      { name: 'error', type: 'string', description: 'Error message' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Input size' },
    ],
  },
  {
    id: 'aspect-ratio',
    name: 'AspectRatio',
    description: 'Container that maintains a given width-to-height ratio.',
    category: 'data-display',
    import: "import { AspectRatio } from 'veil-ui';",
    props: [
      { name: 'ratio', type: 'number', default: '1.777 (16/9)', description: 'Width/height ratio' },
    ],
  },
  {
    id: 'typography',
    name: 'Typography',
    description: 'Text primitives: Heading, Text, Muted, Lead, and Small.',
    category: 'foundation',
    import: "import { Heading, Text, Muted, Lead, Small } from 'veil-ui';",
    props: [
      { name: 'as', type: "'h1' | 'h2' | 'h3' | 'h4'", default: "'h2'", description: 'Heading tag (Heading only)' },
      { name: 'size', type: "'xs' | 'sm' | 'md' | 'lg'", default: "'md'", description: 'Text size (Text only)' },
    ],
    subComponents: ['Heading', 'Text', 'Muted', 'Lead', 'Small'],
  },
  {
    id: 'alert-dialog',
    name: 'AlertDialog',
    description: 'Modal dialog that interrupts the user with a critical confirmation.',
    category: 'overlay',
    import: "import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Open change handler' },
    ],
    subComponents: ['AlertDialogTrigger', 'AlertDialogContent', 'AlertDialogHeader', 'AlertDialogTitle', 'AlertDialogDescription', 'AlertDialogFooter', 'AlertDialogCancel', 'AlertDialogAction'],
  },
  {
    id: 'context-menu',
    name: 'ContextMenu',
    description: 'Right-click context menu displayed at cursor position.',
    category: 'overlay',
    import: "import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuLabel } from 'veil-ui';",
    props: [
      { name: 'children', type: 'ReactNode', description: 'Trigger and content' },
    ],
    subComponents: ['ContextMenuTrigger', 'ContextMenuContent', 'ContextMenuItem', 'ContextMenuSeparator', 'ContextMenuLabel', 'ContextMenuGroup'],
  },
  {
    id: 'calendar',
    name: 'Calendar',
    description: 'Month grid calendar with day selection and navigation.',
    category: 'forms',
    import: "import { Calendar } from 'veil-ui';",
    props: [
      { name: 'value', type: 'Date', description: 'Selected date' },
      { name: 'defaultValue', type: 'Date', description: 'Default selected date' },
      { name: 'onValueChange', type: '(date: Date | undefined) => void', description: 'Selection change handler' },
      { name: 'disabled', type: 'boolean', description: 'Disable all interaction' },
      { name: 'disabledDates', type: '(date: Date) => boolean', description: 'Disable specific dates' },
    ],
  },
  {
    id: 'toggle-group',
    name: 'ToggleGroup',
    description: 'Group of toggle buttons with single or multiple selection.',
    category: 'foundation',
    import: "import { ToggleGroup, ToggleGroupItem } from 'veil-ui';",
    props: [
      { name: 'type', type: "'single' | 'multiple'", default: "'single'", description: 'Selection mode' },
      { name: 'value', type: 'string | string[]', description: 'Controlled value' },
      { name: 'defaultValue', type: 'string | string[]', description: 'Default value' },
      { name: 'onValueChange', type: '(value: string | string[]) => void', description: 'Change handler' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Button size' },
      { name: 'disabled', type: 'boolean', default: 'false', description: 'Disable all items' },
    ],
    subComponents: ['ToggleGroupItem'],
  },
  {
    id: 'empty-state',
    name: 'EmptyState',
    description: 'Placeholder for empty lists, search results, and error states.',
    category: 'data-display',
    import: "import { EmptyState } from 'veil-ui';",
    props: [
      { name: 'icon', type: 'ReactNode', description: 'Icon or illustration' },
      { name: 'heading', type: 'ReactNode', description: 'Title text' },
      { name: 'description', type: 'ReactNode', description: 'Secondary text' },
      { name: 'action', type: 'ReactNode', description: 'CTA button or link' },
    ],
  },
  {
    id: 'copy-button',
    name: 'CopyButton',
    description: 'One-click copy to clipboard with visual feedback.',
    category: 'data-display',
    import: "import { CopyButton } from 'veil-ui';",
    props: [
      { name: 'text', type: 'string', description: 'Text to copy' },
      { name: 'copiedLabel', type: 'string', default: "'Copied!'", description: 'Label after copy' },
      { name: 'defaultLabel', type: 'string', default: "'Copy'", description: 'Default label' },
    ],
  },
  {
    id: 'circular-progress',
    name: 'CircularProgress',
    description: 'SVG ring progress indicator with percentage label.',
    category: 'feedback',
    import: "import { CircularProgress } from 'veil-ui';",
    props: [
      { name: 'value', type: 'number', default: '0', description: 'Progress 0–100' },
      { name: 'size', type: 'number', default: '40', description: 'Diameter in px' },
      { name: 'strokeWidth', type: 'number', default: '3', description: 'Ring thickness' },
      { name: 'showValue', type: 'boolean', default: 'true', description: 'Show percentage' },
    ],
  },
  {
    id: 'avatar-group',
    name: 'AvatarGroup',
    description: 'Stacked avatars with overflow counter.',
    category: 'data-display',
    import: "import { AvatarGroup } from 'veil-ui';",
    props: [
      { name: 'limit', type: 'number', default: '3', description: 'Max visible avatars' },
    ],
  },
  {
    id: 'simple-table',
    name: 'SimpleTable',
    description: 'Styled HTML table with headers, rows, and hover states.',
    category: 'data-display',
    import: "import { SimpleTable } from 'veil-ui';",
    props: [
      { name: 'columns', type: 'SimpleTableColumn<T>[]', description: 'Column definitions' },
      { name: 'data', type: 'T[]', description: 'Row data' },
      { name: 'footer', type: 'ReactNode', description: 'Footer content' },
    ],
  },
  {
    id: 'password-input',
    name: 'PasswordInput',
    description: 'Password field with show/hide visibility toggle.',
    category: 'forms',
    import: "import { PasswordInput } from 'veil-ui';",
    props: [
      { name: 'placeholder', type: 'string', description: 'Placeholder text' },
    ],
  },
  {
    id: 'search-input',
    name: 'SearchInput',
    description: 'Search field with icon, clear button, and loading state.',
    category: 'forms',
    import: "import { SearchInput } from 'veil-ui';",
    props: [
      { name: 'loading', type: 'boolean', description: 'Show spinner' },
      { name: 'onClear', type: '() => void', description: 'Clear handler' },
    ],
  },
  {
    id: 'tags-input',
    name: 'TagsInput',
    description: 'Free-text tag chips with add/remove support.',
    category: 'forms',
    import: "import { TagsInput } from 'veil-ui';",
    props: [
      { name: 'tags', type: 'string[]', description: 'Controlled tags' },
      { name: 'defaultTags', type: 'string[]', description: 'Default tags' },
      { name: 'onTagsChange', type: '(tags: string[]) => void', description: 'Change handler' },
      { name: 'placeholder', type: 'string', default: "'Add tag...'", description: 'Input placeholder' },
      { name: 'maxTags', type: 'number', description: 'Max tag count' },
    ],
  },
  {
    id: 'multi-select',
    name: 'MultiSelect',
    description: 'Dropdown with checkbox multi-selection.',
    category: 'forms',
    import: "import { MultiSelect } from 'veil-ui';",
    props: [
      { name: 'options', type: 'MultiSelectOption[]', description: 'Dropdown options' },
      { name: 'value', type: 'string[]', description: 'Selected values' },
      { name: 'onValueChange', type: '(value: string[]) => void', description: 'Change handler' },
    ],
  },
  {
    id: 'date-picker',
    name: 'DatePicker',
    description: 'Date selection using Calendar inside a dropdown.',
    category: 'forms',
    import: "import { DatePicker } from 'veil-ui';",
    props: [
      { name: 'value', type: 'Date', description: 'Selected date' },
      { name: 'onValueChange', type: '(date: Date | undefined) => void', description: 'Change handler' },
      { name: 'placeholder', type: 'string', default: "'Pick a date...'", description: 'Placeholder text' },
      { name: 'disabledDates', type: '(date: Date) => boolean', description: 'Disable specific dates' },
    ],
  },
  {
    id: 'menubar',
    name: 'Menubar',
    description: 'Horizontal menu bar with dropdowns and nested submenus.',
    category: 'navigation',
    import: "import { Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem } from 'veil-ui';",
    props: [
      { name: 'children', type: 'ReactNode', description: 'Menu items' },
    ],
    subComponents: ['MenubarMenu', 'MenubarTrigger', 'MenubarContent', 'MenubarItem', 'MenubarSeparator', 'MenubarLabel', 'MenubarSub', 'MenubarSubTrigger', 'MenubarSubContent'],
  },
  {
    id: 'drawer',
    name: 'Drawer',
    description: 'Slide-in panel from any side — bottom sheet on mobile.',
    category: 'overlay',
    import: "import { Drawer, DrawerHeader, DrawerTitle, DrawerContent, DrawerFooter } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'onClose', type: '() => void', description: 'Close handler' },
      { name: 'side', type: "'top' | 'right' | 'bottom' | 'left'", default: "'right'", description: 'Slide direction' },
    ],
    subComponents: ['DrawerHeader', 'DrawerTitle', 'DrawerClose', 'DrawerContent', 'DrawerFooter'],
  },
  {
    id: 'tour',
    name: 'Tour',
    description: 'Onboarding spotlight with step-by-step tooltips.',
    category: 'overlay',
    import: "import { Tour } from 'veil-ui';",
    props: [
      { name: 'steps', type: 'TourStep[]', description: 'Tour steps' },
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'onClose', type: '() => void', description: 'Close handler' },
      { name: 'onComplete', type: '() => void', description: 'Completion handler' },
    ],
  },
  {
    id: 'sonner',
    name: 'Sonner',
    description: 'Stacked toast notifications with promise support.',
    category: 'feedback',
    import: "import { SonnerProvider, useSonner } from 'veil-ui';",
    props: [
      { name: 'type', type: "'success' | 'error' | 'loading' | 'info'", default: "'info'", description: 'Toast type' },
      { name: 'title', type: 'string', description: 'Toast title' },
      { name: 'description', type: 'string', description: 'Toast body' },
      { name: 'duration', type: 'number', default: '4000', description: 'Auto-dismiss ms' },
    ],
  },
  {
    id: 'file-upload',
    name: 'FileUpload',
    description: 'Drag-and-drop file upload with file list and remove support.',
    category: 'forms',
    import: "import { FileUpload } from 'veil-ui';",
    props: [
      { name: 'files', type: 'FileUploadFile[]', description: 'Controlled files' },
      { name: 'onFilesChange', type: '(files: FileUploadFile[]) => void', description: 'Change handler' },
      { name: 'accept', type: 'string', description: 'Accepted MIME types' },
      { name: 'multiple', type: 'boolean', default: 'false', description: 'Allow multiple files' },
      { name: 'maxSize', type: 'number', description: 'Max file size in bytes' },
    ],
  },
  {
    id: 'timeline',
    name: 'Timeline',
    description: 'Vertical step timeline for activity feeds and roadmaps.',
    category: 'data-display',
    import: "import { Timeline } from 'veil-ui';",
    props: [
      { name: 'items', type: 'TimelineItemData[]', description: 'Timeline steps' },
    ],
  },
  {
    id: 'rating',
    name: 'Rating',
    description: 'Star rating with half-star support and read-only mode.',
    category: 'forms',
    import: "import { Rating } from 'veil-ui';",
    props: [
      { name: 'value', type: 'number', description: 'Controlled rating 0–max' },
      { name: 'onValueChange', type: '(value: number) => void', description: 'Change handler' },
      { name: 'max', type: 'number', default: '5', description: 'Max stars' },
      { name: 'readonly', type: 'boolean', default: 'false', description: 'Disable interaction' },
      { name: 'size', type: "'sm' | 'md' | 'lg'", default: "'md'", description: 'Star size' },
    ],
  },
  {
    id: 'number-input',
    name: 'NumberInput',
    description: 'Number field with increment/decrement stepper buttons.',
    category: 'forms',
    import: "import { NumberInput } from 'veil-ui';",
    props: [
      { name: 'value', type: 'number', description: 'Controlled value' },
      { name: 'onValueChange', type: '(value: number) => void', description: 'Change handler' },
      { name: 'min', type: 'number', description: 'Minimum value' },
      { name: 'max', type: 'number', description: 'Maximum value' },
      { name: 'step', type: 'number', default: '1', description: 'Step increment' },
    ],
  },
  {
    id: 'color-picker',
    name: 'ColorPicker',
    description: 'Hex color input with preset swatch grid.',
    category: 'forms',
    import: "import { ColorPicker } from 'veil-ui';",
    props: [
      { name: 'value', type: 'string', description: 'Hex color value' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Change handler' },
    ],
  },
  {
    id: 'bottom-navigation',
    name: 'BottomNavigation',
    description: 'Mobile tab bar with icon and label items.',
    category: 'navigation',
    import: "import { BottomNavigation } from 'veil-ui';",
    props: [
      { name: 'items', type: 'BottomNavItem[]', description: 'Navigation items' },
      { name: 'value', type: 'string', description: 'Active item value' },
      { name: 'onValueChange', type: '(value: string) => void', description: 'Selection handler' },
    ],
  },
  {
    id: 'lightbox',
    name: 'Lightbox',
    description: 'Image zoom overlay with gallery navigation.',
    category: 'overlay',
    import: "import { Lightbox } from 'veil-ui';",
    props: [
      { name: 'open', type: 'boolean', description: 'Controlled open state' },
      { name: 'onClose', type: '() => void', description: 'Close handler' },
      { name: 'images', type: 'string[]', description: 'Image URLs' },
      { name: 'currentIndex', type: 'number', default: '0', description: 'Current image index' },
      { name: 'onIndexChange', type: '(index: number) => void', description: 'Index change handler' },
    ],
  },
  {
    id: 'scroll-to-top',
    name: 'ScrollToTop',
    description: 'Floating button that appears on scroll.',
    category: 'foundation',
    import: "import { ScrollToTop } from 'veil-ui';",
    props: [
      { name: 'threshold', type: 'number', default: '400', description: 'Scroll px before showing' },
    ],
  },
  {
    id: 'description-list',
    name: 'DescriptionList',
    description: 'Key-value pairs in a styled two-column layout.',
    category: 'data-display',
    import: "import { DescriptionList } from 'veil-ui';",
    props: [
      { name: 'items', type: 'DescriptionItem[]', description: 'Key-value pairs' },
    ],
  },
  {
    id: 'banner',
    name: 'Banner',
    description: 'Sticky announcement bar with variants and dismiss.',
    category: 'feedback',
    import: "import { Banner } from 'veil-ui';",
    props: [
      { name: 'variant', type: "'default' | 'info' | 'warning' | 'success' | 'error'", default: "'default'", description: 'Visual style' },
      { name: 'dismissible', type: 'boolean', default: 'false', description: 'Show close button' },
      { name: 'icon', type: 'ReactNode', description: 'Leading icon' },
    ],
  },
];
