import { useState } from "react";

import { designSystemEntries, designSystemGroups } from "../registry";

export default function useDesignSystemGallery() {
  const [reducedMotion, setReducedMotion] = useState(false);

  const groups = designSystemGroups
    .map((group) => ({
      group,
      entries: designSystemEntries.filter((entry) => entry.group === group),
    }))
    .filter(({ entries }) => entries.length > 0);

  return { reducedMotion, setReducedMotion, groups };
}
