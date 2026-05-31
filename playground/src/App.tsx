import { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { DocPage } from './components/DocPage';
import { LandingPage } from './components/LandingPage';
import { registry } from './data/registry';
import { ToastProvider } from 'veil-ui';
import {
  ButtonDemo, BadgeDemo, AvatarDemo, SeparatorDemo, SkeletonDemo, TooltipDemo,
  InputDemo, TextareaDemo, LabelDemo, CheckboxDemo, RadioGroupDemo, SwitchDemo, SliderDemo, OTPInputDemo,
  AlertDemo, ProgressDemo, ToastDemo,
  BreadcrumbDemo, PaginationDemo, TabsDemo, StepperDemo,
  DialogDemo, SheetDemo, DropdownMenuDemo, PopoverDemo, HoverCardDemo,
  CardDemo, DataTableDemo, TreeViewDemo, AccordionDemo, CollapsibleDemo, CarouselDemo, ScrollAreaDemo,
  CommandDemo, ComboboxDemo, ResizableDemo,
  SpinnerDemo, ToggleDemo, KbdDemo, SelectDemo, AspectRatioDemo, TypographyDemo,
  AlertDialogDemo, ContextMenuDemo, CalendarDemo, ToggleGroupDemo,
  EmptyStateDemo, CopyButtonDemo, CircularProgressDemo, AvatarGroupDemo,
  SimpleTableDemo, PasswordInputDemo, SearchInputDemo, TagsInputDemo,
  MultiSelectDemo, DatePickerDemo,
  MenubarDemo, DrawerDemo, TourDemo, SonnerDemo,
  FileUploadDemo, TimelineDemo, RatingDemo, NumberInputDemo, ColorPickerDemo,
  BottomNavigationDemo, LightboxDemo, ScrollToTopDemo,
  DescriptionListDemo, BannerDemo,
} from './demos/Demos';

const demoMap: Record<string, React.ReactNode> = {
  button: <ButtonDemo />,
  badge: <BadgeDemo />,
  avatar: <AvatarDemo />,
  separator: <SeparatorDemo />,
  skeleton: <SkeletonDemo />,
  tooltip: <TooltipDemo />,
  input: <InputDemo />,
  textarea: <TextareaDemo />,
  label: <LabelDemo />,
  checkbox: <CheckboxDemo />,
  'radio-group': <RadioGroupDemo />,
  switch: <SwitchDemo />,
  slider: <SliderDemo />,
  'otp-input': <OTPInputDemo />,
  alert: <AlertDemo />,
  progress: <ProgressDemo />,
  toast: <ToastDemo />,
  breadcrumb: <BreadcrumbDemo />,
  pagination: <PaginationDemo />,
  tabs: <TabsDemo />,
  stepper: <StepperDemo />,
  dialog: <DialogDemo />,
  sheet: <SheetDemo />,
  'dropdown-menu': <DropdownMenuDemo />,
  popover: <PopoverDemo />,
  'hover-card': <HoverCardDemo />,
  card: <CardDemo />,
  'data-table': <DataTableDemo />,
  'tree-view': <TreeViewDemo />,
  accordion: <AccordionDemo />,
  collapsible: <CollapsibleDemo />,
  carousel: <CarouselDemo />,
  'scroll-area': <ScrollAreaDemo />,
  command: <CommandDemo />,
  combobox: <ComboboxDemo />,
  resizable: <ResizableDemo />,
  spinner: <SpinnerDemo />,
  toggle: <ToggleDemo />,
  kbd: <KbdDemo />,
  select: <SelectDemo />,
  'aspect-ratio': <AspectRatioDemo />,
  typography: <TypographyDemo />,
  'alert-dialog': <AlertDialogDemo />,
  'context-menu': <ContextMenuDemo />,
  calendar: <CalendarDemo />,
  'toggle-group': <ToggleGroupDemo />,
  'empty-state': <EmptyStateDemo />,
  'copy-button': <CopyButtonDemo />,
  'circular-progress': <CircularProgressDemo />,
  'avatar-group': <AvatarGroupDemo />,
  'simple-table': <SimpleTableDemo />,
  'password-input': <PasswordInputDemo />,
  'search-input': <SearchInputDemo />,
  'tags-input': <TagsInputDemo />,
  'multi-select': <MultiSelectDemo />,
  'date-picker': <DatePickerDemo />,
  menubar: <MenubarDemo />,
  drawer: <DrawerDemo />,
  tour: <TourDemo />,
  sonner: <SonnerDemo />,
  'file-upload': <FileUploadDemo />,
  timeline: <TimelineDemo />,
  rating: <RatingDemo />,
  'number-input': <NumberInputDemo />,
  'color-picker': <ColorPickerDemo />,
  'bottom-navigation': <BottomNavigationDemo />,
  lightbox: <LightboxDemo />,
  'scroll-to-top': <ScrollToTopDemo />,
  'description-list': <DescriptionListDemo />,
  banner: <BannerDemo />,
};

function getHashId(): string | null {
  const hash = window.location.hash.replace('#', '');
  return registry.find((c) => c.id === hash) ? hash : null;
}

function DocsApp() {
  const [activeId, setActiveId] = useState<string | null>(getHashId);

  const navigate = useCallback((id: string) => {
    window.location.hash = id;
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const goHome = useCallback(() => {
    window.location.hash = '';
    setActiveId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setActiveId(getHashId());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const isLanding = activeId === null;
  const doc = registry.find((c) => c.id === activeId);
  const demo = activeId ? (demoMap[activeId] || <p className="text-veil-text-muted text-sm">Demo coming soon.</p>) : null;

  useEffect(() => {
    if (doc) {
      document.title = `${doc.name} — veil-ui Documentation`;
    }
  }, [doc]);

  return (
    <div className="min-h-screen bg-ink text-veil-text-primary">
      <Sidebar activeId={activeId || ''} onSelect={navigate} onLogoClick={goHome} />
      <main className="lg:ml-64 min-h-screen">
        {isLanding ? (
          <LandingPage onExplore={() => navigate('button')} />
        ) : doc ? (
          <DocPage doc={doc} demo={demo} />
        ) : null}
      </main>
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <DocsApp />
    </ToastProvider>
  );
}

export default App;
