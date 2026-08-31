import { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { DocPage } from './components/DocPage';
import { LandingPage } from './components/LandingPage';
import { ThemeToggle } from './components/ThemeToggle';
import { registry } from './data/registry';
import { exampleDemoMap } from './demos/exampleDemos';
import { ToastProvider } from 'veil-uikit';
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
  TableDemo, PasswordInputDemo, SearchInputDemo, TagsInputDemo,
  MultiSelectDemo, DatePickerDemo,
  MenubarDemo, DrawerDemo, TourDemo, SonnerDemo,
  FileUploadDemo, TimelineDemo, RatingDemo, NumberInputDemo, ColorPickerDemo,
  BottomNavigationDemo, LightboxDemo, ScrollToTopDemo,
  DescriptionListDemo, BannerDemo,
  ThemeConfiguratorDemo, FloatingButtonDemo, VideoPlayerDemo,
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
  'floating-button': <FloatingButtonDemo />,
  'video-player': <VideoPlayerDemo />,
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
  table: <TableDemo />,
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
  'theme-configurator': <ThemeConfiguratorDemo />,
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
      document.title = `${doc.name} — veil.ui Documentation`;
    }
  }, [doc]);

  // The landing page is full-bleed: the sidebar would crowd the hero, so it
  // only appears once you are inside the component docs.
  if (isLanding) {
    return (
      <div className="min-h-screen bg-veil-ink text-veil-text-primary">
        <header className="fixed inset-x-0 top-0 z-40">
          <div className="mx-auto mt-4 flex max-w-5xl items-center justify-between gap-4 rounded-veil-lg border border-veil-border veil-glass px-4 py-2.5">
            <button onClick={goHome} className="flex items-center gap-2.5 text-left">
              <span className="flex h-7 w-7 items-center justify-center rounded-veil bg-veil-accent text-[12px] font-bold text-veil-accent-ink">
                V
              </span>
              <span className="text-[14px] font-semibold tracking-tight text-veil-text-primary">
                veil<span className="text-veil-accent">.</span>ui
              </span>
            </button>

            <nav className="hidden items-center gap-1 sm:flex">
              {[
                { id: 'button', label: 'Components' },
                { id: 'theme-configurator', label: 'Theming' },
                { id: 'data-table', label: 'Data' },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className="rounded-veil px-3 py-1.5 text-[13px] text-veil-text-secondary transition-colors hover:bg-veil-text-primary/[0.06] hover:text-veil-text-primary"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <a
                href="https://github.com/LittleBoy9/veil.ui"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-8 w-8 items-center justify-center rounded-veil text-veil-text-muted transition-colors hover:bg-veil-text-primary/[0.06] hover:text-veil-text-primary"
              >
                <svg viewBox="0 0 15 15" className="h-4 w-4" fill="currentColor">
                  <path d="M7.5.25a7.25 7.25 0 0 0-2.29 14.13c.36.07.5-.16.5-.35v-1.24c-2.02.44-2.45-.97-2.45-.97-.33-.84-.81-1.06-.81-1.06-.66-.45.05-.44.05-.44.73.05 1.11.75 1.11.75.65 1.11 1.7.79 2.12.6.06-.47.25-.79.46-.97-1.61-.18-3.3-.8-3.3-3.58 0-.79.28-1.44.75-1.94-.08-.18-.33-.91.07-1.89 0 0 .6-.2 1.99.74a6.9 6.9 0 0 1 3.62 0c1.38-.94 1.99-.74 1.99-.74.4.98.15 1.71.07 1.89.47.5.75 1.15.75 1.94 0 2.79-1.7 3.4-3.31 3.58.26.22.49.66.49 1.34v1.98c0 .19.13.42.5.35A7.25 7.25 0 0 0 7.5.25Z" />
                </svg>
              </a>
              <ThemeToggle className="h-8 w-8" />
            </div>
          </div>
        </header>

        <LandingPage onExplore={() => navigate('button')} onNavigate={navigate} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-veil-ink text-veil-text-primary">
      <Sidebar activeId={activeId || ''} onSelect={navigate} onLogoClick={goHome} />
      <main className="lg:ml-[260px] min-h-screen">
        {/* Top bar */}
        <div className="sticky top-0 z-30 flex items-center justify-end px-6 py-3 border-b border-veil-border-subtle bg-veil-ink/80 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/LittleBoy9/veil.ui"
              target="_blank"
              rel="noopener noreferrer"
              className="h-9 w-9 inline-flex items-center justify-center rounded-lg border border-veil-border bg-veil-surface text-veil-text-muted hover:text-veil-text-primary hover:bg-veil-surface-elevated transition-colors"
              aria-label="GitHub"
            >
              <svg viewBox="0 0 15 15" className="h-4 w-4" fill="currentColor">
                <path d="M7.5.25a7.25 7.25 0 0 0-2.29 14.13c.36.07.5-.16.5-.35v-1.24c-2.02.44-2.45-.97-2.45-.97-.33-.84-.81-1.06-.81-1.06-.66-.45.05-.44.05-.44.73.05 1.11.75 1.11.75.65 1.11 1.7.79 2.12.6.06-.47.25-.79.46-.97-1.61-.18-3.3-.8-3.3-3.58 0-.79.28-1.44.75-1.94-.08-.18-.33-.91.07-1.89 0 0 .6-.2 1.99.74a6.9 6.9 0 0 1 3.62 0c1.38-.94 1.99-.74 1.99-.74.4.98.15 1.71.07 1.89.47.5.75 1.15.75 1.94 0 2.79-1.7 3.4-3.31 3.58.26.22.49.66.49 1.34v1.98c0 .19.13.42.5.35A7.25 7.25 0 0 0 7.5.25Z" />
              </svg>
            </a>
            <ThemeToggle />
          </div>
        </div>

        {doc ? <DocPage doc={doc} demo={demo} exampleDemos={exampleDemoMap} /> : null}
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
