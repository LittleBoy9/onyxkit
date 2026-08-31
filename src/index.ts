export { cn } from './utils/cn';
export type { SlotClassNames } from './utils/slots';

// ─── Theme System ───
export {
  ThemeProvider,
  useTheme,
  createTheme,
  mergeTheme,
  themeToCssVars,
  themeToCssString,
  defaultTheme,
} from './theme';
export type {
  OnyxColors,
  OnyxRadius,
  OnyxTransitions,
  OnyxThemeConfig,
  ResolvedOnyxTheme,
  ThemeProviderProps,
} from './theme';

export { Button, type ButtonProps, type ButtonSlot } from './components/Button/Button';
export {
  buttonVariants,
  type ButtonVariant,
  type ButtonSize,
  type ButtonRadius,
} from './components/Button/Button.styles';

export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardMedia,
  CardContent,
  CardFooter,
  type CardProps,
  type CardHeaderProps,
  type CardTitleProps,
  type CardDescriptionProps,
  type CardMediaProps,
  type CardContentProps,
  type CardFooterProps,
  type CardVariant,
  type CardSize,
} from './components/Card/Card';
export { cardVariants } from './components/Card/Card.styles';

export { Input, type InputProps, type InputSlot } from './components/Input/Input';
export { inputVariants, type InputSize } from './components/Input/Input.styles';

export { Badge, type BadgeProps } from './components/Badge/Badge';
export {
  badgeVariants,
  type BadgeVariant,
} from './components/Badge/Badge.styles';

export {
  Dialog,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  type DialogProps,
  type DialogHeaderProps,
  type DialogTitleProps,
  type DialogDescriptionProps,
  type DialogFooterProps,
} from './components/Dialog/Dialog';
export {
  overlayStyles,
  contentStyles,
} from './components/Dialog/Dialog.styles';

export { Avatar, type AvatarProps, type AvatarSlot } from './components/Avatar/Avatar';
export {
  avatarVariants,
  avatarStatusStyles,
  type AvatarSize,
  type AvatarShape,
  type AvatarStatus,
} from './components/Avatar/Avatar.styles';

export { Textarea, type TextareaProps } from './components/Textarea/Textarea';
export { textareaStyles, type TextareaStyleProps } from './components/Textarea/Textarea.styles';

export { Label, type LabelProps } from './components/Label/Label';

export { Checkbox, type CheckboxProps } from './components/Checkbox/Checkbox';

export { RadioGroup, RadioItem, type RadioGroupProps, type RadioItemProps } from './components/RadioGroup/RadioGroup';

export { Switch, type SwitchProps } from './components/Switch/Switch';
export { type SwitchSize } from './components/Switch/Switch.styles';

export { Separator, type SeparatorProps } from './components/Separator/Separator';

export { Skeleton, type SkeletonProps } from './components/Skeleton/Skeleton';
export { skeletonVariants, type SkeletonShape, type SkeletonAnimation } from './components/Skeleton/Skeleton.styles';

export { Tooltip, type TooltipProps } from './components/Tooltip/Tooltip';
export {
  tooltipStyles,
  type TooltipSide,
  type TooltipStyleProps,
} from './components/Tooltip/Tooltip.styles';

export { Alert, AlertTitle, AlertDescription, type AlertProps, type AlertVariant, type AlertSlot } from './components/Alert/Alert';
export { alertVariants } from './components/Alert/Alert.styles';

export { Progress, type ProgressProps } from './components/Progress/Progress';
export { progressTrackVariants, type ProgressSize } from './components/Progress/Progress.styles';

export {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
  BreadcrumbEllipsis,
} from './components/Breadcrumb/Breadcrumb';

export { Pagination, type PaginationProps } from './components/Pagination/Pagination';

export {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
  type CollapsibleProps,
  type CollapsibleTriggerProps,
  type CollapsibleContentProps,
  type CollapsibleVariant,
} from './components/Collapsible/Collapsible';

export {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  type AccordionProps,
  type AccordionItemProps,
  type AccordionTriggerProps,
  type AccordionContentProps,
  type AccordionVariant,
  type DisclosureIconKind,
} from './components/Accordion/Accordion';

export {
  Tabs,
  TabsList,
  TabsTrigger,
  TabsContent,
  type TabsProps,
} from './components/Tabs/Tabs';

export { Slider, type SliderProps } from './components/Slider/Slider';

export { ScrollArea, type ScrollAreaProps } from './components/ScrollArea/ScrollArea';

export {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
  SheetClose,
  type SheetProps,
  type SheetSide,
} from './components/Sheet/Sheet';

export {
  ToastProvider,
  ToastViewport,
  ToastItem,
  useToast,
  type ToastProps,
  type ToastVariant,
  type ToastState,
} from './components/Toast/Toast';

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from './components/DropdownMenu/DropdownMenu';

export {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from './components/Popover/Popover';

export {
  HoverCard,
  HoverCardTrigger,
  HoverCardContent,
} from './components/HoverCard/HoverCard';

export { OTPInput, type OTPInputProps } from './components/OTPInput/OTPInput';
export type { OTPInputSize } from './components/OTPInput/OTPInput.styles';

export { Stepper, type StepperProps, type Step } from './components/Stepper/Stepper';

export {
  TreeView,
  type TreeViewProps,
  type TreeNode,
  type TreeSelectionMode,
  type TreeViewSize,
} from './components/TreeView/TreeView';

export {
  Command,
  CommandInput,
  CommandList,
  CommandGroup,
  CommandItem,
  CommandEmpty,
  type CommandProps,
} from './components/Command/Command';

export { Combobox, type ComboboxProps, type ComboboxOption } from './components/Combobox/Combobox';

export {
  DataTable,
  type DataTableProps,
  type DataTableColumn,
  type DataTableSlot,
  type SortState,
  type SelectionMode,
} from './components/DataTable/DataTable';

export {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
  type ResizablePanelGroupProps,
  type ResizablePanelProps,
  type ResizableHandleProps,
  type ResizableOrientation,
} from './components/Resizable/Resizable';

export { Carousel, type CarouselProps } from './components/Carousel/Carousel';
export {
  carouselViewportVariants,
  carouselTrackVariants,
  carouselSlideVariants,
  carouselControlsVariants,
  carouselButtonVariants,
  carouselDotsVariants,
  carouselDotVariants,
  type CarouselPlacement,
  type CarouselTransition,
} from './components/Carousel/Carousel.styles';

export { Spinner, type SpinnerProps, type SpinnerSize } from './components/Spinner/Spinner';
export { spinnerStyles } from './components/Spinner/Spinner.styles';

export { Toggle, type ToggleProps, type ToggleVariant, type ToggleSize } from './components/Toggle/Toggle';
export { toggleStyles } from './components/Toggle/Toggle.styles';

export { Kbd, type KbdProps } from './components/Kbd/Kbd';

export { Select, type SelectProps, type SelectOption, type SelectSize } from './components/Select/Select';

export {
  FloatingButton,
  type FloatingButtonProps,
  type FloatingButtonAction,
  type FloatingButtonSlot,
  type FloatingButtonVariant,
  type FloatingButtonSize,
  type FloatingButtonPosition,
} from './components/FloatingButton/FloatingButton';
export { floatingButtonVariants } from './components/FloatingButton/FloatingButton.styles';

export {
  VideoPlayer,
  formatTime,
  type VideoPlayerProps,
  type VideoPlayerSlot,
  type VideoState,
} from './components/VideoPlayer/VideoPlayer';

export { AspectRatio, type AspectRatioProps } from './components/AspectRatio/AspectRatio';

export {
  Heading,
  Text,
  Muted,
  Lead,
  Small,
  type HeadingProps,
  type TextProps,
  type MutedProps,
  type LeadProps,
  type SmallProps,
  type HeadingLevel,
  type TextSize,
} from './components/Typography/Typography';


export {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  type AlertDialogProps,
  type AlertDialogTriggerProps,
  type AlertDialogContentProps,
  type AlertDialogHeaderProps,
  type AlertDialogTitleProps,
  type AlertDialogDescriptionProps,
  type AlertDialogFooterProps,
  type AlertDialogCancelProps,
  type AlertDialogActionProps,
} from './components/AlertDialog/AlertDialog';

export {
  ContextMenu,
  ContextMenuTrigger,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuLabel,
  ContextMenuGroup,
  type ContextMenuProps,
  type ContextMenuTriggerProps,
  type ContextMenuContentProps,
  type ContextMenuItemProps,
  type ContextMenuSeparatorProps,
  type ContextMenuLabelProps,
  type ContextMenuGroupProps,
} from './components/ContextMenu/ContextMenu';

export {
  Calendar,
  type CalendarProps,
  type CalendarSlot,
  type CalendarMode,
  type CalendarInvalidReason,
  type CalendarValidation,
  type DateRange,
} from './components/Calendar/Calendar';

export {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupProps,
  type ToggleGroupItemProps,
  type ToggleGroupType,
  type ToggleGroupSize,
} from './components/ToggleGroup/ToggleGroup';


export {
  EmptyState,
  type EmptyStateProps,
  type EmptyStateVariant,
  type EmptyStateSize,
} from './components/EmptyState/EmptyState';
export { emptyStateVariants } from './components/EmptyState/EmptyState.styles';

export { CopyButton, type CopyButtonProps } from './components/CopyButton/CopyButton';

export {
  CircularProgress,
  type CircularProgressProps,
} from './components/CircularProgress/CircularProgress';

export { AvatarGroup, type AvatarGroupProps } from './components/AvatarGroup/AvatarGroup';

export {
  Table,
  TableHeader,
  TableBody,
  TableFooter,
  TableRow,
  TableHead,
  TableCell,
  TableCaption,
  type TableProps,
  type TableHeaderProps,
  type TableBodyProps,
  type TableFooterProps,
  type TableRowProps,
  type TableHeadProps,
  type TableCellProps,
  type TableCaptionProps,
  type TableSize,
  type TableAlign,
} from './components/Table/Table';

export { PasswordInput, type PasswordInputProps } from './components/PasswordInput/PasswordInput';

export { SearchInput, type SearchInputProps } from './components/SearchInput/SearchInput';
export {
  matchSuggestions,
  toSuggestion,
  type SearchMatchMode,
  type SearchSuggestion,
  type SuggestionMatch,
  type MatchOptions,
} from './components/SearchInput/matchSuggestions';

export { TagsInput, type TagsInputProps } from './components/TagsInput/TagsInput';

export {
  MultiSelect,
  type MultiSelectProps,
  type MultiSelectOption,
} from './components/MultiSelect/MultiSelect';

export { DatePicker, type DatePickerProps } from './components/DatePicker/DatePicker';

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarSeparator,
  MenubarLabel,
  MenubarSub,
  MenubarSubTrigger,
  MenubarSubContent,
  type MenubarProps,
  type MenubarMenuProps,
  type MenubarTriggerProps,
  type MenubarContentProps,
  type MenubarItemProps,
  type MenubarSeparatorProps,
  type MenubarLabelProps,
  type MenubarSubProps,
  type MenubarSubTriggerProps,
  type MenubarSubContentProps,
} from './components/Menubar/Menubar';

export {
  Drawer,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  type DrawerProps,
  type DrawerHeaderProps,
  type DrawerTitleProps,
  type DrawerCloseProps,
  type DrawerContentProps,
  type DrawerFooterProps,
} from './components/Drawer/Drawer';

export {
  Tour,
  type TourProps,
  type TourStep,
} from './components/Tour/Tour';

export {
  SonnerProvider,
  useSonner,
  type SonnerToast,
  type SonnerType,
} from './components/Sonner/Sonner';


export {
  FileUpload,
  type FileUploadProps,
  type FileUploadFile,
  type FileUploadSize,
  type FileUploadPreview,
  type FileRejection,
  type FileRejectionReason,
} from './components/FileUpload/FileUpload';

export { Timeline, type TimelineProps, type TimelineItemData, type TimelineItemVariant } from './components/Timeline/Timeline';

export { Rating, type RatingProps, type RatingSize } from './components/Rating/Rating';

export { NumberInput, type NumberInputProps } from './components/NumberInput/NumberInput';

export { ColorPicker, type ColorPickerProps } from './components/ColorPicker/ColorPicker';


export { BottomNavigation, type BottomNavigationProps, type BottomNavItem } from './components/BottomNavigation/BottomNavigation';

export { Lightbox, type LightboxProps } from './components/Lightbox/Lightbox';

export {
  ScrollToTop,
  type ScrollToTopProps,
  type ScrollToTopSize,
  type ScrollToTopPosition,
} from './components/ScrollToTop/ScrollToTop';

export { DescriptionList, type DescriptionListProps, type DescriptionItem } from './components/DescriptionList/DescriptionList';

export { Banner, type BannerProps, type BannerVariant } from './components/Banner/Banner';

// ─── Per-slot styling types (see `classNames` on each component) ───
export { type AccordionSlot, type AccordionItemSlot, type AccordionTriggerSlot, type AccordionContentSlot } from './components/Accordion/Accordion';
export { type AlertDialogContentSlot } from './components/AlertDialog/AlertDialog';
export { type AspectRatioSlot } from './components/AspectRatio/AspectRatio';
export { type AvatarGroupSlot } from './components/AvatarGroup/AvatarGroup';
export { type BadgeSlot } from './components/Badge/Badge';
export { type BannerSlot } from './components/Banner/Banner';
export { type BottomNavigationSlot } from './components/BottomNavigation/BottomNavigation';
export { type CardSlot } from './components/Card/Card';
export { type CarouselSlot } from './components/Carousel/Carousel';
export { type CheckboxSlot } from './components/Checkbox/Checkbox';
export { type CircularProgressSlot } from './components/CircularProgress/CircularProgress';
export { type CollapsibleSlot, type CollapsibleTriggerSlot, type CollapsibleContentSlot } from './components/Collapsible/Collapsible';
export { type ColorPickerSlot } from './components/ColorPicker/ColorPicker';
export { type ComboboxSlot } from './components/Combobox/Combobox';
export { type CopyButtonSlot } from './components/CopyButton/CopyButton';
export { type DatePickerSlot } from './components/DatePicker/DatePicker';
export { type DescriptionListSlot } from './components/DescriptionList/DescriptionList';
export { type DialogSlot } from './components/Dialog/Dialog';
export { type DrawerSlot } from './components/Drawer/Drawer';
export { type EmptyStateSlot } from './components/EmptyState/EmptyState';
export { type FileUploadSlot } from './components/FileUpload/FileUpload';
export { type HoverCardSlot, type HoverCardTriggerSlot, type HoverCardContentSlot } from './components/HoverCard/HoverCard';
export { type LabelSlot } from './components/Label/Label';
export { type LightboxSlot } from './components/Lightbox/Lightbox';
export { type MultiSelectSlot } from './components/MultiSelect/MultiSelect';
export { type NumberInputSlot } from './components/NumberInput/NumberInput';
export { type OTPInputSlot } from './components/OTPInput/OTPInput';
export { type PaginationSlot } from './components/Pagination/Pagination';
export { type PasswordInputSlot } from './components/PasswordInput/PasswordInput';
export { type ProgressSlot } from './components/Progress/Progress';
export { type RadioGroupSlot, type RadioItemSlot } from './components/RadioGroup/RadioGroup';
export { type RatingSlot } from './components/Rating/Rating';
export {
  type ResizableHandleSlot,
  type ResizablePanelSlot,
  type ResizablePanelGroupSlot,
} from './components/Resizable/Resizable';
export { type ScrollAreaSlot } from './components/ScrollArea/ScrollArea';
export { type ScrollToTopSlot } from './components/ScrollToTop/ScrollToTop';
export { type SearchInputSlot } from './components/SearchInput/SearchInput';
export { type SelectSlot } from './components/Select/Select';
export { type SeparatorSlot } from './components/Separator/Separator';
export { type SheetSlot } from './components/Sheet/Sheet';
export { type TableSlot } from './components/Table/Table';
export { type SliderSlot } from './components/Slider/Slider';
export { type SpinnerSlot } from './components/Spinner/Spinner';
export { type StepperSlot } from './components/Stepper/Stepper';
export { type SwitchSlot } from './components/Switch/Switch';
export { type TabsSlot, type TabsListSlot, type TabsTriggerSlot, type TabsContentSlot } from './components/Tabs/Tabs';
export { type TagsInputSlot } from './components/TagsInput/TagsInput';
export { type TextareaSlot } from './components/Textarea/Textarea';
export { type TimelineSlot } from './components/Timeline/Timeline';
export { type ToastSlot, type ToastViewportSlot } from './components/Toast/Toast';
export { type ToggleGroupSlot, type ToggleGroupItemSlot } from './components/ToggleGroup/ToggleGroup';
export { type TooltipSlot } from './components/Tooltip/Tooltip';
export { type TreeViewSlot } from './components/TreeView/TreeView';
