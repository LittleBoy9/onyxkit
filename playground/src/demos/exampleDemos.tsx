/**
 * Per-example live demo components.
 * Each example has its own focused, minimal rendered output.
 */

import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger, Alert, AlertDescription,
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription,
  AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger, AlertTitle,
  AspectRatio, Avatar, AvatarGroup, Badge, Banner, BottomNavigation, Breadcrumb,
  BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator,
  Button, Calendar, Card, CardContent, CardFooter, CardHeader, Carousel, Checkbox,
  CircularProgress, Collapsible, CollapsibleContent, CollapsibleTrigger, ColorPicker,
  Combobox, Command, CommandGroup, CommandItem, CommandList, ContextMenu, ContextMenuContent,
  ContextMenuItem, ContextMenuLabel, ContextMenuSeparator, ContextMenuTrigger, CopyButton,
  DataTable, DatePicker, DescriptionList, Dialog, DialogDescription, DialogFooter,
  DialogHeader, DialogTitle, Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader,
  DrawerTitle, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger, EmptyState, FileUpload, Heading, HoverCard,
  HoverCardContent, HoverCardTrigger, Input, Kbd, Label, Lead, Lightbox, Menubar,
  MenubarContent, MenubarItem, MenubarLabel, MenubarMenu, MenubarSeparator, MenubarTrigger,
  MultiSelect, Muted, NumberInput, OTPInput, Pagination, PasswordInput, Popover,
  PopoverContent, PopoverTrigger, Progress, RadioGroup, RadioItem, Rating, ResizableHandle,
  ResizablePanel, ResizablePanelGroup, ScrollArea, ScrollToTop, SearchInput, Select,
  Separator, Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle,
  Skeleton, Slider, Small, SonnerProvider, Spinner, Stepper, Switch, Table, TableBody,
  TableCaption, TableCell, TableFooter, TableHead, TableHeader, TableRow, Tabs, TabsContent,
  TabsList, TabsTrigger, TagsInput, Text, Textarea, ThemeProvider, Timeline, Toggle,
  ToggleGroup, ToggleGroupItem, Tooltip, Tour, TreeView, createTheme, useSonner,
  useToast,
  CardTitle,
  CardDescription,
  CardMedia,
  FloatingButton,
  VideoPlayer,
} from 'onyxkit';
import type { DateRange } from 'onyxkit';
import { VideoSourceStudio } from '../components/VideoSourceStudio';
import type { DataTableColumn, FileUploadFile } from 'onyxkit';

// ─── Button ───

export function ButtonVariantsDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button>Default</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}

export function ButtonSizesDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Button size="sm">Small</Button>
      <Button size="md">Medium</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}

export function ButtonStatesDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button disabled>Disabled</Button>
      <Button variant="outline" disabled>Outline Disabled</Button>
      <Button variant="ghost" disabled>Ghost Disabled</Button>
    </div>
  );
}

export function ButtonWithIconsDemo() {
  return (
    <Button>
      <svg width="16" height="16" viewBox="0 0 15 15" fill="none" className="mr-1.5">
        <path d="M7.5 0.875C3.84187 0.875 0.875 3.84187 0.875 7.5C0.875 11.1581 3.84187 14.125 7.5 14.125C11.1581 14.125 14.125 11.1581 14.125 7.5C14.125 3.84187 11.1581 0.875 7.5 0.875ZM7.875 4.375C7.875 4.16789 7.70711 4 7.5 4C7.29289 4 7.125 4.16789 7.125 4.375V7.125H4.375C4.16789 7.125 4 7.29289 4 7.5C4 7.70711 4.16789 7.875 4.375 7.875H7.125V10.625C7.125 10.8321 7.29289 11 7.5 11C7.70711 11 7.875 10.8321 7.875 10.625V7.875H10.625C10.8321 7.875 11 7.70711 11 7.5C11 7.29289 10.8321 7.125 10.625 7.125H7.875V4.375Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
      </svg>
      New Project
    </Button>
  );
}

export function ButtonCustomStylingDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button className="rounded-full px-6">Pill Shape</Button>
      <Button className="bg-onyx-accent/10 text-onyx-accent hover:bg-onyx-accent/20 border border-onyx-accent/20">
        Accent Subtle
      </Button>
      <Button className="w-full max-w-[200px]">Full Width</Button>
    </div>
  );
}

// ─── Badge ───

export function BadgeVariantsDemo() {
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

export function BadgeInContextDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="text-sm text-onyx-text-secondary">Notifications</span>
      <Badge variant="destructive">12</Badge>
      <Button size="sm" variant="outline">
        Messages <Badge variant="secondary" className="ml-1.5">3</Badge>
      </Button>
    </div>
  );
}

// ─── Avatar ───

export function AvatarSizesDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="sm" name="Alex Chen" />
      <Avatar size="md" name="Maya Rao" />
      <Avatar size="lg" name="Jon Doe" />
      <Avatar size="xl" name="Sam Park" />
    </div>
  );
}

export function AvatarWithStatusDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="md" name="Alex" status="online" />
      <Avatar size="md" name="Maya" status="away" />
      <Avatar size="md" name="Jon" status="busy" />
      <Avatar size="md" name="Sam" status="offline" />
    </div>
  );
}

export function AvatarShapesDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" name="Circle" shape="circle" />
      <Avatar size="lg" name="Square" shape="square" />
    </div>
  );
}

export function AvatarImageFallbackDemo() {
  return (
    <div className="flex items-center gap-4">
      <Avatar size="lg" src="https://i.pravatar.cc/150?img=11" name="With Image" />
      <Avatar size="lg" name="Fallback" />
    </div>
  );
}

// ─── Tooltip ───

export function TooltipPositionsDemo() {
  return (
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
    </div>
  );
}

export function TooltipWithIconDemo() {
  return (
    <Tooltip content="Add to library">
      <button className="p-2 rounded-lg border border-onyx-border hover:bg-onyx-surface text-onyx-text-secondary transition-colors">
        <svg width="16" height="16" viewBox="0 0 15 15" fill="none">
          <path d="M7.5 0.875C3.84187 0.875 0.875 3.84187 0.875 7.5C0.875 11.1581 3.84187 14.125 7.5 14.125C11.1581 14.125 14.125 11.1581 14.125 7.5C14.125 3.84187 11.1581 0.875 7.5 0.875ZM7.875 4.375C7.875 4.16789 7.70711 4 7.5 4C7.29289 4 7.125 4.16789 7.125 4.375V7.125H4.375C4.16789 7.125 4 7.29289 4 7.5C4 7.70711 4.16789 7.875 4.375 7.875H7.125V10.625C7.125 10.8321 7.29289 11 7.5 11C7.70711 11 7.875 10.8321 7.875 10.625V7.875H10.625C10.8321 7.875 11 7.70711 11 7.5C11 7.29289 10.8321 7.125 10.625 7.125H7.875V4.375Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd" />
        </svg>
      </button>
    </Tooltip>
  );
}

// ─── Separator ───

export function SeparatorBasicDemo() {
  return (
    <div className="space-y-4 max-w-sm">
      <p className="text-sm text-onyx-text-secondary">Content above</p>
      <Separator />
      <p className="text-sm text-onyx-text-secondary">Content below</p>
    </div>
  );
}

export function SeparatorWithLabelDemo() {
  return (
    <div className="max-w-sm">
      <Separator label="or continue with" />
    </div>
  );
}

export function SeparatorVerticalDemo() {
  return (
    <div className="flex items-center gap-3 h-8">
      <span className="text-sm text-onyx-text-secondary">Item 1</span>
      <Separator orientation="vertical" />
      <span className="text-sm text-onyx-text-secondary">Item 2</span>
      <Separator orientation="vertical" />
      <span className="text-sm text-onyx-text-secondary">Item 3</span>
    </div>
  );
}

// ─── Skeleton ───

export function InputBasicDemo() {
  return <Input placeholder="Enter your email" />;
}

export function InputWithLabelDemo() {
  return (
    <div className="space-y-1.5 max-w-sm">
      <Label htmlFor="email">Email Address</Label>
      <Input id="email" placeholder="you@example.com" />
    </div>
  );
}

export function InputErrorStateDemo() {
  return (
    <div className="space-y-1.5 max-w-sm">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" placeholder="••••••••" error />
      <p className="text-xs text-onyx-danger">Must be at least 8 characters</p>
    </div>
  );
}

export function InputDisabledDemo() {
  return <Input placeholder="Disabled input" disabled />;
}

// ─── Textarea ───

export function TextareaBasicDemo() {
  return (
    <div className="max-w-sm space-y-1.5">
      <Label>Message</Label>
      <Textarea placeholder="Type your message..." rows={4} />
    </div>
  );
}

export function TextareaWithErrorDemo() {
  return (
    <div className="max-w-sm space-y-1.5">
      <Label>Bio</Label>
      <Textarea placeholder="Tell us about yourself..." rows={3} error="Bio must be at least 50 characters." />
    </div>
  );
}

// ─── Checkbox ───

export function CheckboxBasicDemo() {
  return (
    <div className="space-y-3">
      <Checkbox label="Enable notifications" defaultChecked />
      <Checkbox label="Subscribe to newsletter" />
      <Checkbox label="Accept terms and conditions" />
    </div>
  );
}

export function CheckboxIndeterminateDemo() {
  return <Checkbox label="Select all items" indeterminate />;
}

export function CheckboxDisabledDemo() {
  return (
    <div className="space-y-3">
      <Checkbox label="Enabled" defaultChecked />
      <Checkbox label="Disabled checked" defaultChecked disabled />
      <Checkbox label="Disabled unchecked" disabled />
    </div>
  );
}

// ─── Switch ───

import { useState } from 'react';

export function SwitchBasicDemo() {
  const [on, setOn] = useState(true);
  return (
    <Switch
      label={on ? 'Notifications on' : 'Notifications off'}
      checked={on}
      onCheckedChange={setOn}
    />
  );
}

export function SwitchSizesDemo() {
  return (
    <div className="space-y-3">
      <Switch size="sm" label="Small switch" defaultChecked />
      <Switch size="md" label="Medium switch" defaultChecked />
    </div>
  );
}

export function SwitchDisabledDemo() {
  return (
    <div className="space-y-3">
      <Switch label="Enabled" defaultChecked />
      <Switch label="Disabled checked" defaultChecked disabled />
      <Switch label="Disabled unchecked" disabled />
    </div>
  );
}

// ─── OTPInput ───

export function OTPInputBasicDemo() {
  const [val, setVal] = useState('');
  return (
    <div className="space-y-3">
      <OTPInput length={6} value={val} onChange={setVal} separator="-" />
      <p className="text-sm text-onyx-text-muted">Value: {val || '—'}</p>
    </div>
  );
}

export function OTPInputSizesDemo() {
  return (
    <div className="space-y-4">
      <OTPInput length={4} size="sm" />
      <OTPInput length={4} size="md" />
      <OTPInput length={4} size="lg" />
    </div>
  );
}

// ─── Alert ───

export function AlertVariantsDemo() {
  return (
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
    </div>
  );
}

export function AlertWithoutTitleDemo() {
  return (
    <Alert variant="info">
      <AlertDescription>This is a simple alert without a title.</AlertDescription>
    </Alert>
  );
}

// ─── Progress ───

export function ProgressSizesDemo() {
  return (
    <div className="space-y-3 max-w-sm">
      <Progress value={65} size="sm" />
      <Progress value={65} size="md" />
      <Progress value={65} size="lg" />
    </div>
  );
}

export function ProgressValuesDemo() {
  return (
    <div className="space-y-3 max-w-sm">
      <Progress value={0} />
      <Progress value={25} />
      <Progress value={50} />
      <Progress value={75} />
      <Progress value={100} />
    </div>
  );
}

export function ProgressIndeterminateDemo() {
  return (
    <div className="max-w-sm">
      <Progress indeterminate />
    </div>
  );
}

// ─── Card ───

export function CardBasicDemo() {
  return (
    <Card className="max-w-sm">
      <CardContent>
        <p className="text-sm text-onyx-text-muted">
          Cards provide a flexible container for related content.
        </p>
      </CardContent>
    </Card>
  );
}

export function CardWithHeaderFooterDemo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <h3 className="font-semibold text-onyx-text-primary">Team Plan</h3>
        <p className="text-sm text-onyx-text-muted">$29/month per user</p>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-sm text-onyx-text-secondary">
          <li>Unlimited projects</li>
          <li>Priority support</li>
          <li>Advanced analytics</li>
        </ul>
      </CardContent>
      <CardFooter className="gap-2">
        <Button size="sm">Upgrade</Button>
        <Button size="sm" variant="outline">Learn more</Button>
      </CardFooter>
    </Card>
  );
}

export function CardInteractiveDemo() {
  return (
    <Card className="max-w-sm">
      <CardHeader>
        <h3 className="font-semibold text-onyx-text-primary">Settings</h3>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label>Display name</Label>
          <Input placeholder="Your name" />
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm">Email notifications</span>
          <Switch defaultChecked />
        </div>
      </CardContent>
    </Card>
  );
}

// ─── Dialog ───

export function DialogConfirmationDemo() {
  const [open, setOpen] = useState(false);
  return (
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
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="destructive" onClick={() => setOpen(false)}>Delete</Button>
        </DialogFooter>
      </Dialog>
    </>
  );
}

export function DialogWithFormDemo() {
  const [open, setOpen] = useState(false);
  return (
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
    </>
  );
}

// ─── Tabs ───

export function TabsBasicDemo() {
  const [val, setVal] = useState('account');
  return (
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
    </Tabs>
  );
}

export function TabsVerticalDemo() {
  return (
    <Tabs orientation="vertical" defaultValue="general">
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
    </Tabs>
  );
}

// ─── Breadcrumb ───

export function BreadcrumbBasicDemo() {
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

// ─── Pagination ───

export function PaginationBasicDemo() {
  const [page, setPage] = useState(3);
  return <Pagination currentPage={page} totalPages={10} onPageChange={setPage} />;
}

export function PaginationSiblingCountDemo() {
  const [page, setPage] = useState(5);
  return (
    <div className="space-y-3">
      <Pagination currentPage={page} totalPages={20} onPageChange={setPage} siblingCount={1} />
      <Pagination currentPage={page} totalPages={20} onPageChange={setPage} siblingCount={2} />
    </div>
  );
}

// ─── Accordion ───

export function AccordionSingleDemo() {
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

export function AccordionMultipleDemo() {
  return (
    <Accordion type="multiple" defaultValue={['item-1']} className="max-w-sm">
      <AccordionItem value="item-1">
        <AccordionTrigger>First section</AccordionTrigger>
        <AccordionContent>This section can stay open while others are toggled.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Second section</AccordionTrigger>
        <AccordionContent>Multiple sections can be open at the same time.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

// ─── Theme Configurator ───


export function ThemeBasicDemo() {
  return (
    <ThemeProvider theme={{ colors: { accent: '#2FA084' } }}>
      <div className="flex gap-3">
        <Button>Accent Button</Button>
        <Badge>Themed Badge</Badge>
      </div>
    </ThemeProvider>
  );
}

export function ThemeFullDemo() {
  const theme = createTheme({
    colors: {
      accent: '#6366f1',
      danger: '#ef4444',
      success: '#22c55e',
      warning: '#f59e0b',
    },
    radius: { base: '8px', lg: '14px' },
  });
  return (
    <ThemeProvider theme={theme}>
      <div className="flex gap-3">
        <Button>Primary</Button>
        <Button variant="destructive">Danger</Button>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="success">Success</Badge>
      </div>
    </ThemeProvider>
  );
}

export function ThemeOklchDemo() {
  return (
    <ThemeProvider theme={{ colors: { accent: '#2FA084' } }}>
      <Button>OKLCH Themed</Button>
    </ThemeProvider>
  );
}

// ─── Map for App.tsx ───

export function LabelBasicDemo() {
  return (
      <div className="space-y-2">
        <Label htmlFor="email">Email address</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
  );
}

export function LabelRequiredDemo() {
  return (
      <div className="space-y-2">
        <Label htmlFor="name" required>Full name</Label>
        <Input id="name" placeholder="Ada Lovelace" />
      </div>
  );
}

export function SpinnerSizesDemo() {
  return (
      <div className="flex items-center gap-6">
        <Spinner size="sm" />
        <Spinner size="md" />
        <Spinner size="lg" />
      </div>
  );
}

export function SpinnerWithLabelDemo() {
  return (
      <Spinner label="Loading projects…" />
  );
}

export function KbdBasicDemo() {
  return (
      <div className="flex items-center gap-2 text-sm text-onyx-text-secondary">
        Press <Kbd>⌘</Kbd> <Kbd>K</Kbd> to open the command menu.
      </div>
  );
}

export function KbdSizesDemo() {
  return (
      <div className="flex items-center gap-3">
        <Kbd size="sm">Esc</Kbd>
        <Kbd size="md">Enter</Kbd>
        <Kbd size="lg">Space</Kbd>
      </div>
  );
}

export function ToggleBasicDemo() {
  return (
      <div className="flex gap-2">
        <Toggle>Bold</Toggle>
        <Toggle defaultPressed>Italic</Toggle>
      </div>
  );
}

export function ToggleControlledDemo() {
  const [pressed, setPressed] = useState(false);
  return (
      <div className="flex items-center gap-3">
        <Toggle pressed={pressed} onPressedChange={setPressed}>
          Notifications
        </Toggle>
        <span className="text-sm text-onyx-text-muted">
          {pressed ? 'On' : 'Off'}
        </span>
      </div>
  );
}

export function ToggleGroupSingleDemo() {
  return (
      <ToggleGroup type="single" defaultValue="center">
        <ToggleGroupItem value="left" ariaLabel="Align left">Left</ToggleGroupItem>
        <ToggleGroupItem value="center" ariaLabel="Align center">Center</ToggleGroupItem>
        <ToggleGroupItem value="right" ariaLabel="Align right">Right</ToggleGroupItem>
      </ToggleGroup>
  );
}

export function ToggleGroupMultipleDemo() {
  return (
      <ToggleGroup type="multiple" defaultValue={['bold']}>
        <ToggleGroupItem value="bold" ariaLabel="Bold">B</ToggleGroupItem>
        <ToggleGroupItem value="italic" ariaLabel="Italic">I</ToggleGroupItem>
        <ToggleGroupItem value="underline" ariaLabel="Underline">U</ToggleGroupItem>
      </ToggleGroup>
  );
}

export function AspectRatioBasicDemo() {
  return (
      <div className="w-full max-w-sm">
        <AspectRatio ratio={16 / 9}>
          <div className="h-full w-full rounded-onyx-lg border border-onyx-border bg-onyx-surface flex items-center justify-center text-sm text-onyx-text-muted">
            16 / 9
          </div>
        </AspectRatio>
      </div>
  );
}

export function AspectRatioSquareDemo() {
  return (
      <div className="w-40">
        <AspectRatio ratio={1}>
          <div className="h-full w-full rounded-onyx-lg border border-onyx-border bg-onyx-surface flex items-center justify-center text-sm text-onyx-text-muted">
            1 / 1
          </div>
        </AspectRatio>
      </div>
  );
}

export function TypographyScaleDemo() {
  return (
      <div className="space-y-3">
        <Heading as="h1">Heading level one</Heading>
        <Heading as="h2">Heading level two</Heading>
        <Lead>A lead paragraph introduces the section with slightly larger text.</Lead>
        <Text>Body text uses the primary text colour at a comfortable reading size.</Text>
        <Muted>Muted text de-emphasises secondary information.</Muted>
        <Small>Small text is for captions and footnotes.</Small>
      </div>
  );
}

export function CopyButtonBasicDemo() {
  return (
      <CopyButton text="npm install onyxkit" />
  );
}

export function CopyButtonCustomLabelsDemo() {
  return (
      <CopyButton
        text="onyx_sk_live_51H..."
        defaultLabel="Copy key"
        copiedLabel="Key copied"
      />
  );
}

export function CircularProgressValuesDemo() {
  return (
      <div className="flex items-center gap-6">
        <CircularProgress value={25} />
        <CircularProgress value={60} />
        <CircularProgress value={100} />
      </div>
  );
}

export function CircularProgressSizesDemo() {
  return (
      <div className="flex items-center gap-6">
        <CircularProgress value={70} size={32} strokeWidth={2} showValue={false} />
        <CircularProgress value={70} size={56} strokeWidth={4} />
        <CircularProgress value={70} size={80} strokeWidth={6} />
      </div>
  );
}

export function AvatarGroupBasicDemo() {
  return (
      <AvatarGroup limit={3}>
        <Avatar name="AL" />
        <Avatar name="GH" />
        <Avatar name="MK" />
        <Avatar name="RS" />
        <Avatar name="TW" />
      </AvatarGroup>
  );
}

export function AvatarGroupLimitDemo() {
  return (
      <div className="flex flex-col gap-4">
        <AvatarGroup limit={2}>
          <Avatar name="AL" />
          <Avatar name="GH" />
          <Avatar name="MK" />
          <Avatar name="RS" />
        </AvatarGroup>
        <AvatarGroup limit={4}>
          <Avatar name="AL" />
          <Avatar name="GH" />
          <Avatar name="MK" />
          <Avatar name="RS" />
        </AvatarGroup>
      </div>
  );
}

export function EmptyStateBasicDemo() {
  return (
      <EmptyState
        heading="No projects yet"
        description="Create your first project to get started."
        action={<Button size="sm">New project</Button>}
      />
  );
}

export function EmptyStateVariantsDemo() {
  return (
      <div className="grid w-full gap-4 sm:grid-cols-3">
        <EmptyState variant="dashed" size="sm" heading="Dashed" />
        <EmptyState variant="solid" size="sm" heading="Solid" />
        <EmptyState variant="plain" size="sm" heading="Plain" />
      </div>
  );
}

export function EmptyStateSizesDemo() {
  return (
      <div className="w-full space-y-4">
        <EmptyState size="sm" heading="Small" description="For a table or a narrow panel." />
        <EmptyState size="lg" heading="Large" description="For a full page with nothing on it yet." />
      </div>
  );
}

export function EmptyStateTwoActionsDemo() {
  return (
      <div className="w-full">
        <EmptyState
          heading="No documents"
          description="Start from scratch, or bring in what you already have."
          action={<Button size="sm">New document</Button>}
          secondaryAction={<Button size="sm" variant="outline">Import</Button>}
        />
      </div>
  );
}

export function BannerVariantsDemo() {
  return (
      <div className="w-full space-y-2">
        <Banner>A neutral announcement.</Banner>
        <Banner variant="info">A new version is available.</Banner>
        <Banner variant="success">Your changes have been saved.</Banner>
        <Banner variant="warning">Your trial ends in 3 days.</Banner>
        <Banner variant="error">We could not reach the server.</Banner>
      </div>
  );
}

export function BannerDismissibleDemo() {
  const [open, setOpen] = useState(true);
  return (
      <div className="w-full">
        {open ? (
          <Banner variant="info" dismissible onDismiss={() => setOpen(false)}>
            Scheduled maintenance on Sunday at 02:00 UTC.
          </Banner>
        ) : (
          <Button size="sm" variant="outline" onClick={() => setOpen(true)}>
            Show banner again
          </Button>
        )}
      </div>
  );
}

export function DescriptionListBasicDemo() {
  return (
      <DescriptionList
        items={[
          { term: 'Plan', detail: 'Pro (annual)' },
          { term: 'Seats', detail: '12 of 20 used' },
          { term: 'Renews', detail: '14 March 2027' },
          { term: 'Owner', detail: 'ada@example.com' },
        ]}
      />
  );
}

export function RadioGroupBasicDemo() {
  return (
      <RadioGroup name="plan" defaultValue="pro">
        <RadioItem value="free" label="Free" />
        <RadioItem value="pro" label="Pro" />
        <RadioItem value="team" label="Team" />
      </RadioGroup>
  );
}

export function RadioGroupHorizontalDemo() {
  return (
      <RadioGroup name="size" defaultValue="md" orientation="horizontal">
        <RadioItem value="sm" label="Small" />
        <RadioItem value="md" label="Medium" />
        <RadioItem value="lg" label="Large" />
      </RadioGroup>
  );
}

export function RadioGroupControlledDemo() {
  const [plan, setPlan] = useState('pro');
  return (
      <div className="space-y-3">
        <RadioGroup name="plan-controlled" value={plan} onValueChange={setPlan}>
          <RadioItem value="free" label="Free" />
          <RadioItem value="pro" label="Pro" />
        </RadioGroup>
        <p className="text-sm text-onyx-text-muted">Selected: {plan}</p>
      </div>
  );
}

export function SliderBasicDemo() {
  const [value, setValue] = useState(40);
  return (
      <div className="w-full max-w-sm space-y-3">
        <Slider value={value} onValueChange={setValue} />
        <p className="text-sm text-onyx-text-muted">Value: {value}</p>
      </div>
  );
}

export function SliderRangeDemo() {
  const [temp, setTemp] = useState(20);
  return (
      <div className="w-full max-w-sm space-y-3">
        <Slider value={temp} onValueChange={setTemp} min={16} max={30} step={0.5} />
        <p className="text-sm text-onyx-text-muted">{temp}°C</p>
      </div>
  );
}

export function SelectBasicDemo() {
  return (
      <div className="w-full max-w-sm">
        <Select
          label="Country"
          options={[
            { value: 'uk', label: 'United Kingdom' },
            { value: 'de', label: 'Germany' },
            { value: 'jp', label: 'Japan' },
          ]}
        />
      </div>
  );
}

export function SelectErrorDemo() {
  return (
      <div className="w-full max-w-sm">
        <Select
          label="Region"
          error="Please choose a region"
          options={[
            { value: 'eu', label: 'Europe' },
            { value: 'na', label: 'North America' },
          ]}
        />
      </div>
  );
}

export function SelectGroupsDemo() {
  return (
      <div className="w-full max-w-sm">
        <Select
          label="Timezone"
          defaultValue="lon"
          options={[
            { value: 'lon', label: 'London', group: 'Europe' },
            { value: 'ber', label: 'Berlin', group: 'Europe' },
            { value: 'tyo', label: 'Tokyo', group: 'Asia' },
            { value: 'sin', label: 'Singapore', group: 'Asia' },
          ]}
        />
      </div>
  );
}

export function SelectDisabledOptionsDemo() {
  return (
      <div className="w-full max-w-sm">
        <Select
          label="Plan"
          options={[
            { value: 'free', label: 'Free' },
            { value: 'pro', label: 'Pro' },
            { value: 'ent', label: 'Enterprise (contact sales)', disabled: true },
          ]}
        />
      </div>
  );
}

export function SelectNativeDemo() {
  return (
      <div className="w-full max-w-sm">
        <Select
          native
          label="Country"
          options={[
            { value: 'uk', label: 'United Kingdom' },
            { value: 'de', label: 'Germany' },
          ]}
        />
      </div>
  );
}

export function StepperBasicDemo() {
  return (
      <div className="w-full">
        <Stepper
          currentStep={1}
          steps={[
            { title: 'Account', description: 'Create your login' },
            { title: 'Profile', description: 'Tell us about you' },
            { title: 'Billing', description: 'Add a payment method' },
          ]}
        />
      </div>
  );
}

export function StepperVerticalDemo() {
  return (
      <div className="w-full max-w-xs">
        <Stepper
          orientation="vertical"
          currentStep={2}
          steps={[
            { title: 'Order placed' },
            { title: 'Packed' },
            { title: 'Shipped' },
            { title: 'Delivered' },
          ]}
        />
      </div>
  );
}

export function RatingBasicDemo() {
  const [rating, setRating] = useState(3);
  return (
      <div className="flex items-center gap-3">
        <Rating value={rating} onValueChange={setRating} />
        <span className="text-sm text-onyx-text-muted">{rating} / 5</span>
      </div>
  );
}

export function RatingReadonlyDemo() {
  return (
      <div className="flex flex-col gap-3">
        <Rating value={4} readonly size="sm" />
        <Rating value={3.5} readonly size="md" />
        <Rating value={5} readonly size="lg" />
      </div>
  );
}

export function NumberInputBasicDemo() {
  const [qty, setQty] = useState(1);
  return (
      <div className="flex items-center gap-3">
        <NumberInput value={qty} onValueChange={setQty} min={1} max={10} />
        <span className="text-sm text-onyx-text-muted">Quantity: {qty}</span>
      </div>
  );
}

export function NumberInputStepDemo() {
  const [price, setPrice] = useState(9.5);
  return (
      <NumberInput value={price} onValueChange={setPrice} min={0} max={100} step={0.5} />
  );
}

export function SearchInputBasicDemo() {
  const [query, setQuery] = useState('');
  return (
      <div className="w-full max-w-sm">
        <SearchInput
          placeholder="Search components…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onClear={() => setQuery('')}
        />
      </div>
  );
}

export function SearchInputLoadingDemo() {
  return (
      <div className="w-full max-w-sm">
        <SearchInput placeholder="Searching…" value="onyx" loading readOnly />
      </div>
  );
}

export function SearchInputSuggestionsDemo() {
  return (
    <div className="w-full max-w-sm">
      <SearchInput
        placeholder="Try 'crsl' or 'dtp'…"
        suggestions={[
          'Carousel', 'Card', 'Calendar', 'Checkbox',
          'Combobox', 'Command', 'DatePicker', 'DataTable',
        ]}
        emptyMessage="No components match"
      />
    </div>
  );
}

export function SearchInputMatchModesDemo() {
  return (
    <div className="w-full max-w-sm">
      <SearchInput
        placeholder="Prefix matching…"
        matchMode="startsWith"
        openOnFocus
        suggestions={[
          { value: 'Card', description: 'A surface container' },
          { value: 'Carousel', description: 'Slideshow with controls' },
          { value: 'Calendar', description: 'Date grid' },
          { value: 'Combobox', description: 'Filterable select' },
        ]}
      />
    </div>
  );
}

export function PasswordInputBasicDemo() {
  return (
      <div className="w-full max-w-sm">
        <PasswordInput placeholder="Enter your password" />
      </div>
  );
}

export function TagsInputBasicDemo() {
  const [tags, setTags] = useState(['react', 'tailwind']);
  return (
      <div className="w-full max-w-sm space-y-2">
        <TagsInput tags={tags} onTagsChange={setTags} placeholder="Add a technology…" />
        <p className="text-xs text-onyx-text-muted">{tags.length} tag(s)</p>
      </div>
  );
}

export function TagsInputMaxTagsDemo() {
  const [tags, setTags] = useState(['one', 'two']);
  return (
      <div className="w-full max-w-sm">
        <TagsInput tags={tags} onTagsChange={setTags} maxTags={3} />
      </div>
  );
}

export function MultiSelectBasicDemo() {
  const [value, setValue] = useState(['react']);
  return (
      <div className="w-full max-w-sm">
        <MultiSelect
          value={value}
          onValueChange={setValue}
          placeholder="Choose frameworks…"
          options={[
            { value: 'react', label: 'React' },
            { value: 'vue', label: 'Vue' },
            { value: 'svelte', label: 'Svelte' },
            { value: 'angular', label: 'Angular', disabled: true },
          ]}
        />
      </div>
  );
}

export function ColorPickerBasicDemo() {
  const [color, setColor] = useState('#7B6BF7');
  return (
      <div className="w-full max-w-xs">
        <ColorPicker value={color} onValueChange={setColor} />
      </div>
  );
}

export function AccordionPlusMinusDemo() {
  return (
      <Accordion icon="plus" collapsible className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger>Shipping</AccordionTrigger>
          <AccordionContent>Free over £50, next-day across the UK.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Returns</AccordionTrigger>
          <AccordionContent>30 days, no questions asked.</AccordionContent>
        </AccordionItem>
      </Accordion>
  );
}

export function AccordionSeparatedDemo() {
  return (
      <Accordion variant="separated" icon="plus" collapsible defaultValue="a" className="w-full">
        <AccordionItem value="a">
          <AccordionTrigger>Billing</AccordionTrigger>
          <AccordionContent>Cards, invoices and receipts.</AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>Members</AccordionTrigger>
          <AccordionContent>Invite your team and set roles.</AccordionContent>
        </AccordionItem>
      </Accordion>
  );
}

export function CollapsiblePlusMinusDemo() {
  return (
      <div className="w-full max-w-md">
        <Collapsible variant="card" icon="plus">
          <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
          <CollapsibleContent>Retry policy, timeouts and logging.</CollapsibleContent>
        </Collapsible>
      </div>
  );
}

export function CollapsibleBasicDemo() {
  return (
      <div className="w-full max-w-md">
        <Collapsible defaultOpen>
          <CollapsibleTrigger>What is onyxkit?</CollapsibleTrigger>
          <CollapsibleContent>
            <p className="text-sm text-onyx-text-muted">
              A lightweight React component library built on Tailwind CSS, with no
              CSS-in-JS and no runtime style generation.
            </p>
          </CollapsibleContent>
        </Collapsible>
      </div>
  );
}

export function CollapsibleControlledDemo() {
  const [open, setOpen] = useState(false);
  return (
      <div className="w-full max-w-md space-y-2">
        <Collapsible open={open} onOpenChange={setOpen}>
          <CollapsibleTrigger>Advanced options</CollapsibleTrigger>
          <CollapsibleContent>
            <p className="text-sm text-onyx-text-muted">Only shown while open.</p>
          </CollapsibleContent>
        </Collapsible>
        <p className="text-xs text-onyx-text-muted">open: {String(open)}</p>
      </div>
  );
}

export function ScrollAreaBasicDemo() {
  return (
      <div className="w-full max-w-sm">
        <ScrollArea className="h-40 rounded-onyx-lg border border-onyx-border p-3">
          <div className="space-y-2">
            {Array.from({ length: 20 }, (_, i) => (
              <p key={i} className="text-sm text-onyx-text-secondary">
                Item number {i + 1}
              </p>
            ))}
          </div>
        </ScrollArea>
      </div>
  );
}

export function ComboboxBasicDemo() {
  const [value, setValue] = useState('');
  return (
      <div className="w-full max-w-sm">
        <Combobox
          value={value}
          onValueChange={setValue}
          placeholder="Pick a framework…"
          options={[
            { value: 'react', label: 'React' },
            { value: 'vue', label: 'Vue' },
            { value: 'svelte', label: 'Svelte' },
            { value: 'solid', label: 'Solid' },
          ]}
        />
      </div>
  );
}

export function CalendarBasicDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
      <div className="space-y-2">
        <Calendar value={date} onValueChange={setDate} />
        <p className="text-sm text-onyx-text-muted">
          {date ? date.toDateString() : 'No date selected'}
        </p>
      </div>
  );
}

export function CalendarRangeDemo() {
  const [range, setRange] = useState<DateRange>({});
  return (
      <div className="space-y-2">
        <Calendar mode="range" range={range} onRangeChange={setRange} />
        <p className="text-sm text-onyx-text-muted">
          {range.from ? range.from.toDateString() : '—'}
          {range.to ? ` → ${range.to.toDateString()}` : ''}
        </p>
      </div>
  );
}

export function CalendarTwoMonthsDemo() {
  const [range, setRange] = useState<DateRange>({});
  return (
      <Calendar mode="range" numberOfMonths={2} range={range} onRangeChange={setRange} />
  );
}

export function CalendarValidationDemo() {
  const today = new Date();
  const [range, setRange] = useState<DateRange>({});
  return (
      <div className="space-y-2">
        <Calendar
          mode="range"
          range={range}
          onRangeChange={setRange}
          minDate={today}
          maxDate={new Date(today.getFullYear(), today.getMonth() + 2, 0)}
          minRangeDays={2}
          maxRangeDays={7}
        />
        <p className="text-sm text-onyx-text-muted">
          Between 2 and 7 nights, starting today or later.
        </p>
      </div>
  );
}

export function CalendarWithTimeDemo() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  return (
      <div className="space-y-2">
        <Calendar withTime timeStep={15} value={date} onValueChange={setDate} />
        <p className="text-sm text-onyx-text-muted">
          {date ? date.toLocaleString() : 'No date selected'}
        </p>
      </div>
  );
}

export function CalendarMultipleDemo() {
  const [dates, setDates] = useState<Date[]>([]);
  return (
      <div className="space-y-2">
        <Calendar mode="multiple" dates={dates} onDatesChange={setDates} />
        <p className="text-sm text-onyx-text-muted">{dates.length} selected</p>
      </div>
  );
}

export function CalendarWeekNumbersDemo() {
  return <Calendar showWeekNumbers weekStartsOn={1} locale="en-GB" />;
}

export function CalendarDisabledDatesDemo() {
  const [date, setDate] = useState<Date | undefined>();
  return (
      <Calendar
        value={date}
        onValueChange={setDate}
        disabledDates={(d) => d.getDay() === 0 || d.getDay() === 6}
      />
  );
}

export function DatePickerBasicDemo() {
  const [date, setDate] = useState<Date | undefined>();
  return (
      <div className="w-full max-w-xs">
        <DatePicker value={date} onValueChange={setDate} placeholder="Pick a date…" />
      </div>
  );
}

export function CarouselBasicDemo() {
  return (
      <div className="w-full max-w-md">
        <Carousel>
          {['One', 'Two', 'Three'].map((label) => (
            <div
              key={label}
              className="flex h-40 items-center justify-center rounded-onyx-lg border border-onyx-border bg-onyx-surface text-onyx-text-secondary"
            >
              Slide {label}
            </div>
          ))}
        </Carousel>
      </div>
  );
}

export function CarouselControlsBelowDemo() {
  return (
      <div className="w-full max-w-md">
        <Carousel controlsPlacement="below">
          {['One', 'Two', 'Three'].map((label) => (
            <div
              key={label}
              className="flex h-40 items-center justify-center rounded-onyx-lg border border-onyx-border bg-onyx-surface text-onyx-text-secondary"
            >
              Slide {label}
            </div>
          ))}
        </Carousel>
      </div>
  );
}

export function CarouselFadeDemo() {
  return (
      <div className="w-full max-w-md">
        <Carousel transition="fade">
          {['One', 'Two', 'Three'].map((label) => (
            <div
              key={label}
              className="flex h-40 items-center justify-center rounded-onyx-lg border border-onyx-border bg-onyx-surface text-onyx-text-secondary"
            >
              Slide {label}
            </div>
          ))}
        </Carousel>
      </div>
  );
}

export function ResizableBasicDemo() {
  return (
      <div className="w-full h-40 rounded-onyx-lg border border-onyx-border overflow-hidden">
        <ResizablePanelGroup orientation="horizontal">
          <ResizablePanel defaultSize={35}>
            <div className="h-full p-4 text-sm text-onyx-text-secondary">Sidebar</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={65}>
            <div className="h-full p-4 text-sm text-onyx-text-secondary">Content</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
  );
}

export function ResizableVerticalDemo() {
  return (
      <div className="w-full h-56 rounded-onyx-lg border border-onyx-border overflow-hidden">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize={60}>
            <div className="h-full p-4 text-sm text-onyx-text-secondary">Editor</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={40}>
            <div className="h-full p-4 text-sm text-onyx-text-secondary">Terminal</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
  );
}

export function ResizableConstraintsDemo() {
  return (
      <div className="w-full h-40 rounded-onyx-lg border border-onyx-border overflow-hidden">
        <ResizablePanelGroup>
          <ResizablePanel defaultSize={25} minSize={15}>
            <div className="h-full p-4 text-sm text-onyx-text-secondary">Files</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={50} minSize={20} maxSize={50}>
            <div className="h-full p-4 text-sm text-onyx-text-secondary">Editor</div>
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel defaultSize={25} minSize={15}>
            <div className="h-full p-4 text-sm text-onyx-text-secondary">Preview</div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
  );
}

export function ResizableOnLayoutDemo() {
  const [sizes, setSizes] = useState<number[]>([40, 60]);
  return (
      <div className="w-full space-y-2">
        <div className="h-40 rounded-onyx-lg border border-onyx-border overflow-hidden">
          <ResizablePanelGroup onLayout={setSizes}>
            <ResizablePanel defaultSize={40}>
              <div className="h-full p-4 text-sm text-onyx-text-secondary">Left</div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={60}>
              <div className="h-full p-4 text-sm text-onyx-text-secondary">Right</div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <p className="font-mono text-[12px] tabular-nums text-onyx-text-muted">
          [{sizes.map((n) => n.toFixed(1)).join(', ')}]
        </p>
      </div>
  );
}

export function BottomNavigationBasicDemo() {
  const [tab, setTab] = useState('home');
  return (
      <div className="relative w-full max-w-sm h-24 rounded-onyx-lg border border-onyx-border overflow-hidden">
        <BottomNavigation
          className="absolute"
          value={tab}
          onValueChange={setTab}
          items={[
            { value: 'home', label: 'Home', icon: (
              <svg viewBox="0 0 15 15" fill="none" className="h-5 w-5"><path d="M7.5 1.5l6 5v7h-4v-4h-4v4h-4v-7l6-5z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round"/></svg>
            ) },
            { value: 'search', label: 'Search', icon: (
              <svg viewBox="0 0 15 15" fill="none" className="h-5 w-5"><circle cx="6.5" cy="6.5" r="4.5" stroke="currentColor" strokeWidth="1.1"/><path d="M10 10l3 3" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/></svg>
            ) },
            { value: 'profile', label: 'Profile', icon: (
              <svg viewBox="0 0 15 15" fill="none" className="h-5 w-5"><circle cx="7.5" cy="5" r="2.5" stroke="currentColor" strokeWidth="1.1"/><path d="M2.5 13c0-2.8 2.2-4.5 5-4.5s5 1.7 5 4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round"/></svg>
            ) },
          ]}
        />
      </div>
  );
}

export function PopoverBasicDemo() {
  return (
      <Popover>
        <PopoverTrigger>
          <Button variant="outline">Open popover</Button>
        </PopoverTrigger>
        <PopoverContent className="w-64 p-4">
          <p className="text-sm font-medium text-onyx-text-primary">Dimensions</p>
          <p className="mt-1 text-sm text-onyx-text-muted">
            Set the width and height for the layer.
          </p>
        </PopoverContent>
      </Popover>
  );
}

export function PopoverSidesDemo() {
  return (
      <div className="flex flex-wrap gap-3">
        {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
          <Popover key={side}>
            <PopoverTrigger>
              <Button size="sm" variant="outline">{side}</Button>
            </PopoverTrigger>
            <PopoverContent side={side} className="px-3 py-2">
              <p className="text-sm text-onyx-text-secondary">Side: {side}</p>
            </PopoverContent>
          </Popover>
        ))}
      </div>
  );
}

export function HoverCardBasicDemo() {
  return (
      <HoverCard>
        <HoverCardTrigger>
          <span className="text-onyx-accent underline underline-offset-4 cursor-default">
            @onyxkit
          </span>
        </HoverCardTrigger>
        <HoverCardContent className="w-64">
          <div className="flex gap-3">
            <Avatar name="Onyx Kit" size="md" />
            <div>
              <p className="text-sm font-medium text-onyx-text-primary">onyxkit</p>
              <p className="text-xs text-onyx-text-muted">
                A lightweight React component library.
              </p>
            </div>
          </div>
        </HoverCardContent>
      </HoverCard>
  );
}

export function DropdownMenuBasicDemo() {
  return (
      <DropdownMenu>
        <DropdownMenuTrigger>Options</DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>My account</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem shortcut="⌘P">Profile</DropdownMenuItem>
          <DropdownMenuItem shortcut="⌘S">Settings</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem disabled>Sign out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
  );
}

export function ContextMenuBasicDemo() {
  return (
      <ContextMenu>
        <ContextMenuTrigger>
          <div className="flex h-28 w-full max-w-sm items-center justify-center rounded-onyx-lg border border-dashed border-onyx-border text-sm text-onyx-text-muted">
            Right-click here
          </div>
        </ContextMenuTrigger>
        <ContextMenuContent>
          <ContextMenuLabel>Actions</ContextMenuLabel>
          <ContextMenuSeparator />
          <ContextMenuItem>Cut</ContextMenuItem>
          <ContextMenuItem>Copy</ContextMenuItem>
          <ContextMenuItem>Paste</ContextMenuItem>
        </ContextMenuContent>
      </ContextMenu>
  );
}

export function MenubarBasicDemo() {
  return (
      <Menubar>
        <MenubarMenu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenubarContent>
            <MenubarItem>New file</MenubarItem>
            <MenubarItem>Open…</MenubarItem>
            <MenubarSeparator />
            <MenubarItem>Save</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
        <MenubarMenu>
          <MenubarTrigger>Edit</MenubarTrigger>
          <MenubarContent>
            <MenubarLabel>History</MenubarLabel>
            <MenubarItem>Undo</MenubarItem>
            <MenubarItem>Redo</MenubarItem>
          </MenubarContent>
        </MenubarMenu>
      </Menubar>
  );
}

export function SheetSidesDemo() {
  const [side, setSide] = useState<'left' | 'right' | 'top' | 'bottom' | null>(null);
  return (
      <div className="flex flex-wrap gap-2">
        {(['left', 'right', 'top', 'bottom'] as const).map((s) => (
          <Button key={s} size="sm" variant="outline" onClick={() => setSide(s)}>
            {s}
          </Button>
        ))}
        <Sheet open={side !== null} onClose={() => setSide(null)}>
          <SheetContent side={side ?? 'right'}>
            <SheetHeader>
              <SheetTitle>Edit profile</SheetTitle>
              <SheetDescription>
                Make changes to your profile here.
              </SheetDescription>
            </SheetHeader>
            <SheetClose>Close</SheetClose>
          </SheetContent>
        </Sheet>
      </div>
  );
}

/**
 * Bundled rather than hotlinked. The first version of this gallery pulled from
 * an image host and one of the URLs 404'd, which is exactly the failure a docs
 * page should not have. These are generated at known ratios, so the mixed-size
 * example demonstrates what it claims.
 */
const GALLERY = [
  { src: './gallery/01.jpg', label: '3:2 · 1200×800' },
  { src: './gallery/02.jpg', label: '3:4 · 900×1200' },
  { src: './gallery/03.jpg', label: '16:9 · 1600×900' },
  { src: './gallery/04.jpg', label: '1:1 · 800×800' },
  { src: './gallery/05.jpg', label: '32:9 · 1600×450' },
  { src: './gallery/06.jpg', label: '2:3 · 600×900' },
];

export function LightboxGalleryDemo() {
  const images = GALLERY.map((g) => g.src);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
      <div className="w-full">
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => { setIndex(i); setOpen(true); }}
              aria-label={`Open image ${i + 1}`}
              className="aspect-square overflow-hidden rounded-onyx border border-onyx-border transition-transform hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-[1.5px] focus-visible:ring-onyx-accent/70"
            >
              <img src={src} alt="" loading="lazy" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <Lightbox
          images={images}
          open={open}
          currentIndex={index}
          onIndexChange={setIndex}
          onClose={() => setOpen(false)}
        />
      </div>
  );
}

export function LightboxMixedSizesDemo() {
  // Deliberately extreme ratios: portrait, landscape, square and panorama.
  const images = [GALLERY[5], GALLERY[2], GALLERY[3], GALLERY[4]];
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
      <div className="w-full space-y-2">
        <div className="flex flex-wrap items-end gap-2">
          {images.map((img, i) => (
            <button
              key={img.src}
              onClick={() => { setIndex(i); setOpen(true); }}
              className="group space-y-1 focus-visible:outline-none"
            >
              <span className="block overflow-hidden rounded-onyx border border-onyx-border transition-transform group-hover:scale-[1.03] group-focus-visible:ring-[1.5px] group-focus-visible:ring-onyx-accent/70">
                <img
                  src={img.src}
                  alt=""
                  loading="lazy"
                  className="block h-20 w-auto max-w-[160px] object-cover"
                />
              </span>
              <span className="block text-[11px] text-onyx-text-muted">{img.label}</span>
            </button>
          ))}
        </div>
        <p className="text-[12px] text-onyx-text-muted">
          Each is contained rather than cropped, so the ratio survives and the panorama
          never overflows the viewport.
        </p>
        <Lightbox
          images={images.map((i) => i.src)}
          open={open}
          currentIndex={index}
          onIndexChange={setIndex}
          onClose={() => setOpen(false)}
        />
      </div>
  );
}

export function DrawerBasicDemo() {
  const [open, setOpen] = useState(false);
  return (
      <div>
        <Button variant="outline" onClick={() => setOpen(true)}>Open drawer</Button>
        <Drawer open={open} onClose={() => setOpen(false)}>
          <DrawerHeader>
            <DrawerTitle>Notifications</DrawerTitle>
            <DrawerClose onClick={() => setOpen(false)}>×</DrawerClose>
          </DrawerHeader>
          <DrawerContent>
            <p className="text-sm text-onyx-text-muted">You have no new notifications.</p>
          </DrawerContent>
          <DrawerFooter>
            <Button size="sm" onClick={() => setOpen(false)}>Done</Button>
          </DrawerFooter>
        </Drawer>
      </div>
  );
}

export function DrawerSidesDemo() {
  const sides = ['top', 'right', 'bottom', 'left'] as const;
  const [side, setSide] = useState<(typeof sides)[number] | null>(null);
  return (
      <div className="flex flex-wrap gap-2">
        {sides.map((s) => (
          <Button key={s} variant="outline" size="sm" onClick={() => setSide(s)}>
            Open from {s}
          </Button>
        ))}
        <Drawer open={side !== null} side={side ?? 'right'} onClose={() => setSide(null)}>
          <DrawerHeader>
            <DrawerTitle>Opens from the {side}</DrawerTitle>
            <DrawerClose onClick={() => setSide(null)}>×</DrawerClose>
          </DrawerHeader>
          <DrawerContent>
            <p className="text-sm text-onyx-text-muted">
              Right suits detail panels, left navigation, bottom mobile sheets, and top
              search or announcements.
            </p>
          </DrawerContent>
          <DrawerFooter>
            <Button size="sm" onClick={() => setSide(null)}>Done</Button>
          </DrawerFooter>
        </Drawer>
      </div>
  );
}

export function AlertDialogBasicDemo() {
  const [open, setOpen] = useState(false);
  return (
      <AlertDialog open={open} onOpenChange={setOpen}>
        <AlertDialogTrigger>Delete project</AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently deletes the project and everything in it.
              This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
  );
}

export function LightboxBasicDemo() {
  const images = [GALLERY[0].src, GALLERY[2].src];
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  return (
      <div>
        <div className="flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              onClick={() => { setIndex(i); setOpen(true); }}
              className="h-20 w-28 overflow-hidden rounded-onyx border border-onyx-border"
            >
              <img src={src} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
        <Lightbox
          open={open}
          onClose={() => setOpen(false)}
          images={images}
          currentIndex={index}
          onIndexChange={setIndex}
        />
      </div>
  );
}

export function ToastBasicDemo() {
  const { addToast } = useToast();
  return (
      <div className="flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() => addToast({ title: 'Saved', description: 'Your changes are live.' })}
        >
          Show toast
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() =>
            addToast({
              variant: 'error',
              title: 'Delete failed',
              description: 'The project could not be removed.',
            })
          }
        >
          Error toast
        </Button>
      </div>
  );
}

export function ToastWithActionDemo() {
  const { addToast } = useToast();
  return (
      <Button
        size="sm"
        variant="outline"
        onClick={() =>
          addToast({
            title: 'Message archived',
            action: <Button size="sm" variant="ghost">Undo</Button>,
            duration: 6000,
          })
        }
      >
        Archive with undo
      </Button>
  );
}

function SonnerDemoButtons() {
  const { addToast } = useSonner();
  return (
    <div className="flex flex-wrap gap-2">
      <Button size="sm" onClick={() => addToast({ type: 'success', title: 'Deployed to production' })}>
        Success
      </Button>
      <Button size="sm" variant="outline" onClick={() => addToast({ type: 'error', title: 'Build failed', description: 'See the logs for details.' })}>
        Error
      </Button>
      <Button size="sm" variant="ghost" onClick={() => addToast({ type: 'info', title: 'A new version is available' })}>
        Info
      </Button>
    </div>
  );
}

export function SonnerBasicDemo() {
  return (
      <SonnerProvider>
        <SonnerDemoButtons />
      </SonnerProvider>
  );
}

export function CommandBasicDemo() {
  const [open, setOpen] = useState(false);
  return (
      <div>
        <Button variant="outline" onClick={() => setOpen(true)}>
          Open command menu
        </Button>
        <Command open={open} onClose={() => setOpen(false)}>
          <CommandList>
            <CommandGroup heading="Navigation">
              <CommandItem shortcut="⌘H">Go home</CommandItem>
              <CommandItem shortcut="⌘P">Go to projects</CommandItem>
            </CommandGroup>
            <CommandGroup heading="Actions">
              <CommandItem shortcut="⌘N">New file</CommandItem>
              <CommandItem>Invite teammate</CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </div>
  );
}

export function TourBasicDemo() {
  const [open, setOpen] = useState(false);
  return (
      <div className="space-y-4">
        <div className="flex gap-3">
          <Button id="tour-save" size="sm">Save</Button>
          <Button id="tour-share" size="sm" variant="outline">Share</Button>
        </div>
        <Button size="sm" variant="ghost" onClick={() => setOpen(true)}>
          Start tour
        </Button>
        <Tour
          open={open}
          onClose={() => setOpen(false)}
          onComplete={() => setOpen(false)}
          steps={[
            {
              target: '#tour-save',
              title: 'Save your work',
              description: 'Changes are stored instantly and versioned automatically.',
            },
            {
              target: '#tour-share',
              title: 'Share with the team',
              description: 'Invite collaborators or generate a public link.',
            },
          ]}
        />
      </div>
  );
}

export function TableBasicDemo() {
  return (
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead align="right">Commits</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Ada Lovelace</TableCell>
            <TableCell>Engineer</TableCell>
            <TableCell align="right">1,204</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Grace Hopper</TableCell>
            <TableCell>Admiral</TableCell>
            <TableCell align="right">982</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Alan Turing</TableCell>
            <TableCell>Researcher</TableCell>
            <TableCell align="right">1,733</TableCell>
          </TableRow>
        </TableBody>
      </Table>
  );
}

export function TableDensityDemo() {
  return (
      <div className="w-full space-y-6">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Table key={size} size={size} striped gridlines>
            <TableHeader>
              <TableRow>
                <TableHead>size=&quot;{size}&quot;</TableHead>
                <TableHead>Status</TableHead>
                <TableHead align="right">Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>First row</TableCell>
                <TableCell><Badge variant="success">Active</Badge></TableCell>
                <TableCell align="right">128</TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Second row</TableCell>
                <TableCell><Badge variant="warning">Pending</Badge></TableCell>
                <TableCell align="right">64</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        ))}
      </div>
  );
}

export function TableStickyDemo() {
  return (
      <Table stickyHeader maxHeight={220}>
        <TableHeader sticky>
          <TableRow>
            <TableHead>#</TableHead>
            <TableHead>Event</TableHead>
            <TableHead align="right">Duration</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.from({ length: 14 }, (_, i) => (
            <TableRow key={i}>
              <TableCell>{i + 1}</TableCell>
              <TableCell>Build step {i + 1}</TableCell>
              <TableCell align="right">{(i * 37) % 90}s</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
  );
}

export function TableFooterDemo() {
  return (
      <Table>
        <TableCaption>Quarterly revenue by region, in thousands.</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Region</TableHead>
            <TableHead align="right">Q1</TableHead>
            <TableHead align="right">Q2</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>Europe</TableCell>
            <TableCell align="right">412</TableCell>
            <TableCell align="right">508</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>Americas</TableCell>
            <TableCell align="right">386</TableCell>
            <TableCell align="right">441</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell>Total</TableCell>
            <TableCell align="right">798</TableCell>
            <TableCell align="right">949</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
  );
}

export function DataTableSortingDemo() {
  type Row = {
    id: string; name: string; owner: string;
    status: 'stable' | 'beta'; downloads: number; updated: string;
  };

  const rows: Row[] = [
    { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },
    { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },
    { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },
    { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },
    { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },
    { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },
  ];
  
  const columns: DataTableColumn<Row>[] = [
    { key: 'name', header: 'Package', sortable: true, cell: (r) => (
      <span className="font-medium text-onyx-text-primary">{r.name}</span>
    ) },
    { key: 'owner', header: 'Owner', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => (
      <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>
    ) },
    { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',
      cell: (r) => r.downloads.toLocaleString() },
    { key: 'updated', header: 'Updated', sortable: true, align: 'right' },
  ];
  return (
      <DataTable
        columns={columns}
        data={rows}
        rowKey={(r) => r.id}
        multiSort
        defaultSort={[{ key: 'status', direction: 'asc' }]}
      />
  );
}

export function DataTableSearchAndFiltersDemo() {
  type Row = {
    id: string; name: string; owner: string;
    status: 'stable' | 'beta'; downloads: number; updated: string;
  };

  const rows: Row[] = [
    { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },
    { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },
    { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },
    { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },
    { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },
    { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },
  ];
  
  const columns: DataTableColumn<Row>[] = [
    { key: 'name', header: 'Package', sortable: true, cell: (r) => (
      <span className="font-medium text-onyx-text-primary">{r.name}</span>
    ) },
    { key: 'owner', header: 'Owner', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => (
      <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>
    ) },
    { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',
      cell: (r) => r.downloads.toLocaleString() },
    { key: 'updated', header: 'Updated', sortable: true, align: 'right' },
  ];
  return (
      <DataTable
        columns={columns}
        data={rows}
        rowKey={(r) => r.id}
        searchable
        columnFilters
        searchPlaceholder="Search packages…"
      />
  );
}

export function DataTablePaginationDemo() {
  type Row = {
    id: string; name: string; owner: string;
    status: 'stable' | 'beta'; downloads: number; updated: string;
  };

  const rows: Row[] = [
    { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },
    { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },
    { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },
    { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },
    { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },
    { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },
  ];
  
  const columns: DataTableColumn<Row>[] = [
    { key: 'name', header: 'Package', sortable: true, cell: (r) => (
      <span className="font-medium text-onyx-text-primary">{r.name}</span>
    ) },
    { key: 'owner', header: 'Owner', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => (
      <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>
    ) },
    { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',
      cell: (r) => r.downloads.toLocaleString() },
    { key: 'updated', header: 'Updated', sortable: true, align: 'right' },
  ];
  return (
      <DataTable
        columns={columns}
        data={rows}
        rowKey={(r) => r.id}
        paginated
        pageSize={3}
        pageSizeOptions={[3, 5, 10]}
      />
  );
}

export function DataTableSelectionDemo() {
  type Row = {
    id: string; name: string; owner: string;
    status: 'stable' | 'beta'; downloads: number; updated: string;
  };

  const rows: Row[] = [
    { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },
    { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },
    { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },
    { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },
    { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },
    { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },
  ];
  
  const columns: DataTableColumn<Row>[] = [
    { key: 'name', header: 'Package', sortable: true, cell: (r) => (
      <span className="font-medium text-onyx-text-primary">{r.name}</span>
    ) },
    { key: 'owner', header: 'Owner', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => (
      <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>
    ) },
    { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',
      cell: (r) => r.downloads.toLocaleString() },
    { key: 'updated', header: 'Updated', sortable: true, align: 'right' },
  ];
  
  const [selected, setSelected] = useState<string[]>(['1']);
  return (
      <div className="w-full space-y-3">
        <DataTable
          columns={columns}
          data={rows}
          rowKey={(r) => r.id}
          selectionMode="multiple"
          selectedKeys={selected}
          onSelectionChange={setSelected}
        />
        <p className="text-sm text-onyx-text-muted">
          Selected: {selected.length ? selected.join(', ') : 'none'}
        </p>
      </div>
  );
}

export function DataTableExpandableDemo() {
  type Row = {
    id: string; name: string; owner: string;
    status: 'stable' | 'beta'; downloads: number; updated: string;
  };

  const rows: Row[] = [
    { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },
    { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },
    { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },
    { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },
    { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },
    { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },
  ];
  
  const columns: DataTableColumn<Row>[] = [
    { key: 'name', header: 'Package', sortable: true, cell: (r) => (
      <span className="font-medium text-onyx-text-primary">{r.name}</span>
    ) },
    { key: 'owner', header: 'Owner', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => (
      <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>
    ) },
    { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',
      cell: (r) => r.downloads.toLocaleString() },
    { key: 'updated', header: 'Updated', sortable: true, align: 'right' },
  ];
  return (
      <DataTable
        columns={columns}
        data={rows.slice(0, 4)}
        rowKey={(r) => r.id}
        expandedContent={(r) => (
          <div className="space-y-1 text-sm">
            <p className="font-medium text-onyx-text-primary">{r.name}</p>
            <p className="text-onyx-text-muted">
              Maintained by {r.owner} — {r.downloads.toLocaleString()} downloads, last updated {r.updated}.
            </p>
          </div>
        )}
      />
  );
}

export function DataTableColumnToolsDemo() {
  type Row = {
    id: string; name: string; owner: string;
    status: 'stable' | 'beta'; downloads: number; updated: string;
  };

  const rows: Row[] = [
    { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },
    { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },
    { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },
    { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },
    { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },
    { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },
  ];
  
  const columns: DataTableColumn<Row>[] = [
    { key: 'name', header: 'Package', sortable: true, cell: (r) => (
      <span className="font-medium text-onyx-text-primary">{r.name}</span>
    ) },
    { key: 'owner', header: 'Owner', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => (
      <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>
    ) },
    { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',
      cell: (r) => r.downloads.toLocaleString() },
    { key: 'updated', header: 'Updated', sortable: true, align: 'right' },
  ];
  return (
      <DataTable
        columns={columns}
        data={rows}
        rowKey={(r) => r.id}
        columnVisibility
        resizableColumns
        searchable
      />
  );
}

export function DataTableStatesDemo() {
  const [loading, setLoading] = useState(true);
  return (
      <div className="w-full space-y-3">
        <Button size="sm" variant="outline" onClick={() => setLoading((v) => !v)}>
          {loading ? 'Show empty state' : 'Show loading state'}
        </Button>
        <DataTable
          columns={[
            { key: 'name', header: 'Package' },
            { key: 'owner', header: 'Owner' },
            { key: 'status', header: 'Status' },
          ]}
          data={[]}
          loading={loading}
          loadingRows={4}
          emptyMessage="No packages match your filters."
        />
      </div>
  );
}

export function DataTableEverythingDemo() {
  type Row = {
    id: string; name: string; owner: string;
    status: 'stable' | 'beta'; downloads: number; updated: string;
  };

  const rows: Row[] = [
    { id: '1', name: 'onyxkit',     owner: 'Ada Lovelace',  status: 'beta',   downloads: 1240,  updated: '2026-08-24' },
    { id: '2', name: 'react',       owner: 'Meta',          status: 'stable', downloads: 98200, updated: '2026-07-11' },
    { id: '3', name: 'tailwindcss', owner: 'Tailwind Labs', status: 'stable', downloads: 44100, updated: '2026-08-02' },
    { id: '4', name: 'vite',        owner: 'Evan You',      status: 'stable', downloads: 61300, updated: '2026-06-29' },
    { id: '5', name: 'rollup',      owner: 'Rich Harris',   status: 'stable', downloads: 30500, updated: '2026-05-17' },
    { id: '6', name: 'vitest',      owner: 'Anthony Fu',    status: 'beta',   downloads: 21800, updated: '2026-08-19' },
  ];
  
  const columns: DataTableColumn<Row>[] = [
    { key: 'name', header: 'Package', sortable: true, cell: (r) => (
      <span className="font-medium text-onyx-text-primary">{r.name}</span>
    ) },
    { key: 'owner', header: 'Owner', sortable: true },
    { key: 'status', header: 'Status', sortable: true, cell: (r) => (
      <Badge variant={r.status === 'stable' ? 'success' : 'warning'}>{r.status}</Badge>
    ) },
    { key: 'downloads', header: 'Downloads', sortable: true, align: 'right',
      cell: (r) => r.downloads.toLocaleString() },
    { key: 'updated', header: 'Updated', sortable: true, align: 'right' },
  ];
  
  const [selected, setSelected] = useState<string[]>([]);
  return (
      <DataTable
        columns={columns.map((c) =>
          c.key === 'downloads'
            ? { ...c, footer: rows.reduce((n, r) => n + r.downloads, 0).toLocaleString() }
            : c.key === 'name'
            ? { ...c, footer: 'Total' }
            : c
        )}
        data={rows}
        rowKey={(r) => r.id}
        multiSort
        searchable
        paginated
        pageSize={4}
        selectionMode="multiple"
        selectedKeys={selected}
        onSelectionChange={setSelected}
        expandedContent={(r) => (
          <p className="text-sm text-onyx-text-muted">
            {r.name} is maintained by {r.owner}.
          </p>
        )}
        columnVisibility
        resizableColumns
        stickyHeader
        maxHeight={260}
        striped
        showFooter
      />
  );
}

export function TimelineBasicDemo() {
  return (
      <Timeline
        items={[
          { id: '1', title: 'Order placed', time: '09:14', variant: 'success' },
          { id: '2', title: 'Payment confirmed', description: 'Charged to •••• 4242', time: '09:15', variant: 'success' },
          { id: '3', title: 'Preparing shipment', description: 'Packing at the Leeds warehouse', time: '11:02', variant: 'active' },
          { id: '4', title: 'Out for delivery', time: 'Expected tomorrow' },
        ]}
      />
  );
}

export function TimelineIconsDemo() {
  const checkIcon = (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  
  const truckIcon = (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M2.5 7.5h11v9h-11zM13.5 11h4l3 3v2.5h-7z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="7" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="17.5" r="1.8" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
  
  const clockIcon = (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  
  const alertIcon = (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 8v5M12 16.5h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
  return (
      <Timeline
        items={[
          { id: '1', title: 'Order placed', time: '09:14', variant: 'success', icon: checkIcon },
          { id: '2', title: 'Payment confirmed', time: '09:15', variant: 'success', icon: checkIcon },
          { id: '3', title: 'Out for delivery', description: 'Driver assigned', time: '11:02', variant: 'active', icon: truckIcon },
          { id: '4', title: 'Delivery delayed', description: 'Weather disruption on the route', time: '14:30', variant: 'warning', icon: alertIcon },
          { id: '5', title: 'Estimated arrival', time: 'Tomorrow, 09:00', icon: clockIcon },
        ]}
      />
  );
}

export function TimelineHorizontalDemo() {
  const checkIcon = (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  return (
      <Timeline
        orientation="horizontal"
        items={[
          { id: '1', title: 'Cart', time: 'Done', variant: 'success', icon: checkIcon },
          { id: '2', title: 'Address', time: 'Done', variant: 'success', icon: checkIcon },
          { id: '3', title: 'Payment', time: 'In progress', variant: 'active' },
          { id: '4', title: 'Confirm', time: 'Pending' },
        ]}
      />
  );
}

export function TimelineResponsiveDemo() {
  return (
      <Timeline
        orientation="horizontal"
        items={[
          { id: '1', title: 'Draft', description: 'Created by Ada', variant: 'success' },
          { id: '2', title: 'In review', description: 'Two approvals needed', variant: 'active' },
          { id: '3', title: 'Published', description: 'Goes live automatically' },
        ]}
      />
  );
}

export function TimelineVariantsDemo() {
  const checkIcon = (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  
  const alertIcon = (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 8v5M12 16.5h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
  return (
      <div className="w-full space-y-8">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <Timeline
            key={size}
            size={size}
            items={[
              { id: `${size}-1`, title: `size="${size}" — default` },
              { id: `${size}-2`, title: 'active', variant: 'active' },
              { id: `${size}-3`, title: 'success', variant: 'success', icon: checkIcon },
              { id: `${size}-4`, title: 'warning', variant: 'warning', icon: alertIcon },
              { id: `${size}-5`, title: 'error', variant: 'error', icon: alertIcon },
            ]}
          />
        ))}
      </div>
  );
}

export function TreeViewBasicDemo() {
  const tree = [
    {
      id: 'src', label: 'src', children: [
        { id: 'components', label: 'components', children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'card', label: 'Card.tsx' },
          { id: 'table', label: 'Table.tsx' },
        ]},
        { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },
        { id: 'index', label: 'index.ts' },
      ],
    },
    { id: 'readme', label: 'README.md' },
    { id: 'lock', label: 'package-lock.json', disabled: true },
  ];
  
  const [selected, setSelected] = useState<string[]>(['button']);
  return (
      <div className="w-full max-w-xs">
        <TreeView
          nodes={tree}
          selectedIds={selected}
          onSelectionChange={setSelected}
          defaultExpandedIds={['src', 'components']}
        />
      </div>
  );
}

export function TreeViewCheckboxDemo() {
  const tree = [
    {
      id: 'src', label: 'src', children: [
        { id: 'components', label: 'components', children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'card', label: 'Card.tsx' },
          { id: 'table', label: 'Table.tsx' },
        ]},
        { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },
        { id: 'index', label: 'index.ts' },
      ],
    },
    { id: 'readme', label: 'README.md' },
    { id: 'lock', label: 'package-lock.json', disabled: true },
  ];
  
  const [selected, setSelected] = useState<string[]>([]);
  return (
      <div className="w-full max-w-xs space-y-3">
        <TreeView
          nodes={tree}
          selectionMode="checkbox"
          selectedIds={selected}
          onSelectionChange={setSelected}
          defaultExpandedIds={['src', 'components']}
        />
        <p className="text-xs text-onyx-text-muted">{selected.length} selected</p>
      </div>
  );
}

export function TreeViewFilterDemo() {
  const tree = [
    {
      id: 'src', label: 'src', children: [
        { id: 'components', label: 'components', children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'card', label: 'Card.tsx' },
          { id: 'table', label: 'Table.tsx' },
        ]},
        { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },
        { id: 'index', label: 'index.ts' },
      ],
    },
    { id: 'readme', label: 'README.md' },
    { id: 'lock', label: 'package-lock.json', disabled: true },
  ];
  
  const [query, setQuery] = useState('ca');
  return (
      <div className="w-full max-w-xs space-y-3">
        <Input inputSize="sm" value={query} placeholder="Filter files…"
          onChange={(e) => setQuery(e.target.value)} />
        <TreeView nodes={tree} filter={query} />
      </div>
  );
}

export function TreeViewIconsDemo() {
  return (
      <div className="w-full max-w-xs">
        <TreeView
          defaultExpandedIds={['inbox']}
          nodes={[
            {
              id: 'inbox', label: 'Inbox', trailing: <Badge variant="secondary">12</Badge>,
              icon: (
                <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
                  <path d="M3 13h4l2 3h6l2-3h4M3 13l2.5-7h13L21 13v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              ),
              children: [
                { id: 'starred', label: 'Starred', trailing: <Badge variant="warning">3</Badge> },
                { id: 'archive', label: 'Archive' },
              ],
            },
            { id: 'sent', label: 'Sent' },
            { id: 'trash', label: 'Trash', disabled: true },
          ]}
        />
      </div>
  );
}

export function TreeViewKeyboardDemo() {
  const tree = [
    {
      id: 'src', label: 'src', children: [
        { id: 'components', label: 'components', children: [
          { id: 'button', label: 'Button.tsx' },
          { id: 'card', label: 'Card.tsx' },
          { id: 'table', label: 'Table.tsx' },
        ]},
        { id: 'utils', label: 'utils', children: [{ id: 'cn', label: 'cn.ts' }] },
        { id: 'index', label: 'index.ts' },
      ],
    },
    { id: 'readme', label: 'README.md' },
    { id: 'lock', label: 'package-lock.json', disabled: true },
  ];
  return (
      <div className="grid w-full gap-6 sm:grid-cols-2">
        {(['sm', 'lg'] as const).map((size) => (
          <div key={size} className="space-y-2">
            <p className="text-xs text-onyx-text-muted">size=&quot;{size}&quot;</p>
            <TreeView nodes={tree} size={size} defaultExpandedIds={['src']} />
          </div>
        ))}
      </div>
  );
}

export function ScrollToTopBasicDemo() {
  return (
      <ScrollToTop threshold={200} />
  );
}

export function ScrollToTopVariantsDemo() {
  return (
      <div className="flex flex-wrap items-center gap-6">
        {(['sm', 'md', 'lg'] as const).map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <div className="relative h-16 w-16">
              <ScrollToTop size={size} threshold={0} offset={0} className="!absolute !inset-0 !m-auto" />
            </div>
            <span className="text-xs text-onyx-text-muted">{size}</span>
          </div>
        ))}
        <div className="flex flex-col items-center gap-2">
          <div className="relative h-16 w-16">
            <ScrollToTop showPercentage threshold={0} offset={0} className="!absolute !inset-0 !m-auto" />
          </div>
          <span className="text-xs text-onyx-text-muted">percentage</span>
        </div>
      </div>
  );
}

export function FileUploadBasicDemo() {
  const [files, setFiles] = useState<FileUploadFile[]>([]);
  return (
      <div className="w-full max-w-sm">
        <FileUpload files={files} onFilesChange={setFiles} multiple />
      </div>
  );
}

export function FileUploadValidationDemo() {
  const [files, setFiles] = useState<FileUploadFile[]>([]);
  return (
      <div className="w-full max-w-sm">
        <FileUpload
          files={files}
          onFilesChange={setFiles}
          onReject={(rejections) => console.warn('rejected', rejections)}
          accept="image/*"
          maxSize={2 * 1024 * 1024}
          maxFiles={3}
          multiple
        />
      </div>
  );
}

export function FileUploadGridDemo() {
  const [files, setFiles] = useState<FileUploadFile[]>([]);
  return (
      <div className="w-full max-w-md">
        <FileUpload
          files={files}
          onFilesChange={setFiles}
          accept="image/*"
          multiple
          preview="grid"
          title="Drop images here"
        />
      </div>
  );
}

export function FileUploadSizingDemo() {
  return (
      <div className="w-full space-y-4">
        <FileUpload size="sm" title="Small" />
        <FileUpload
          size="lg"
          height={200}
          title="Tall drop zone"
          hint="height={200}"
          icon={
            <svg viewBox="0 0 24 24" fill="none" className="h-full w-full">
              <path d="M12 17V7m0 0-4 4m4-4 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="3.5" y="3.5" width="17" height="17" rx="3" stroke="currentColor" strokeWidth="1.7" />
            </svg>
          }
        />
      </div>
  );
}

export function SkeletonShapesDemo() {
  return (
      <div className="w-full max-w-sm space-y-4">
        <Skeleton shape="text" />
        <Skeleton shape="rectangle" />
        <Skeleton shape="rounded" />
        <Skeleton shape="circle" />
      </div>
  );
}

export function SkeletonLinesDemo() {
  return (
      <div className="w-full max-w-sm">
        <Skeleton lines={4} />
      </div>
  );
}

export function SkeletonAnimationDemo() {
  return (
      <div className="w-full max-w-sm space-y-5">
        {(['pulse', 'shimmer', 'none'] as const).map((animation) => (
          <div key={animation} className="space-y-2">
            <p className="text-xs text-onyx-text-muted">animation=&quot;{animation}&quot;</p>
            <Skeleton animation={animation} height={48} />
          </div>
        ))}
      </div>
  );
}

export function SkeletonCardDemo() {
  return (
      <div className="w-full max-w-sm space-y-3">
        <div className="flex items-center gap-3">
          <Skeleton shape="circle" />
          <div className="flex-1 space-y-2">
            <Skeleton shape="text" width="40%" />
            <Skeleton shape="text" width="60%" height={12} />
          </div>
        </div>
        <Skeleton shape="rounded" height={96} />
        <Skeleton lines={2} />
      </div>
  );
}

/* ── FloatingButton ── */

const FabIcon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 15 15" fill="none" aria-hidden="true">
    <path d={d} stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export function FloatingButtonBasicDemo() {
  return (
      <div className="flex gap-3">
        <FloatingButton position="static" aria-label="Add" />
        <FloatingButton position="static" variant="secondary" aria-label="Add" />
        <FloatingButton position="static" variant="surface" aria-label="Add" />
        <FloatingButton position="static" variant="danger" aria-label="Delete" />
      </div>
  );
}

export function FloatingButtonSizesDemo() {
  return (
      <div className="flex items-center gap-3">
        <FloatingButton position="static" size="sm" aria-label="Add" />
        <FloatingButton position="static" size="md" aria-label="Add" />
        <FloatingButton position="static" size="lg" aria-label="Add" />
        <FloatingButton position="static" label="New post" />
      </div>
  );
}

export function FloatingButtonBadgeDemo() {
  return (
      <div className="flex gap-4">
        <FloatingButton position="static" variant="surface" badge={3} aria-label="Messages" />
        <FloatingButton position="static" variant="surface" badge={250} aria-label="Messages" />
      </div>
  );
}

export function FloatingButtonSpeedDialDemo() {
  return (
      <div className="flex min-h-[230px] items-end justify-center">
        <FloatingButton
          position="static"
          aria-label="Create"
          actions={[
            { id: 'doc', label: 'Document', icon: <FabIcon d="M4 2h5l2.5 2.5V13H4V2Zm5 0v2.5h2.5" /> },
            { id: 'img', label: 'Image', icon: <FabIcon d="M2 3.5h11v8H2v-8Zm0 6 3-3 3 3M9 8l2-2 2 2" /> },
            { id: 'link', label: 'Link', icon: <FabIcon d="M6 9a2.5 2.5 0 0 0 3.5 0l2-2a2.5 2.5 0 0 0-3.5-3.5l-.5.5M9 6a2.5 2.5 0 0 0-3.5 0l-2 2A2.5 2.5 0 0 0 7 11.5l.5-.5" /> },
          ]}
        />
      </div>
  );
}

/* ── VideoPlayer ── */

export function VideoPlayerBasicDemo() {
  return (
      <div className="w-full">
        <VideoPlayer src="./sample.mp4" poster="./sample-poster.jpg" />
      </div>
  );
}

export function VideoPlayerSkipDemo() {
  return (
      <div className="w-full">
        <VideoPlayer
          src="./sample.mp4"
          poster="./sample-poster.jpg"
          skipBackSeconds={10}
          skipForwardSeconds={5}
          autoHideDelay={0}
        />
      </div>
  );
}

export function VideoPlayerMinimalDemo() {
  return (
      <div className="w-full">
        <VideoPlayer
          src="./sample.mp4"
          poster="./sample-poster.jpg"
          showSkipButtons={false}
          showSettings={false}
          showPip={false}
          autoHideDelay={0}
        />
      </div>
  );
}

export function VideoPlayerNativeDemo() {
  return (
      <div className="w-full">
        <VideoPlayer src="./sample.mp4" poster="./sample-poster.jpg" nativeControls />
      </div>
  );
}

/* ── Card ── */

const CARD_PHOTO =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#7B6BF7"/><stop offset="55%" stop-color="#A78BFA"/>
        <stop offset="100%" stop-color="#2FA084"/></linearGradient></defs>
      <rect width="320" height="180" fill="url(#g)"/>
      <circle cx="250" cy="42" r="26" fill="#fff" opacity="0.35"/>
      <path d="M0 140 L80 96 L150 132 L230 82 L320 124 L320 180 L0 180 Z" fill="#0E0F12" opacity="0.45"/>
    </svg>`
  );

export function CardAnatomyDemo() {
  return (
      <Card className="max-w-sm">
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
          <CardDescription>Last shipped 3 minutes ago</CardDescription>
        </CardHeader>
        <CardContent>Every push to main builds and deploys automatically.</CardContent>
        <CardFooter divider>
          <Button size="sm">View logs</Button>
          <Button size="sm" variant="ghost">Settings</Button>
        </CardFooter>
      </Card>
  );
}

export function CardVariantsDemo() {
  const variants = ['default', 'elevated', 'outline', 'ghost', 'accent'] as const;
  return (
      <div className="grid w-full gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {variants.map((v) => (
          <Card key={v} variant={v}>
            <CardHeader>
              <CardTitle>{v}</CardTitle>
              <CardDescription>variant=&quot;{v}&quot;</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
  );
}

export function CardStatsDemo() {
  const stats = [
    { label: 'Revenue', value: '£48.2k', delta: '+12%', tone: 'success' as const },
    { label: 'Active users', value: '2,318', delta: '+4.1%', tone: 'success' as const },
    { label: 'Churn', value: '1.9%', delta: '-0.4%', tone: 'destructive' as const },
  ];
  return (
      <div className="grid w-full gap-3 sm:grid-cols-3">
        {stats.map((s) => (
          <Card key={s.label} size="sm">
            <CardHeader action={<Badge variant={s.tone}>{s.delta}</Badge>}>
              <CardDescription>{s.label}</CardDescription>
              <CardTitle className="text-2xl tabular-nums">{s.value}</CardTitle>
            </CardHeader>
          </Card>
        ))}
      </div>
  );
}

export function CardMediaDemo() {
  return (
      <Card className="max-w-sm">
        <CardMedia ratio="16/9">
          <img src={CARD_PHOTO} alt="" />
        </CardMedia>
        <CardHeader>
          <CardTitle>Northern lights</CardTitle>
          <CardDescription>Tromsø, Norway · March 2024</CardDescription>
        </CardHeader>
        <CardFooter>
          <Badge variant="secondary">Travel</Badge>
          <Badge variant="secondary">Photography</Badge>
        </CardFooter>
      </Card>
  );
}

export function CardInteractiveGridDemo() {
  const [picked, setPicked] = useState('Ada Lovelace');
  const people = [
    { name: 'Ada Lovelace', role: 'Engineering' },
    { name: 'Grace Hopper', role: 'Compilers' },
    { name: 'Alan Turing', role: 'Research' },
  ];
  return (
      <div className="w-full space-y-3">
        <div className="grid gap-3 sm:grid-cols-3">
          {people.map((p) => (
            <Card
              key={p.name}
              interactive
              variant={picked === p.name ? 'accent' : 'default'}
              onClick={() => setPicked(p.name)}
            >
              <CardHeader media={<Avatar name={p.name} size="sm" />}>
                <CardTitle>{p.name}</CardTitle>
                <CardDescription>{p.role}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <p className="text-[13px] text-onyx-text-muted">Selected: {picked}</p>
      </div>
  );
}

export function CardHeaderActionDemo() {
  return (
      <Card className="max-w-sm">
        <CardHeader
          media={<Avatar name="Grace Hopper" size="sm" />}
          action={<Button size="sm" variant="ghost">Follow</Button>}
          divider
        >
          <CardTitle>Grace Hopper</CardTitle>
          <CardDescription>Compilers, COBOL, nanoseconds</CardDescription>
        </CardHeader>
        <CardContent>Joined March 2024 · ８ repositories</CardContent>
      </Card>
  );
}

export function CardSizesDemo() {
  const sizes = ['sm', 'md', 'lg'] as const;
  return (
      <div className="w-full space-y-3">
        {sizes.map((size) => (
          <Card key={size} size={size}>
            <CardHeader>
              <CardTitle>size=&quot;{size}&quot;</CardTitle>
              <CardDescription>Padding and type scale together.</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
  );
}

export const exampleDemoMap: Record<string, React.ReactNode> = {
  // Button
  'button/variants': <ButtonVariantsDemo />,
  'button/sizes': <ButtonSizesDemo />,
  'button/states': <ButtonStatesDemo />,
  'button/with-icons': <ButtonWithIconsDemo />,
  'button/custom-styling': <ButtonCustomStylingDemo />,
  // Badge
  'badge/variants': <BadgeVariantsDemo />,
  'badge/in-context': <BadgeInContextDemo />,
  // Avatar
  'avatar/sizes': <AvatarSizesDemo />,
  'avatar/with-status': <AvatarWithStatusDemo />,
  'avatar/shapes': <AvatarShapesDemo />,
  'avatar/image-fallback': <AvatarImageFallbackDemo />,
  // Tooltip
  'tooltip/positions': <TooltipPositionsDemo />,
  'tooltip/with-icon': <TooltipWithIconDemo />,
  // Separator
  'separator/basic': <SeparatorBasicDemo />,
  'separator/with-label': <SeparatorWithLabelDemo />,
  'separator/vertical': <SeparatorVerticalDemo />,
  // Skeleton
  // Input
  'input/basic': <InputBasicDemo />,
  'input/with-label': <InputWithLabelDemo />,
  'input/error-state': <InputErrorStateDemo />,
  'input/disabled': <InputDisabledDemo />,
  // Textarea
  'textarea/basic': <TextareaBasicDemo />,
  'textarea/with-error': <TextareaWithErrorDemo />,
  // Checkbox
  'checkbox/basic': <CheckboxBasicDemo />,
  'checkbox/indeterminate': <CheckboxIndeterminateDemo />,
  'checkbox/disabled': <CheckboxDisabledDemo />,
  // Switch
  'switch/basic': <SwitchBasicDemo />,
  'switch/sizes': <SwitchSizesDemo />,
  'switch/disabled': <SwitchDisabledDemo />,
  // OTPInput
  'otp-input/basic': <OTPInputBasicDemo />,
  'otp-input/sizes': <OTPInputSizesDemo />,
  // Alert
  'alert/variants': <AlertVariantsDemo />,
  'alert/without-title': <AlertWithoutTitleDemo />,
  // Progress
  'progress/sizes': <ProgressSizesDemo />,
  'progress/values': <ProgressValuesDemo />,
  'progress/indeterminate': <ProgressIndeterminateDemo />,
  // Card
  'card/anatomy': <CardAnatomyDemo />,
  'card/variants': <CardVariantsDemo />,
  'card/stats': <CardStatsDemo />,
  'card/media': <CardMediaDemo />,
  'card/interactive': <CardInteractiveGridDemo />,
  'card/header-action': <CardHeaderActionDemo />,
  'card/sizes': <CardSizesDemo />,
  // Dialog
  'dialog/confirmation': <DialogConfirmationDemo />,
  'dialog/with-form': <DialogWithFormDemo />,
  // Tabs
  'tabs/basic': <TabsBasicDemo />,
  'tabs/vertical': <TabsVerticalDemo />,
  // Breadcrumb
  'breadcrumb/basic': <BreadcrumbBasicDemo />,
  // Pagination
  'pagination/basic': <PaginationBasicDemo />,
  'pagination/sibling-count': <PaginationSiblingCountDemo />,
  // Accordion
  'accordion/single': <AccordionSingleDemo />,
  'accordion/multiple': <AccordionMultipleDemo />,
  'accordion/plus-minus': <AccordionPlusMinusDemo />,
  'accordion/separated': <AccordionSeparatedDemo />,
  // Theme Configurator
  'theme-configurator/basic': <ThemeBasicDemo />,
  'theme-configurator/full-theme': <ThemeFullDemo />,
  'theme-configurator/oklch': <ThemeOklchDemo />,
  'label/basic': <LabelBasicDemo />,
  'label/required': <LabelRequiredDemo />,
  'spinner/sizes': <SpinnerSizesDemo />,
  'spinner/with-label': <SpinnerWithLabelDemo />,
  'kbd/basic': <KbdBasicDemo />,
  'kbd/sizes': <KbdSizesDemo />,
  'toggle/basic': <ToggleBasicDemo />,
  'toggle/controlled': <ToggleControlledDemo />,
  'toggle-group/single': <ToggleGroupSingleDemo />,
  'toggle-group/multiple': <ToggleGroupMultipleDemo />,
  'aspect-ratio/basic': <AspectRatioBasicDemo />,
  'aspect-ratio/square': <AspectRatioSquareDemo />,
  'typography/scale': <TypographyScaleDemo />,
  'copy-button/basic': <CopyButtonBasicDemo />,
  'copy-button/custom-labels': <CopyButtonCustomLabelsDemo />,
  'circular-progress/values': <CircularProgressValuesDemo />,
  'circular-progress/sizes': <CircularProgressSizesDemo />,
  'avatar-group/basic': <AvatarGroupBasicDemo />,
  'avatar-group/limit': <AvatarGroupLimitDemo />,
  'empty-state/basic': <EmptyStateBasicDemo />,
  'empty-state/variants': <EmptyStateVariantsDemo />,
  'empty-state/sizes': <EmptyStateSizesDemo />,
  'empty-state/two-actions': <EmptyStateTwoActionsDemo />,
  'banner/variants': <BannerVariantsDemo />,
  'banner/dismissible': <BannerDismissibleDemo />,
  'description-list/basic': <DescriptionListBasicDemo />,
  'radio-group/basic': <RadioGroupBasicDemo />,
  'radio-group/horizontal': <RadioGroupHorizontalDemo />,
  'radio-group/controlled': <RadioGroupControlledDemo />,
  'slider/basic': <SliderBasicDemo />,
  'slider/range': <SliderRangeDemo />,
  'select/basic': <SelectBasicDemo />,
  'select/error': <SelectErrorDemo />,
  'select/groups': <SelectGroupsDemo />,
  'select/disabled-options': <SelectDisabledOptionsDemo />,
  'select/native': <SelectNativeDemo />,
  'stepper/basic': <StepperBasicDemo />,
  'stepper/vertical': <StepperVerticalDemo />,
  'rating/basic': <RatingBasicDemo />,
  'rating/readonly': <RatingReadonlyDemo />,
  'number-input/basic': <NumberInputBasicDemo />,
  'number-input/step': <NumberInputStepDemo />,
  'search-input/basic': <SearchInputBasicDemo />,
  'search-input/loading': <SearchInputLoadingDemo />,
  'search-input/suggestions': <SearchInputSuggestionsDemo />,
  'search-input/match-modes': <SearchInputMatchModesDemo />,
  'password-input/basic': <PasswordInputBasicDemo />,
  'tags-input/basic': <TagsInputBasicDemo />,
  'tags-input/max-tags': <TagsInputMaxTagsDemo />,
  'multi-select/basic': <MultiSelectBasicDemo />,
  'color-picker/basic': <ColorPickerBasicDemo />,
  'collapsible/basic': <CollapsibleBasicDemo />,
  'collapsible/controlled': <CollapsibleControlledDemo />,
  'collapsible/plus-minus': <CollapsiblePlusMinusDemo />,
  'scroll-area/basic': <ScrollAreaBasicDemo />,
  'combobox/basic': <ComboboxBasicDemo />,
  'calendar/basic': <CalendarBasicDemo />,
  'calendar/disabled-dates': <CalendarDisabledDatesDemo />,
  'calendar/range': <CalendarRangeDemo />,
  'calendar/two-months': <CalendarTwoMonthsDemo />,
  'calendar/validation': <CalendarValidationDemo />,
  'calendar/with-time': <CalendarWithTimeDemo />,
  'calendar/multiple': <CalendarMultipleDemo />,
  'calendar/week-numbers': <CalendarWeekNumbersDemo />,
  'floating-button/basic': <FloatingButtonBasicDemo />,
  'floating-button/sizes': <FloatingButtonSizesDemo />,
  'floating-button/badge': <FloatingButtonBadgeDemo />,
  'floating-button/speed-dial': <FloatingButtonSpeedDialDemo />,
  'video-player/try-your-own': <VideoSourceStudio />,
  'video-player/basic': <VideoPlayerBasicDemo />,
  'video-player/skip': <VideoPlayerSkipDemo />,
  'video-player/minimal': <VideoPlayerMinimalDemo />,
  'video-player/native': <VideoPlayerNativeDemo />,
  'date-picker/basic': <DatePickerBasicDemo />,
  'carousel/basic': <CarouselBasicDemo />,
  'carousel/controls-below': <CarouselControlsBelowDemo />,
  'carousel/fade': <CarouselFadeDemo />,
  'resizable/basic': <ResizableBasicDemo />,
  'resizable/vertical': <ResizableVerticalDemo />,
  'resizable/constraints': <ResizableConstraintsDemo />,
  'resizable/on-layout': <ResizableOnLayoutDemo />,
  'bottom-navigation/basic': <BottomNavigationBasicDemo />,
  'popover/basic': <PopoverBasicDemo />,
  'popover/sides': <PopoverSidesDemo />,
  'hover-card/basic': <HoverCardBasicDemo />,
  'dropdown-menu/basic': <DropdownMenuBasicDemo />,
  'context-menu/basic': <ContextMenuBasicDemo />,
  'menubar/basic': <MenubarBasicDemo />,
  'sheet/sides': <SheetSidesDemo />,
  'drawer/basic': <DrawerBasicDemo />,
  'drawer/sides': <DrawerSidesDemo />,
  'alert-dialog/basic': <AlertDialogBasicDemo />,
  'lightbox/basic': <LightboxBasicDemo />,
  'lightbox/gallery': <LightboxGalleryDemo />,
  'lightbox/mixed-sizes': <LightboxMixedSizesDemo />,
  'toast/basic': <ToastBasicDemo />,
  'toast/with-action': <ToastWithActionDemo />,
  'sonner/basic': <SonnerBasicDemo />,
  'command/basic': <CommandBasicDemo />,
  'tour/basic': <TourBasicDemo />,
  'table/basic': <TableBasicDemo />,
  'table/density': <TableDensityDemo />,
  'table/sticky': <TableStickyDemo />,
  'table/footer': <TableFooterDemo />,
  'data-table/sorting': <DataTableSortingDemo />,
  'data-table/search-and-filters': <DataTableSearchAndFiltersDemo />,
  'data-table/pagination': <DataTablePaginationDemo />,
  'data-table/selection': <DataTableSelectionDemo />,
  'data-table/expandable': <DataTableExpandableDemo />,
  'data-table/column-tools': <DataTableColumnToolsDemo />,
  'data-table/states': <DataTableStatesDemo />,
  'data-table/everything': <DataTableEverythingDemo />,
  'timeline/basic': <TimelineBasicDemo />,
  'timeline/icons': <TimelineIconsDemo />,
  'timeline/horizontal': <TimelineHorizontalDemo />,
  'timeline/responsive': <TimelineResponsiveDemo />,
  'timeline/variants': <TimelineVariantsDemo />,
  'tree-view/basic': <TreeViewBasicDemo />,
  'tree-view/checkbox': <TreeViewCheckboxDemo />,
  'tree-view/filter': <TreeViewFilterDemo />,
  'tree-view/icons': <TreeViewIconsDemo />,
  'tree-view/keyboard': <TreeViewKeyboardDemo />,
  'scroll-to-top/basic': <ScrollToTopBasicDemo />,
  'scroll-to-top/variants': <ScrollToTopVariantsDemo />,
  'file-upload/basic': <FileUploadBasicDemo />,
  'file-upload/validation': <FileUploadValidationDemo />,
  'file-upload/grid': <FileUploadGridDemo />,
  'file-upload/sizing': <FileUploadSizingDemo />,
  'skeleton/shapes': <SkeletonShapesDemo />,
  'skeleton/lines': <SkeletonLinesDemo />,
  'skeleton/animation': <SkeletonAnimationDemo />,
  'skeleton/card': <SkeletonCardDemo />,
};
