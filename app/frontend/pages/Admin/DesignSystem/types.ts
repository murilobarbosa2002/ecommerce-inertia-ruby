import { type ParseKeys } from "i18next";
import { type ComponentType } from "react";

export type DesignSystemGroup = "tokens" | "components";

export interface DesignSystemEntry {
  id: string;
  group: DesignSystemGroup;
  titleKey: ParseKeys;
  descriptionKey: ParseKeys;
  component: ComponentType;
}
