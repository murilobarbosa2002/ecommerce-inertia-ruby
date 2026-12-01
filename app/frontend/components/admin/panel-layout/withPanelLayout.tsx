import { type ParseKeys } from "i18next";

import PanelLayout from "./PanelLayout";

export default function withPanelLayout(titleKey: ParseKeys) {
  return [PanelLayout, { titleKey }] as const;
}
