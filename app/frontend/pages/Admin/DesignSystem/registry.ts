import AvatarEntry from "./entries/components/AvatarEntry";
import BadgeEntry from "./entries/components/BadgeEntry";
import BannerEntry from "./entries/components/BannerEntry";
import ButtonEntry from "./entries/components/ButtonEntry";
import CardEntry from "./entries/components/CardEntry";
import CheckboxEntry from "./entries/components/CheckboxEntry";
import EmptyStateEntry from "./entries/components/EmptyStateEntry";
import FieldEntry from "./entries/components/FieldEntry";
import FilterPopoverEntry from "./entries/components/FilterPopoverEntry";
import FormSectionEntry from "./entries/components/FormSectionEntry";
import PageHeaderEntry from "./entries/components/PageHeaderEntry";
import FormFieldEntry from "./entries/components/FormFieldEntry";
import LinkEntry from "./entries/components/LinkEntry";
import SaveBarEntry from "./entries/components/SaveBarEntry";
import StatCardEntry from "./entries/components/StatCardEntry";
import SegmentedControlEntry from "./entries/components/SegmentedControlEntry";
import SelectEntry from "./entries/components/SelectEntry";
import SeparatorEntry from "./entries/components/SeparatorEntry";
import SkeletonEntry from "./entries/components/SkeletonEntry";
import SwitchEntry from "./entries/components/SwitchEntry";
import TimelineEntry from "./entries/components/TimelineEntry";
import TabsEntry from "./entries/components/TabsEntry";
import DialogEntry from "./entries/components/DialogEntry";
import ConfirmDialogEntry from "./entries/components/ConfirmDialogEntry";
import DrawerEntry from "./entries/components/DrawerEntry";
import DropdownMenuEntry from "./entries/components/DropdownMenuEntry";
import PopoverEntry from "./entries/components/PopoverEntry";
import TooltipEntry from "./entries/components/TooltipEntry";
import ToastEntry from "./entries/components/ToastEntry";
import MultiSelectEntry from "./entries/components/MultiSelectEntry";
import TimeInputEntry from "./entries/components/TimeInputEntry";
import DateFieldEntry from "./entries/components/DateFieldEntry";
import DateRangePickerEntry from "./entries/components/DateRangePickerEntry";
import PasswordGeneratorEntry from "./entries/components/PasswordGeneratorEntry";
import FileDropzoneEntry from "./entries/components/FileDropzoneEntry";
import DataTableEntry from "./entries/components/DataTableEntry";
import GlowSurfaceEntry from "./entries/motion/GlowSurfaceEntry";
import LightRibbonsEntry from "./entries/motion/LightRibbonsEntry";
import MagneticEntry from "./entries/motion/MagneticEntry";
import OdometerEntry from "./entries/motion/OdometerEntry";
import ShineSweepEntry from "./entries/motion/ShineSweepEntry";
import CustomCursorEntry from "./entries/motion/CustomCursorEntry";
import ErrorPageEntry from "./entries/components/ErrorPageEntry";
import CommandPaletteEntry from "./entries/motion/CommandPaletteEntry";
import KeyboardShortcutsEntry from "./entries/motion/KeyboardShortcutsEntry";
import SparklineEntry from "./entries/motion/SparklineEntry";
import StaggerBlurEntry from "./entries/motion/StaggerBlurEntry";
import TiltSurfaceEntry from "./entries/motion/TiltSurfaceEntry";
import BootScreenEntry from "./entries/loading/BootScreenEntry";
import ProgressBarEntry from "./entries/loading/ProgressBarEntry";
import SkeletonLayoutEntry from "./entries/loading/SkeletonLayoutEntry";
import SpinnerEntry from "./entries/loading/SpinnerEntry";
import GlassEntry from "./entries/tokens/GlassEntry";
import ColorTokensEntry from "./entries/tokens/ColorTokensEntry";
import RadiiShadowsEntry from "./entries/tokens/RadiiShadowsEntry";
import TypographyEntry from "./entries/tokens/TypographyEntry";
import { type DesignSystemEntry, type DesignSystemGroup } from "./types";

export const designSystemGroups: DesignSystemGroup[] = [
  "tokens",
  "components",
  "motion",
  "loading",
];

export const designSystemEntries: DesignSystemEntry[] = [
  {
    id: "colors",
    group: "tokens",
    titleKey: "admin.designSystem.entries.colors.title",
    descriptionKey: "admin.designSystem.entries.colors.description",
    component: ColorTokensEntry,
  },
  {
    id: "glass",
    group: "tokens",
    titleKey: "admin.designSystem.entries.glass.title",
    descriptionKey: "admin.designSystem.entries.glass.description",
    component: GlassEntry,
  },
  {
    id: "typography",
    group: "tokens",
    titleKey: "admin.designSystem.entries.typography.title",
    descriptionKey: "admin.designSystem.entries.typography.description",
    component: TypographyEntry,
  },
  {
    id: "radii-shadows",
    group: "tokens",
    titleKey: "admin.designSystem.entries.radiiShadows.title",
    descriptionKey: "admin.designSystem.entries.radiiShadows.description",
    component: RadiiShadowsEntry,
  },
  {
    id: "button",
    group: "components",
    titleKey: "admin.designSystem.entries.button.title",
    descriptionKey: "admin.designSystem.entries.button.description",
    component: ButtonEntry,
  },
  {
    id: "badge",
    group: "components",
    titleKey: "admin.designSystem.entries.badge.title",
    descriptionKey: "admin.designSystem.entries.badge.description",
    component: BadgeEntry,
  },
  {
    id: "banner",
    group: "components",
    titleKey: "admin.designSystem.entries.banner.title",
    descriptionKey: "admin.designSystem.entries.banner.description",
    component: BannerEntry,
  },
  {
    id: "card",
    group: "components",
    titleKey: "admin.designSystem.entries.card.title",
    descriptionKey: "admin.designSystem.entries.card.description",
    component: CardEntry,
  },
  {
    id: "avatar",
    group: "components",
    titleKey: "admin.designSystem.entries.avatar.title",
    descriptionKey: "admin.designSystem.entries.avatar.description",
    component: AvatarEntry,
  },
  {
    id: "skeleton",
    group: "components",
    titleKey: "admin.designSystem.entries.skeleton.title",
    descriptionKey: "admin.designSystem.entries.skeleton.description",
    component: SkeletonEntry,
  },
  {
    id: "separator",
    group: "components",
    titleKey: "admin.designSystem.entries.separator.title",
    descriptionKey: "admin.designSystem.entries.separator.description",
    component: SeparatorEntry,
  },
  {
    id: "empty-state",
    group: "components",
    titleKey: "admin.designSystem.entries.emptyState.title",
    descriptionKey: "admin.designSystem.entries.emptyState.description",
    component: EmptyStateEntry,
  },
  {
    id: "link",
    group: "components",
    titleKey: "admin.designSystem.entries.link.title",
    descriptionKey: "admin.designSystem.entries.link.description",
    component: LinkEntry,
  },
  {
    id: "field",
    group: "components",
    titleKey: "admin.designSystem.entries.field.title",
    descriptionKey: "admin.designSystem.entries.field.description",
    component: FieldEntry,
  },
  {
    id: "filter-popover",
    group: "components",
    titleKey: "admin.designSystem.entries.filterPopover.title",
    descriptionKey: "admin.designSystem.entries.filterPopover.description",
    component: FilterPopoverEntry,
  },
  {
    id: "form-field",
    group: "components",
    titleKey: "admin.designSystem.entries.formField.title",
    descriptionKey: "admin.designSystem.entries.formField.description",
    component: FormFieldEntry,
  },
  {
    id: "page-header",
    group: "components",
    titleKey: "admin.designSystem.entries.pageHeader.title",
    descriptionKey: "admin.designSystem.entries.pageHeader.description",
    component: PageHeaderEntry,
  },
  {
    id: "form-section",
    group: "components",
    titleKey: "admin.designSystem.entries.formSection.title",
    descriptionKey: "admin.designSystem.entries.formSection.description",
    component: FormSectionEntry,
  },
  {
    id: "save-bar",
    group: "components",
    titleKey: "admin.designSystem.entries.saveBar.title",
    descriptionKey: "admin.designSystem.entries.saveBar.description",
    component: SaveBarEntry,
  },
  {
    id: "checkbox",
    group: "components",
    titleKey: "admin.designSystem.entries.checkbox.title",
    descriptionKey: "admin.designSystem.entries.checkbox.description",
    component: CheckboxEntry,
  },
  {
    id: "switch",
    group: "components",
    titleKey: "admin.designSystem.entries.switch.title",
    descriptionKey: "admin.designSystem.entries.switch.description",
    component: SwitchEntry,
  },
  {
    id: "select",
    group: "components",
    titleKey: "admin.designSystem.entries.select.title",
    descriptionKey: "admin.designSystem.entries.select.description",
    component: SelectEntry,
  },
  {
    id: "segmented-control",
    group: "components",
    titleKey: "admin.designSystem.entries.segmentedControl.title",
    descriptionKey: "admin.designSystem.entries.segmentedControl.description",
    component: SegmentedControlEntry,
  },
  {
    id: "stat-card",
    group: "components",
    titleKey: "admin.designSystem.entries.statCard.title",
    descriptionKey: "admin.designSystem.entries.statCard.description",
    component: StatCardEntry,
  },
  {
    id: "timeline",
    group: "components",
    titleKey: "admin.designSystem.entries.timeline.title",
    descriptionKey: "admin.designSystem.entries.timeline.description",
    component: TimelineEntry,
  },
  {
    id: "tabs",
    group: "components",
    titleKey: "admin.designSystem.entries.tabs.title",
    descriptionKey: "admin.designSystem.entries.tabs.description",
    component: TabsEntry,
  },
  {
    id: "dialog",
    group: "components",
    titleKey: "admin.designSystem.entries.dialog.title",
    descriptionKey: "admin.designSystem.entries.dialog.description",
    component: DialogEntry,
  },
  {
    id: "confirm-dialog",
    group: "components",
    titleKey: "admin.designSystem.entries.confirmDialog.title",
    descriptionKey: "admin.designSystem.entries.confirmDialog.description",
    component: ConfirmDialogEntry,
  },
  {
    id: "drawer",
    group: "components",
    titleKey: "admin.designSystem.entries.drawer.title",
    descriptionKey: "admin.designSystem.entries.drawer.description",
    component: DrawerEntry,
  },
  {
    id: "dropdown-menu",
    group: "components",
    titleKey: "admin.designSystem.entries.dropdownMenu.title",
    descriptionKey: "admin.designSystem.entries.dropdownMenu.description",
    component: DropdownMenuEntry,
  },
  {
    id: "popover",
    group: "components",
    titleKey: "admin.designSystem.entries.popover.title",
    descriptionKey: "admin.designSystem.entries.popover.description",
    component: PopoverEntry,
  },
  {
    id: "tooltip",
    group: "components",
    titleKey: "admin.designSystem.entries.tooltip.title",
    descriptionKey: "admin.designSystem.entries.tooltip.description",
    component: TooltipEntry,
  },
  {
    id: "toast",
    group: "components",
    titleKey: "admin.designSystem.entries.toast.title",
    descriptionKey: "admin.designSystem.entries.toast.description",
    component: ToastEntry,
  },
  {
    id: "multi-select",
    group: "components",
    titleKey: "admin.designSystem.entries.multiSelect.title",
    descriptionKey: "admin.designSystem.entries.multiSelect.description",
    component: MultiSelectEntry,
  },
  {
    id: "time-input",
    group: "components",
    titleKey: "admin.designSystem.entries.timeInput.title",
    descriptionKey: "admin.designSystem.entries.timeInput.description",
    component: TimeInputEntry,
  },
  {
    id: "date-range-picker",
    group: "components",
    titleKey: "admin.designSystem.entries.dateRangePicker.title",
    descriptionKey: "admin.designSystem.entries.dateRangePicker.description",
    component: DateRangePickerEntry,
  },
  {
    id: "date-field",
    group: "components",
    titleKey: "admin.designSystem.entries.dateField.title",
    descriptionKey: "admin.designSystem.entries.dateField.description",
    component: DateFieldEntry,
  },
  {
    id: "password-generator",
    group: "components",
    titleKey: "admin.designSystem.entries.passwordGenerator.title",
    descriptionKey: "admin.designSystem.entries.passwordGenerator.description",
    component: PasswordGeneratorEntry,
  },
  {
    id: "file-dropzone",
    group: "components",
    titleKey: "admin.designSystem.entries.fileDropzone.title",
    descriptionKey: "admin.designSystem.entries.fileDropzone.description",
    component: FileDropzoneEntry,
  },
  {
    id: "data-table",
    group: "components",
    titleKey: "admin.designSystem.entries.dataTable.title",
    descriptionKey: "admin.designSystem.entries.dataTable.description",
    component: DataTableEntry,
  },
  {
    id: "glow-surface",
    group: "motion",
    titleKey: "admin.designSystem.entries.glowSurface.title",
    descriptionKey: "admin.designSystem.entries.glowSurface.description",
    component: GlowSurfaceEntry,
  },
  {
    id: "tilt-surface",
    group: "motion",
    titleKey: "admin.designSystem.entries.tiltSurface.title",
    descriptionKey: "admin.designSystem.entries.tiltSurface.description",
    component: TiltSurfaceEntry,
  },
  {
    id: "magnetic",
    group: "motion",
    titleKey: "admin.designSystem.entries.magnetic.title",
    descriptionKey: "admin.designSystem.entries.magnetic.description",
    component: MagneticEntry,
  },
  {
    id: "custom-cursor",
    group: "motion",
    titleKey: "admin.designSystem.entries.customCursor.title",
    descriptionKey: "admin.designSystem.entries.customCursor.description",
    component: CustomCursorEntry,
  },
  {
    id: "error-page",
    group: "components",
    titleKey: "admin.designSystem.entries.errorPage.title",
    descriptionKey: "admin.designSystem.entries.errorPage.description",
    component: ErrorPageEntry,
  },
  {
    id: "command-palette",
    group: "motion",
    titleKey: "admin.designSystem.entries.commandPalette.title",
    descriptionKey: "admin.designSystem.entries.commandPalette.description",
    component: CommandPaletteEntry,
  },
  {
    id: "keyboard-shortcuts",
    group: "motion",
    titleKey: "admin.designSystem.entries.keyboardShortcuts.title",
    descriptionKey: "admin.designSystem.entries.keyboardShortcuts.description",
    component: KeyboardShortcutsEntry,
  },
  {
    id: "shine-sweep",
    group: "motion",
    titleKey: "admin.designSystem.entries.shineSweep.title",
    descriptionKey: "admin.designSystem.entries.shineSweep.description",
    component: ShineSweepEntry,
  },
  {
    id: "odometer",
    group: "motion",
    titleKey: "admin.designSystem.entries.odometer.title",
    descriptionKey: "admin.designSystem.entries.odometer.description",
    component: OdometerEntry,
  },
  {
    id: "sparkline",
    group: "motion",
    titleKey: "admin.designSystem.entries.sparkline.title",
    descriptionKey: "admin.designSystem.entries.sparkline.description",
    component: SparklineEntry,
  },
  {
    id: "light-ribbons",
    group: "motion",
    titleKey: "admin.designSystem.entries.lightRibbons.title",
    descriptionKey: "admin.designSystem.entries.lightRibbons.description",
    component: LightRibbonsEntry,
  },
  {
    id: "stagger-blur",
    group: "motion",
    titleKey: "admin.designSystem.entries.staggerBlur.title",
    descriptionKey: "admin.designSystem.entries.staggerBlur.description",
    component: StaggerBlurEntry,
  },
  {
    id: "spinner",
    group: "loading",
    titleKey: "admin.designSystem.entries.spinner.title",
    descriptionKey: "admin.designSystem.entries.spinner.description",
    component: SpinnerEntry,
  },
  {
    id: "skeleton-layout",
    group: "loading",
    titleKey: "admin.designSystem.entries.skeletonLayout.title",
    descriptionKey: "admin.designSystem.entries.skeletonLayout.description",
    component: SkeletonLayoutEntry,
  },
  {
    id: "progress-bar",
    group: "loading",
    titleKey: "admin.designSystem.entries.progressBar.title",
    descriptionKey: "admin.designSystem.entries.progressBar.description",
    component: ProgressBarEntry,
  },
  {
    id: "boot-screen",
    group: "loading",
    titleKey: "admin.designSystem.entries.bootScreen.title",
    descriptionKey: "admin.designSystem.entries.bootScreen.description",
    component: BootScreenEntry,
  },
];
