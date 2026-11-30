import AvatarEntry from "./entries/components/AvatarEntry";
import BadgeEntry from "./entries/components/BadgeEntry";
import BannerEntry from "./entries/components/BannerEntry";
import ButtonEntry from "./entries/components/ButtonEntry";
import CardEntry from "./entries/components/CardEntry";
import CheckboxEntry from "./entries/components/CheckboxEntry";
import EmptyStateEntry from "./entries/components/EmptyStateEntry";
import FieldEntry from "./entries/components/FieldEntry";
import FormFieldEntry from "./entries/components/FormFieldEntry";
import LinkEntry from "./entries/components/LinkEntry";
import SelectEntry from "./entries/components/SelectEntry";
import SeparatorEntry from "./entries/components/SeparatorEntry";
import SkeletonEntry from "./entries/components/SkeletonEntry";
import TabsEntry from "./entries/components/TabsEntry";
import ColorTokensEntry from "./entries/tokens/ColorTokensEntry";
import RadiiShadowsEntry from "./entries/tokens/RadiiShadowsEntry";
import TypographyEntry from "./entries/tokens/TypographyEntry";
import { type DesignSystemEntry, type DesignSystemGroup } from "./types";

export const designSystemGroups: DesignSystemGroup[] = ["tokens", "components"];

export const designSystemEntries: DesignSystemEntry[] = [
  {
    id: "colors",
    group: "tokens",
    titleKey: "admin.designSystem.entries.colors.title",
    descriptionKey: "admin.designSystem.entries.colors.description",
    component: ColorTokensEntry,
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
    id: "form-field",
    group: "components",
    titleKey: "admin.designSystem.entries.formField.title",
    descriptionKey: "admin.designSystem.entries.formField.description",
    component: FormFieldEntry,
  },
  {
    id: "checkbox",
    group: "components",
    titleKey: "admin.designSystem.entries.checkbox.title",
    descriptionKey: "admin.designSystem.entries.checkbox.description",
    component: CheckboxEntry,
  },
  {
    id: "select",
    group: "components",
    titleKey: "admin.designSystem.entries.select.title",
    descriptionKey: "admin.designSystem.entries.select.description",
    component: SelectEntry,
  },
  {
    id: "tabs",
    group: "components",
    titleKey: "admin.designSystem.entries.tabs.title",
    descriptionKey: "admin.designSystem.entries.tabs.description",
    component: TabsEntry,
  },
];
