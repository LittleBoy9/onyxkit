import { useState, type ReactNode } from 'react';
import {
  Button, Card, CardHeader, CardContent, CardFooter,
  Input, Badge, Avatar, Textarea, Label, Checkbox,
  RadioGroup, RadioItem, Switch, Separator, Skeleton,
  Tooltip, Alert, AlertTitle, AlertDescription,
  Progress, Breadcrumb, BreadcrumbList, BreadcrumbItem,
  BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator,
  Pagination, Collapsible, CollapsibleTrigger, CollapsibleContent,
  Accordion, AccordionItem, AccordionTrigger, AccordionContent,
  Tabs, TabsList, TabsTrigger, TabsContent,
  Slider, ScrollArea,
  Dialog, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
  Sheet, SheetContent, SheetHeader,
  SheetTitle, SheetDescription, SheetFooter, SheetClose,
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent,
  DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel,
  Popover, PopoverTrigger, PopoverContent,
  HoverCard, HoverCardTrigger, HoverCardContent,
  OTPInput, Stepper, TreeView, Command, CommandList,
  CommandGroup, CommandItem, Combobox, DataTable,
  ResizablePanelGroup, ResizablePanel, ResizableHandle,
  Carousel, useToast,
  Spinner, Toggle, Kbd, Select, AspectRatio,
  Heading, Text, Muted, Lead, Small,
  AlertDialog, AlertDialogTrigger, AlertDialogContent,
  AlertDialogHeader, AlertDialogTitle, AlertDialogDescription,
  AlertDialogFooter, AlertDialogCancel, AlertDialogAction,
  ContextMenu, ContextMenuTrigger, ContextMenuContent,
  ContextMenuItem, ContextMenuSeparator, ContextMenuLabel,
  Calendar,
  ToggleGroup, ToggleGroupItem,
  EmptyState, CopyButton, CircularProgress, AvatarGroup,
  Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell,
  PasswordInput, SearchInput, TagsInput,
  MultiSelect, DatePicker,
  Menubar, MenubarMenu, MenubarTrigger, MenubarContent,
  MenubarItem, MenubarSeparator, MenubarLabel,
  Drawer, DrawerHeader, DrawerTitle, DrawerClose,
  DrawerContent, DrawerFooter,
  Tour,
  SonnerProvider, useSonner,
  FileUpload, Timeline, Rating, NumberInput, ColorPicker,
  BottomNavigation, Lightbox, ScrollToTop,
  DescriptionList, Banner,
  ThemeProvider,
  createTheme,
  FloatingButton,
  VideoPlayer,
} from 'veil-uikit';
import type { FileUploadFile } from 'veil-uikit';

// ─── Tiny inline icons for slot demos ───
const ico = 'h-4 w-4';
const PlusIcon = () => (
  <svg className={ico} viewBox="0 0 15 15" fill="none"><path d="M7.5 1v13M1 7.5h13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
);
const ArrowRightIcon = () => (
  <svg className={ico} viewBox="0 0 15 15" fill="none"><path d="M3 7.5h9M8.5 4l3.5 3.5L8.5 11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const SearchIcon = () => (
  <svg className={ico} viewBox="0 0 15 15" fill="none"><circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.2"/><path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
);
const SparkIcon = () => (
  <svg className={ico} viewBox="0 0 15 15" fill="none"><path d="M7.5 1.5l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6L2.5 6.5l3.6-1.4z" fill="currentColor"/></svg>
);
const InfoIcon = () => (
  <svg className={ico} viewBox="0 0 15 15" fill="none"><circle cx="7.5" cy="7.5" r="6" stroke="currentColor" strokeWidth="1.2"/><path d="M7.5 6.8v3.4M7.5 4.6h.01" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>
);

const SlotsLabel = ({ children }: { children: ReactNode }) => (
  <p className="text-[11px] font-medium uppercase tracking-wider text-veil-text-muted">{children}</p>
);

// ─── Foundation ───

export function ButtonDemo() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <Button>Default</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>

      <div className="space-y-2 border-t border-veil-border-subtle pt-4">
        <SlotsLabel>Slots — startContent / endContent / classNames</SlotsLabel>
        <div className="flex flex-wrap items-center gap-3">
          <Button startContent={<PlusIcon />}>New project</Button>
          <Button variant="outline" endContent={<ArrowRightIcon />}>Continue</Button>
          <Button
            startContent={<SparkIcon />}
            classNames={{ base: 'shadow-veil-surface', startContent: 'text-veil-accent-secondary' }}
          >
            Custom slot styling
          </Button>
        </div>
      </div>
    </div>
  );
}

export function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="destructive">Destructive</Badge>
    </div>
  );
}

export function AvatarDemo() {
  return (
    <div className="space-y-5">
      <div className="flex items-center gap-4">
        <Avatar size="sm" name="Alex Chen" status="online" />
        <Avatar size="md" name="Maya Rao" status="away" />
        <Avatar size="lg" name="Jon Doe" status="busy" />
        <Avatar size="xl" name="Sam Park" status="offline" />
      </div>

      <div className="space-y-2 border-t border-veil-border-subtle pt-4">
        <SlotsLabel>Slots — base / fallback / status</SlotsLabel>
        <div className="flex items-center gap-4">
          <Avatar
            size="lg"
            name="VI"
            status="online"
            classNames={{
              base: 'ring-2 ring-veil-accent ring-offset-2 ring-offset-veil-ink',
              fallback: 'text-veil-accent',
              status: 'ring-2 ring-veil-ink',
            }}
          />
          <Avatar
            size="lg"
            name="Zoe Kim"
            classNames={{ base: 'bg-veil-accent-secondary/20', fallback: 'text-veil-accent-secondary' }}
          />
        </div>
      </div>
    </div>
  );
}

export function SeparatorDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <Separator />
      <Separator label="or continue with" />
    </div>
  );
}

export function SkeletonDemo() {
  return (
    <div className="space-y-3 max-w-sm">
      <div className="flex items-center gap-3">
        <Skeleton shape="circle" className="h-10 w-10" />
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-1/3" />
          <Skeleton className="h-3 w-1/2" />
        </div>
      </div>
      <Skeleton className="h-24 w-full" />
    </div>
  );
}

export function TooltipDemo() {
  return (
    <div className="flex gap-4">
      <Tooltip content="Top tooltip">
        <Button size="sm" variant="outline">Hover Top</Button>
      </Tooltip>
      <Tooltip content="Bottom tooltip" side="bottom">
        <Button size="sm" variant="outline">Hover Bottom</Button>
      </Tooltip>
    </div>
  );
}

// ─── Forms ───

export function InputDemo() {
  return (
    <div className="max-w-sm space-y-4">
      <div className="space-y-1.5">
        <Label>Email</Label>
        <Input placeholder="you@example.com" />
      </div>
      <div className="space-y-1.5">
        <Label>Password</Label>
        <Input type="password" placeholder="••••••••" error />
        <p className="text-xs text-veil-danger">Must be at least 8 characters</p>
      </div>

      <div className="space-y-2 border-t border-veil-border-subtle pt-4">
        <SlotsLabel>Slots — startContent / endContent / classNames</SlotsLabel>
        <Input placeholder="Search components…" startContent={<SearchIcon />} />
        <Input
          placeholder="0.00"
          inputMode="decimal"
          startContent={<span className="text-sm">$</span>}
          endContent={<span className="text-xs">USD</span>}
        />
        <Input
          placeholder="username"
          startContent={<span className="text-sm">@</span>}
          classNames={{ base: 'border-veil-accent/50 focus-within:border-veil-accent', startContent: 'text-veil-accent' }}
        />
      </div>
    </div>
  );
}

export function TextareaDemo() {
  return (
    <div className="max-w-sm">
      <Textarea label="Message" placeholder="Type your message..." rows={4} />
    </div>
  );
}

export function LabelDemo() {
  return (
    <div className="space-y-2 max-w-sm">
      <Label htmlFor="demo-input">Email Address</Label>
      <Input id="demo-input" placeholder="you@example.com" />
      <Label required htmlFor="demo-input2">Password</Label>
      <Input id="demo-input2" type="password" placeholder="••••••••" />
    </div>
  );
}

export function CheckboxDemo() {
  return (
    <div className="space-y-3">
      <Checkbox label="Enable notifications" defaultChecked />
      <Checkbox label="Subscribe to newsletter" />
      <Checkbox label="Accept terms" indeterminate />
    </div>
  );
}

export function RadioGroupDemo() {
  return (
    <RadioGroup name="plan" defaultValue="pro" orientation="vertical">
      <RadioItem value="free" label="Free tier" />
      <RadioItem value="pro" label="Pro tier" />
      <RadioItem value="enterprise" label="Enterprise" />
    </RadioGroup>
  );
}

export function SwitchDemo() {
  const [on, setOn] = useState(true);
  return <Switch label={on ? 'Feature on' : 'Feature off'} checked={on} onCheckedChange={setOn} />;
}

export function SliderDemo() {
  const [val, setVal] = useState(50);
  return (
    <div className="max-w-sm space-y-3">
      <Slider value={val} onValueChange={setVal} />
      <p className="text-sm text-veil-text-muted">Value: {val}</p>
    </div>
  );
}

export function OTPInputDemo() {
  const [val, setVal] = useState('');
  return (
    <div className="space-y-3">
      <OTPInput length={6} value={val} onChange={setVal} separator="-" />
      <p className="text-sm text-veil-text-muted">Value: {val || '—'}</p>
    </div>
  );
}

// ─── Feedback ───

export function AlertDemo() {
  return (
    <div className="max-w-md space-y-3">
      <Alert variant="info">
        <AlertTitle>Heads up!</AlertTitle>
        <AlertDescription>You can add components via the CLI.</AlertDescription>
      </Alert>
      <Alert variant="success">
        <AlertTitle>Success</AlertTitle>
        <AlertDescription>Changes saved successfully.</AlertDescription>
      </Alert>

      <div className="space-y-2 border-t border-veil-border-subtle pt-4">
        <SlotsLabel>Slots — icon / content / classNames</SlotsLabel>
        <Alert variant="info" icon={<InfoIcon />} classNames={{ icon: 'text-veil-info mt-0.5' }}>
          <AlertTitle>Icon slot</AlertTitle>
          <AlertDescription>Pass an <code>icon</code> and style any slot via <code>classNames</code>.</AlertDescription>
        </Alert>
      </div>
    </div>
  );
}

export function ProgressDemo() {
  return (
    <div className="max-w-sm space-y-3">
      <Progress value={30} />
      <Progress value={65} size="sm" />
      <Progress value={90} size="lg" />
      <Progress indeterminate />
    </div>
  );
}

export function ToastDemo() {
  const { addToast } = useToast();
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={() => addToast({ title: 'Success', description: 'Saved!', variant: 'success' })}>
        Success
      </Button>
      <Button size="sm" variant="outline" onClick={() => addToast({ title: 'Warning', description: 'Check input.', variant: 'warning' })}>
        Warning
      </Button>
      <Button size="sm" variant="destructive" onClick={() => addToast({ title: 'Error', description: 'Failed.', variant: 'error' })}>
        Error
      </Button>
    </div>
  );
}

// ─── Navigation ───

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem><BreadcrumbLink href="#">Home</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbLink href="#">Products</BreadcrumbLink></BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>Electronics</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export function PaginationDemo() {
  const [page, setPage] = useState(3);
  return <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />;
}

export function TabsDemo() {
  const [val, setVal] = useState('account');
  return (
    <div className="max-w-sm">
      <Tabs value={val} onValueChange={setVal}>
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>
        <TabsContent value="account"><p className="text-sm text-veil-text-muted">Manage your account.</p></TabsContent>
        <TabsContent value="password"><p className="text-sm text-veil-text-muted">Change password.</p></TabsContent>
        <TabsContent value="settings"><p className="text-sm text-veil-text-muted">App settings.</p></TabsContent>
      </Tabs>
    </div>
  );
}

export function StepperDemo() {
  return (
    <div className="max-w-lg">
      <Stepper
        currentStep={1}
        steps={[
          { title: 'Account', description: 'Create account' },
          { title: 'Profile', description: 'Set up profile' },
          { title: 'Confirm', description: 'Review & submit' },
        ]}
      />
    </div>
  );
}

// ─── Overlay ───

export function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Dialog</Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogHeader>
          <DialogTitle>Confirm</DialogTitle>
          <DialogDescription>This action cannot be undone.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="destructive" onClick={() => setOpen(false)}>Delete</Button>
        </DialogFooter>
      </Dialog>
    </>
  );
}

export function SheetDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Sheet</Button>
      <Sheet open={open} onClose={() => setOpen(false)}>
        <SheetContent side="right">
          <SheetClose onClose={() => setOpen(false)} />
          <SheetHeader>
            <SheetTitle>Sheet Panel</SheetTitle>
            <SheetDescription>Side panel content.</SheetDescription>
          </SheetHeader>
          <SheetFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}

export function DropdownMenuDemo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Button variant="outline">Open Menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Actions</DropdownMenuLabel>
        <DropdownMenuItem shortcut="⌘C">Copy</DropdownMenuItem>
        <DropdownMenuItem shortcut="⌘V">Paste</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger>
        <Button variant="outline">Open Popover</Button>
      </PopoverTrigger>
      <PopoverContent>
        <h4 className="text-sm font-semibold text-veil-text-primary mb-2">Dimensions</h4>
        <p className="text-sm text-veil-text-muted">Set dimensions for the layer.</p>
      </PopoverContent>
    </Popover>
  );
}

export function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger>
        <span className="text-sm text-veil-accent cursor-pointer hover:underline">@veil_ui</span>
      </HoverCardTrigger>
      <HoverCardContent>
        <div className="flex items-center gap-3">
          <Avatar size="md" name="Veil UI" />
          <div>
            <p className="text-sm font-semibold text-veil-text-primary">veil-ui</p>
            <p className="text-xs text-veil-text-muted">Zero-runtime React UI kit</p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

// ─── Data Display ───

export function CardDemo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <h3 className="font-semibold text-veil-text-primary">Midnight Card</h3>
        <p className="text-sm text-veil-text-muted">Floating on ink with hairline borders.</p>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-veil-text-muted">Components are composed from plain Tailwind class strings.</p>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Confirm</Button>
        <Button size="sm" variant="outline">Cancel</Button>
      </CardFooter>
    </Card>
  );
}

export function DataTableDemo() {
  const data = [
    { name: 'Alice Chen', role: 'Engineer', status: 'Active' },
    { name: 'Bob Smith', role: 'Designer', status: 'Offline' },
    { name: 'Carol Wu', role: 'Manager', status: 'Active' },
    { name: 'David Park', role: 'Engineer', status: 'Busy' },
  ];
  return (
    <DataTable
      columns={[
        { key: 'name', header: 'Name', cell: (r: Record<string, unknown>) => r.name as string },
        { key: 'role', header: 'Role', cell: (r: Record<string, unknown>) => r.role as string },
        {
          key: 'status',
          header: 'Status',
          cell: (r: Record<string, unknown>) => (
            <Badge variant={r.status === 'Active' ? 'success' : r.status === 'Offline' ? 'secondary' : 'warning'}>
              {r.status as string}
            </Badge>
          ),
        },
      ]}
      data={data}
    />
  );
}

export function TreeViewDemo() {
  const [selected, setSelected] = useState<string[]>(['src']);
  const nodes = [
    {
      id: 'src', label: 'src',
      children: [
        {
          id: 'components', label: 'components',
          children: [
            { id: 'button', label: 'Button.tsx' },
            { id: 'card', label: 'Card.tsx' },
            { id: 'input', label: 'Input.tsx' },
          ],
        },
        { id: 'utils', label: 'utils' },
        { id: 'index', label: 'index.ts' },
      ],
    },
    { id: 'package', label: 'package.json' },
    { id: 'readme', label: 'README.md' },
  ];
  return (
    <Card className="max-w-sm p-4">
      <TreeView nodes={nodes} selectedIds={selected} onSelectionChange={setSelected} defaultExpandedIds={['src', 'components']} />
    </Card>
  );
}

export function AccordionDemo() {
  return (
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
    </Accordion>
  );
}

export function CollapsibleDemo() {
  return (
    <Card className="max-w-sm overflow-hidden">
      <Collapsible defaultOpen>
        <CollapsibleTrigger>What is veil-ui?</CollapsibleTrigger>
        <CollapsibleContent>
          A lightweight React UI component library built on Tailwind CSS with zero runtime overhead.
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}

export function CarouselDemo() {
  return (
    <div className="max-w-sm">
      <Carousel showDots showControls>
        <div className="h-40 flex items-center justify-center bg-veil-surface border border-veil-border-subtle rounded-veil-lg">
          <p className="text-lg font-semibold text-veil-text-primary">Slide 1</p>
        </div>
        <div className="h-40 flex items-center justify-center bg-veil-surface border border-veil-border-subtle rounded-veil-lg">
          <p className="text-lg font-semibold text-veil-accent">Slide 2</p>
        </div>
        <div className="h-40 flex items-center justify-center bg-veil-surface border border-veil-border-subtle rounded-veil-lg">
          <p className="text-lg font-semibold text-veil-text-muted">Slide 3</p>
        </div>
      </Carousel>
    </div>
  );
}

export function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-48 max-w-[240px]">
      <div className="p-4 space-y-3">
        {Array.from({ length: 15 }, (_, i) => (
          <p key={i} className="text-sm text-veil-text-muted">Item {i + 1} in scrollable area</p>
        ))}
      </div>
    </ScrollArea>
  );
}

// ─── Advanced ───

export function CommandDemo() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
        Open Command (⌘K)
      </Button>
      <Command open={open} onClose={() => setOpen(false)}>
        <CommandList>
          <CommandGroup heading="Suggestions">
            <CommandItem onSelect={() => setOpen(false)}>Calendar</CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>Search Emoji</CommandItem>
          </CommandGroup>
          <CommandGroup heading="Settings">
            <CommandItem onSelect={() => setOpen(false)} shortcut="⌘P">Profile</CommandItem>
            <CommandItem onSelect={() => setOpen(false)} shortcut="⌘S">Settings</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </>
  );
}

export function ComboboxDemo() {
  const [val, setVal] = useState('');
  return (
    <div className="max-w-sm">
      <Combobox
        value={val}
        onValueChange={setVal}
        options={[
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' },
          { value: 'angular', label: 'Angular' },
          { value: 'svelte', label: 'Svelte' },
          { value: 'solid', label: 'Solid' },
        ]}
        placeholder="Select framework..."
      />
    </div>
  );
}

export function ResizableDemo() {
  return (
    <div className="max-w-sm h-32">
      <ResizablePanelGroup>
        <ResizablePanel defaultSize={50}>
          <div className="h-full flex items-center justify-center text-sm text-veil-text-muted border border-veil-border-subtle rounded-veil">Panel A</div>
        </ResizablePanel>
        <ResizableHandle />
        <ResizablePanel defaultSize={50}>
          <div className="h-full flex items-center justify-center text-sm text-veil-text-muted border border-veil-border-subtle rounded-veil">Panel B</div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}


export function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <div className="flex items-center gap-2 text-sm text-veil-text-muted">
        <Spinner size="sm" />
        Loading...
      </div>
    </div>
  );
}

export function ToggleDemo() {
  return (
    <div className="flex items-center gap-3">
      <Toggle variant="default" size="sm">Default</Toggle>
      <Toggle variant="outline" size="md">Outline</Toggle>
      <Toggle variant="ghost" size="lg">Ghost</Toggle>
    </div>
  );
}

export function KbdDemo() {
  return (
    <div className="flex items-center gap-2">
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <Kbd>Enter</Kbd>
      <Kbd>Esc</Kbd>
    </div>
  );
}

export function SelectDemo() {
  return (
    <div className="max-w-sm space-y-4">
      <Select
        label="Favorite framework"
        options={[
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' },
          { value: 'angular', label: 'Angular' },
          { value: 'svelte', label: 'Svelte' },
        ]}
        defaultValue="react"
      />
      <Select
        label="With error"
        error="Please select a valid option."
        options={[
          { value: '', label: 'Choose...', disabled: true },
          { value: 'a', label: 'Option A' },
          { value: 'b', label: 'Option B' },
        ]}
      />
    </div>
  );
}

export function AspectRatioDemo() {
  return (
    <div className="max-w-sm">
      <AspectRatio ratio={16 / 9}>
        <img
          src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80"
          alt="Gradient"
          className="rounded-veil object-cover w-full h-full"
        />
      </AspectRatio>
    </div>
  );
}

export function TypographyDemo() {
  return (
    <div className="space-y-6 max-w-lg">
      <div className="space-y-2">
        <Heading as="h1">Heading 1</Heading>
        <Heading as="h2">Heading 2</Heading>
        <Heading as="h3">Heading 3</Heading>
        <Heading as="h4">Heading 4</Heading>
      </div>
      <div className="space-y-2">
        <Text size="lg">Large body text</Text>
        <Text size="md">Medium body text — the default.</Text>
        <Text size="sm">Small body text</Text>
        <Text size="xs">Extra-small body text</Text>
      </div>
      <div className="space-y-2">
        <Muted>Muted text for secondary descriptions.</Muted>
        <Lead>A leading paragraph that stands out slightly.</Lead>
        <Small>Fine-print text for legal or metadata.</Small>
      </div>
    </div>
  );
}


export function AlertDialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger>
          <Button variant="destructive" size="sm">Delete Account</Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete your account and remove your data from our servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>
              <Button variant="outline" size="sm">Cancel</Button>
            </AlertDialogCancel>
            <AlertDialogAction>
              <Button variant="destructive" size="sm">Continue</Button>
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger>
        <div className="h-32 w-64 flex items-center justify-center rounded-veil border border-dashed border-veil-border bg-veil-surface/50 text-sm text-veil-text-muted">
          Right click here
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuLabel>Actions</ContextMenuLabel>
        <ContextMenuItem>Back</ContextMenuItem>
        <ContextMenuItem disabled>Forward</ContextMenuItem>
        <ContextMenuItem>Reload</ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem>Save As...</ContextMenuItem>
        <ContextMenuItem>Print...</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  );
}

export function CalendarDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div className="flex flex-col items-start gap-4">
      <Calendar value={date} onValueChange={setDate} />
      <Muted>
        {date ? date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'No date selected'}
      </Muted>
    </div>
  );
}

export function ToggleGroupDemo() {
  const [value, setValue] = useState('center');
  const [values, setValues] = useState<string[]>(['b', 'i']);
  return (
    <div className="space-y-6">
      <div>
        <Muted className="mb-2">Single selection</Muted>
        <ToggleGroup type="single" value={value} onValueChange={(v: string | string[]) => setValue(v as string)}>
          <ToggleGroupItem value="left">Left</ToggleGroupItem>
          <ToggleGroupItem value="center">Center</ToggleGroupItem>
          <ToggleGroupItem value="right">Right</ToggleGroupItem>
        </ToggleGroup>
      </div>
      <div>
        <Muted className="mb-2">Multiple selection</Muted>
        <ToggleGroup type="multiple" value={values} onValueChange={(v: string | string[]) => setValues(v as string[])}>
          <ToggleGroupItem value="b">Bold</ToggleGroupItem>
          <ToggleGroupItem value="i">Italic</ToggleGroupItem>
          <ToggleGroupItem value="u">Underline</ToggleGroupItem>
        </ToggleGroup>
      </div>
    </div>
  );
}


export function EmptyStateDemo() {
  return (
    <EmptyState
      icon={
        <svg width="32" height="32" viewBox="0 0 15 15" fill="none" className="text-veil-text-muted">
          <path d="M7.5 0.875C3.84187 0.875 0.875 3.84187 0.875 7.5C0.875 11.1581 3.84187 14.125 7.5 14.125C11.1581 14.125 14.125 11.1581 14.125 7.5C14.125 3.84187 11.1581 0.875 7.5 0.875ZM7.5 1.825C10.6344 1.825 13.175 4.36562 13.175 7.5C13.175 10.6344 10.6344 13.175 7.5 13.175C4.36562 13.175 1.825 10.6344 1.825 7.5C1.825 4.36562 4.36562 1.825 7.5 1.825Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      }
      heading="No results found"
      description="Try adjusting your search or filters to find what you're looking for."
      action={<Button size="sm">Clear Filters</Button>}
    />
  );
}

export function CopyButtonDemo() {
  return (
    <div className="flex items-center gap-3">
      <code className="rounded-veil bg-veil-surface px-3 py-1.5 text-sm text-veil-text-secondary border border-veil-border-subtle">npm install veil-uikit</code>
      <CopyButton text="npm install veil-uikit" />
    </div>
  );
}

export function CircularProgressDemo() {
  return (
    <div className="flex items-center gap-6">
      <CircularProgress value={0} size={48} />
      <CircularProgress value={35} size={48} />
      <CircularProgress value={72} size={48} />
      <CircularProgress value={100} size={48} />
    </div>
  );
}

export function AvatarGroupDemo() {
  return (
    <AvatarGroup limit={3}>
      <Avatar name="JD" />
      <Avatar name="AK" />
      <Avatar name="ML" />
      <Avatar name="SR" />
      <Avatar name="TW" />
    </AvatarGroup>
  );
}

export function TableDemo() {
  return (
    <Table striped gridlines>
      <TableHeader>
        <TableRow>
          <TableHead>Package</TableHead>
          <TableHead>Version</TableHead>
          <TableHead align="right">Downloads</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {[
          { name: 'veil-ui', version: '0.1.0', downloads: '1,240' },
          { name: 'react', version: '18.3.1', downloads: '98,200' },
          { name: 'tailwindcss', version: '3.4.4', downloads: '44,100' },
        ].map((r) => (
          <TableRow key={r.name}>
            <TableCell>{r.name}</TableCell>
            <TableCell>{r.version}</TableCell>
            <TableCell align="right">{r.downloads}</TableCell>
          </TableRow>
        ))}
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell colSpan={2}>Total</TableCell>
          <TableCell align="right">143,540</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  );
}

export function PasswordInputDemo() {
  return (
    <div className="max-w-sm space-y-4">
      <PasswordInput placeholder="Enter password" />
      <PasswordInput placeholder="Confirm password" defaultValue="secret123" />
    </div>
  );
}

export function SearchInputDemo() {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
    setLoading(true);
    setTimeout(() => setLoading(false), 800);
  };

  return (
    <div className="max-w-sm">
      <SearchInput
        placeholder="Search..."
        value={value}
        onChange={handleSearch}
        loading={loading}
        onClear={() => setValue('')}
      />
    </div>
  );
}

export function TagsInputDemo() {
  const [tags, setTags] = useState(['React', 'TypeScript']);
  return (
    <div className="max-w-sm">
      <TagsInput tags={tags} onTagsChange={setTags} placeholder="Add tags..." />
    </div>
  );
}

export function MultiSelectDemo() {
  const [value, setValue] = useState<string[]>(['react', 'vue']);
  return (
    <div className="max-w-sm">
      <MultiSelect
        value={value}
        onValueChange={setValue}
        options={[
          { value: 'react', label: 'React' },
          { value: 'vue', label: 'Vue' },
          { value: 'angular', label: 'Angular' },
          { value: 'svelte', label: 'Svelte' },
          { value: 'solid', label: 'Solid' },
        ]}
        placeholder="Select frameworks..."
      />
    </div>
  );
}

export function DatePickerDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
    <div className="max-w-sm">
      <DatePicker value={date} onValueChange={setDate} />
    </div>
  );
}

export function MenubarDemo() {
  return (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>New Tab</MenubarItem>
          <MenubarItem>New Window</MenubarItem>
          <MenubarSeparator />
          <MenubarItem disabled>Share</MenubarItem>
          <MenubarItem>Print...</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>Edit</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Undo</MenubarItem>
          <MenubarItem>Redo</MenubarItem>
          <MenubarSeparator />
          <MenubarItem>Cut</MenubarItem>
          <MenubarItem>Copy</MenubarItem>
          <MenubarItem>Paste</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarLabel>Appearance</MenubarLabel>
          <MenubarItem>Zoom In</MenubarItem>
          <MenubarItem>Zoom Out</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );
}

export function DrawerDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button size="sm" onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer open={open} onClose={() => setOpen(false)} side="right">
        <DrawerHeader>
          <DrawerTitle>Edit Profile</DrawerTitle>
          <DrawerClose onClick={() => setOpen(false)}>
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="h-4 w-4">
              <path d="M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
            </svg>
          </DrawerClose>
        </DrawerHeader>
        <DrawerContent>
          <div className="space-y-4">
            <Input placeholder="Full name" />
            <Input placeholder="Email" type="email" />
            <Textarea placeholder="Bio" />
          </div>
        </DrawerContent>
        <DrawerFooter>
          <Button size="sm" className="w-full">Save Changes</Button>
        </DrawerFooter>
      </Drawer>
    </div>
  );
}

export function TourDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <Button size="sm" onClick={() => setOpen(true)}>Start Tour</Button>
      <Tour
        open={open}
        onClose={() => setOpen(false)}
        steps={[
          {
            target: '#sidebar-logo',
            title: 'Welcome to veil-ui',
            description: 'This is your navigation sidebar. Click any component to view its docs.',
          },
          {
            target: '#search-input',
            title: 'Search Components',
            description: 'Quickly find any component by typing its name here.',
          },
        ]}
      />
    </div>
  );
}

export function SonnerDemo() {
  return (
    <SonnerProvider>
      <SonnerDemoInner />
    </SonnerProvider>
  );
}

function SonnerDemoInner() {
  const { addToast, promise } = useSonner();

  const handlePromise = () => {
    promise(
      new Promise((resolve) => setTimeout(resolve, 2000)),
      { loading: 'Saving...', success: 'Saved successfully!', error: 'Failed to save' }
    );
  };

  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" variant="outline" onClick={() => addToast({ type: 'success', title: 'Changes saved' })}>
        Success
      </Button>
      <Button size="sm" variant="outline" onClick={() => addToast({ type: 'error', title: 'Something went wrong' })}>
        Error
      </Button>
      <Button size="sm" variant="outline" onClick={() => addToast({ type: 'info', title: 'New update available' })}>
        Info
      </Button>
      <Button size="sm" variant="outline" onClick={handlePromise}>
        Promise
      </Button>
    </div>
  );
}


export function FileUploadDemo() {
  const [files, setFiles] = useState<FileUploadFile[]>([]);
  return (
    <div className="max-w-sm">
      <FileUpload files={files} onFilesChange={setFiles} multiple accept="image/*" maxSize={5 * 1024 * 1024} />
    </div>
  );
}

export function TimelineDemo() {
  return (
    <div className="max-w-sm">
      <Timeline
        items={[
          { id: '1', title: 'Order placed', description: 'Your order #1234 has been placed.', time: '2 hours ago', variant: 'success' },
          { id: '2', title: 'Payment confirmed', description: 'Payment of $129.00 received.', time: '1 hour ago', variant: 'success' },
          { id: '3', title: 'Shipped', description: 'Package is on its way to you.', time: '30 min ago', variant: 'active' },
          { id: '4', title: 'Delivered', description: 'Package will arrive soon.', variant: 'default' },
        ]}
      />
    </div>
  );
}

export function RatingDemo() {
  const [value, setValue] = useState(3.5);
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Rating value={value} onValueChange={setValue} size="lg" />
        <span className="text-sm text-veil-text-muted">{value} / 5</span>
      </div>
      <div className="flex items-center gap-3">
        <Rating value={4} readonly size="md" />
        <span className="text-sm text-veil-text-muted">Read-only</span>
      </div>
    </div>
  );
}

export function NumberInputDemo() {
  const [value, setValue] = useState(5);
  return (
    <div className="flex items-center gap-6">
      <NumberInput value={value} onValueChange={setValue} min={0} max={20} step={1} />
      <div className="text-sm text-veil-text-muted">Value: {value}</div>
    </div>
  );
}

export function ColorPickerDemo() {
  const [color, setColor] = useState('#2FA084');
  return (
    <div className="flex flex-col items-start gap-3">
      <ColorPicker value={color} onValueChange={setColor} />
      <div className="text-sm text-veil-text-muted">Selected: {color}</div>
    </div>
  );
}


export function BottomNavigationDemo() {
  const [value, setValue] = useState('home');
  return (
    <div className="relative h-48 rounded-veil-lg border border-veil-border bg-veil-surface/30 overflow-hidden">
      <div className="flex h-full items-center justify-center text-sm text-veil-text-muted">
        Selected: {value}
      </div>
      <BottomNavigation
        value={value}
        onValueChange={setValue}
        items={[
          { value: 'home', label: 'Home', icon: (
            <svg width="20" height="20" viewBox="0 0 15 15" fill="none"><path d="M7.07926 0.222058C7.31275 -0.0739701 7.6873 -0.0739701 7.92079 0.222058L14.4039 7.07417C14.7706 7.52484 14.4446 8.19999 13.8661 8.19999H12.1999V13.2C12.1999 13.642 11.8419 14 11.3999 14H8.99992V10.5C8.99992 10.2238 8.77606 10 8.49992 10H6.49992C6.22378 10 5.99992 10.2238 5.99992 10.5V14H3.59992C3.15789 14 2.79992 13.642 2.79992 13.2V8.19999H1.1338C0.555341 8.19999 0.229397 7.52484 0.596109 7.07417L7.07926 0.222058Z" fill="currentColor"/></svg>
          )},
          { value: 'search', label: 'Search', icon: (
            <svg width="20" height="20" viewBox="0 0 15 15" fill="none"><path d="M10 6.5C10 8.433 8.433 10 6.5 10C4.567 10 3 8.433 3 6.5C3 4.567 4.567 3 6.5 3C8.433 3 10 4.567 10 6.5ZM9.30884 10.0159C8.53901 10.6318 7.56251 11 6.5 11C4.01472 11 2 8.98528 2 6.5C2 4.01472 4.01472 2 6.5 2C8.98528 2 11 4.01472 11 6.5C11 7.56251 10.6318 8.53901 10.0159 9.30884L12.8536 12.1464C13.0488 12.3417 13.0488 12.6583 12.8536 12.8536C12.6583 13.0488 12.3417 13.0488 12.1464 12.8536L9.30884 10.0159Z" fill="currentColor"/></svg>
          )},
          { value: 'profile', label: 'Profile', icon: (
            <svg width="20" height="20" viewBox="0 0 15 15" fill="none"><path d="M7.5 0.875C5.49797 0.875 3.875 2.49797 3.875 4.5C3.875 6.15288 4.98124 7.54738 6.49373 7.98351C5.2997 8.12906 4.27557 8.56056 3.50419 9.22478C2.36275 10.2083 1.875 11.5989 1.875 13.25C1.875 13.5261 2.09886 13.75 2.375 13.75C2.65114 13.75 2.875 13.5261 2.875 13.25C2.875 11.8201 3.28709 10.7275 4.14765 9.99059C5.0082 9.25368 6.26466 8.875 7.875 8.875H8.125C9.73534 8.875 10.9918 9.25368 11.8524 9.99059C12.7129 10.7275 13.125 11.8201 13.125 13.25C13.125 13.5261 13.3489 13.75 13.625 13.75C13.9011 13.75 14.125 13.5261 14.125 13.25C14.125 11.5989 13.6373 10.2083 12.4958 9.22478C11.7244 8.56056 10.7003 8.12906 9.50627 7.98351C11.0188 7.54738 12.125 6.15288 12.125 4.5C12.125 2.49797 10.502 0.875 7.5 0.875ZM4.875 4.5C4.875 3.05025 6.05025 1.875 7.5 1.875C8.94975 1.875 10.125 3.05025 10.125 4.5C10.125 5.94975 8.94975 7.125 7.5 7.125C6.05025 7.125 4.875 5.94975 4.875 4.5Z" fill="currentColor"/></svg>
          )},
        ]}
      />
    </div>
  );
}

export function LightboxDemo() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const images = [
    'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&q=80',
    'https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&q=80',
    'https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=1200&q=80',
  ];
  return (
    <div>
      <div className="flex gap-2">
        {images.map((src, i) => (
          <button key={i} onClick={() => { setIndex(i); setOpen(true); }} className="rounded-veil overflow-hidden border border-veil-border hover:border-veil-accent/30 transition-colors">
            <img src={src} alt="" className="h-20 w-20 object-cover" />
          </button>
        ))}
      </div>
      <Lightbox open={open} onClose={() => setOpen(false)} images={images} currentIndex={index} onIndexChange={setIndex} />
    </div>
  );
}

export function ScrollToTopDemo() {
  return (
    <div className="space-y-2">
      <p className="text-sm text-veil-text-muted">Scroll down to see the button appear in the bottom-right corner.</p>
      <div className="h-64 overflow-auto rounded-veil border border-veil-border bg-veil-surface/30 p-4">
        <div className="space-y-4">
          {Array.from({ length: 20 }, (_, i) => (
            <p key={i} className="text-sm text-veil-text-muted">Line {i + 1}: Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          ))}
        </div>
        <ScrollToTop threshold={100} />
      </div>
    </div>
  );
}

export function DescriptionListDemo() {
  return (
    <div className="max-w-sm">
      <DescriptionList
        items={[
          { term: 'Name', detail: 'Alice Chen' },
          { term: 'Email', detail: 'alice@example.com' },
          { term: 'Role', detail: 'Product Designer' },
          { term: 'Department', detail: 'Design' },
          { term: 'Location', detail: 'San Francisco, CA' },
          { term: 'Status', detail: <Badge variant="success">Active</Badge> },
        ]}
      />
    </div>
  );
}

export function BannerDemo() {
  return (
    <div className="space-y-3 max-w-lg">
      <Banner variant="info" icon={<svg width="16" height="16" viewBox="0 0 15 15" fill="none"><path d="M7.5 1C3.91015 1 1 3.91015 1 7.5C1 11.0899 3.91015 14 7.5 14C11.0899 14 14 11.0899 14 7.5C14 3.91015 11.0899 1 7.5 1ZM7.5 2C10.5376 2 13 4.46243 13 7.5C13 10.5376 10.5376 13 7.5 13C4.46243 13 2 10.5376 2 7.5C2 4.46243 4.46243 2 7.5 2ZM7.5 10C7.77614 10 8 9.77614 8 9.5V7.5C8 7.22386 7.77614 7 7.5 7C7.22386 7 7 7.22386 7 7.5V9.5C7 9.77614 7.22386 10 7.5 10ZM7.5 5.5C7.77614 5.5 8 5.27614 8 5C8 4.72386 7.77614 4.5 7.5 4.5C7.22386 4.5 7 4.72386 7 5C7 5.27614 7.22386 5.5 7.5 5.5Z" fill="currentColor"/></svg>}>
        A new software update is available.
      </Banner>
      <Banner variant="warning" dismissible>
        Your subscription expires in 3 days.
      </Banner>
      <Banner variant="success">
        Your changes have been saved successfully.
      </Banner>
    </div>
  );
}


export function ThemeConfiguratorDemo() {
  const [accent, setAccent] = useState('#2FA084');
  const [danger, setDanger] = useState('#ef4444');
  const [success, setSuccess] = useState('#22c55e');
  const [radius, setRadius] = useState('8');

  const customTheme = createTheme({
    colors: {
      accent,
      danger,
      success,
    },
    radius: {
      base: `${radius}px`,
      lg: `${Number(radius) + 4}px`,
    },
  });

  return (
    <div className="space-y-6 w-full">
      {/* Controls */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs">Accent</Label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={accent}
              onChange={(e) => setAccent(e.target.value)}
              className="h-8 w-8 rounded cursor-pointer border-0 p-0"
            />
            <code className="text-xs text-veil-text-muted font-mono">{accent}</code>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Danger</Label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={danger}
              onChange={(e) => setDanger(e.target.value)}
              className="h-8 w-8 rounded cursor-pointer border-0 p-0"
            />
            <code className="text-xs text-veil-text-muted font-mono">{danger}</code>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Success</Label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={success}
              onChange={(e) => setSuccess(e.target.value)}
              className="h-8 w-8 rounded cursor-pointer border-0 p-0"
            />
            <code className="text-xs text-veil-text-muted font-mono">{success}</code>
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Radius ({radius}px)</Label>
          <input
            type="range"
            min="0"
            max="24"
            value={radius}
            onChange={(e) => setRadius(e.target.value)}
            className="w-full accent-veil-accent"
          />
        </div>
      </div>

      {/* Themed Preview */}
      <ThemeProvider theme={customTheme}>
        <div className="space-y-4 rounded-veil-lg border border-veil-border bg-veil-surface/30 p-6">
          <div className="flex flex-wrap gap-3">
            <Button>Default</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="ghost">Ghost</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge>Default</Badge>
            <Badge variant="success">Success</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="warning">Warning</Badge>
          </div>
          <div className="flex items-center gap-4">
            <Avatar size="md" name="Themed" status="online" />
            <Progress value={65} className="max-w-[200px] flex-1" />
          </div>
          <div className="max-w-sm">
            <Input placeholder="Themed input..." />
          </div>
        </div>
      </ThemeProvider>
    </div>
  );
}

export function FloatingButtonDemo() {
  return (
    <div className="flex min-h-[240px] flex-col items-center justify-end gap-6">
      <div className="flex items-center gap-3">
        <FloatingButton position="static" size="sm" aria-label="Add" />
        <FloatingButton position="static" variant="surface" badge={3} aria-label="Messages" />
        <FloatingButton position="static" label="New post" />
      </div>
      <FloatingButton
        position="static"
        aria-label="Create"
        actions={[
          { id: 'doc', label: 'Document', icon: <svg viewBox="0 0 15 15" fill="none"><path d="M4 2h5l2.5 2.5V13H4V2Z" stroke="currentColor" strokeWidth="1.3" /></svg> },
          { id: 'img', label: 'Image', icon: <svg viewBox="0 0 15 15" fill="none"><path d="M2 3.5h11v8H2v-8Z" stroke="currentColor" strokeWidth="1.3" /></svg> },
        ]}
      />
    </div>
  );
}

export function VideoPlayerDemo() {
  return (
    <div className="w-full">
      <VideoPlayer src="./sample.mp4" poster="./sample-poster.jpg" />
    </div>
  );
}
