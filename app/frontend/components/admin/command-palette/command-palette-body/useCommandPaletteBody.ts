import { router, usePage } from "@inertiajs/react";
import { SunMoon } from "lucide-react";
import { type KeyboardEvent, useEffect, useId, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";

import quickActions from "@/config/quickActions";
import useTheme from "@/hooks/useTheme";
import {
  buildPaletteItems,
  matchesQuery,
  moveActive,
  type PaletteGroup,
  type PaletteItem,
} from "@/lib/command-palette/commandPalette";
import { type SharedProps } from "@/types";

import {
  type CommandPaletteBodyGroup,
  type CommandPaletteBodyProps,
} from "./CommandPaletteBody.types";

const GROUPS: PaletteGroup[] = ["go", "actions"];

const MOVES = {
  ArrowDown: "next",
  ArrowUp: "previous",
  Home: "first",
  End: "last",
} as const;

function isMoveKey(key: string): key is keyof typeof MOVES {
  return key in MOVES;
}

export default function useCommandPaletteBody({
  onClose,
}: CommandPaletteBodyProps) {
  const { t } = useTranslation();
  const {
    props: { current_admin_permissions: permissions },
  } = usePage<SharedProps>();
  const { toggleTheme } = useTheme();
  const listId = useId();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const items = useMemo(
    () =>
      buildPaletteItems(quickActions, permissions, {
        labelKey: "shared.commandPalette.toggleTheme",
        icon: SunMoon,
      }),
    [permissions],
  );
  const visible = items.filter((item) => matchesQuery(t(item.labelKey), query));
  const flat = GROUPS.flatMap((group) =>
    visible.filter((item) => item.group === group),
  );
  const activeIndex =
    flat.length === 0 ? -1 : Math.min(active, flat.length - 1);
  const optionId = (item: PaletteItem) => `${listId}-${item.id}`;
  const activeId = activeIndex >= 0 ? optionId(flat[activeIndex]) : undefined;

  useEffect(() => {
    if (activeId) {
      document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeId]);

  const run = (item: PaletteItem) => {
    onClose();
    if (item.command.type === "visit") {
      router.visit(item.command.href);
    } else {
      toggleTheme();
    }
  };

  const groups: CommandPaletteBodyGroup[] = GROUPS.map((group) => ({
    key: group,
    headingId: `${listId}-group-${group}`,
    heading: t(`shared.commandPalette.groups.${group}`),
    options: flat
      .filter((item) => item.group === group)
      .map((item) => ({
        id: optionId(item),
        label: t(item.labelKey),
        icon: item.icon,
        selected: flat.indexOf(item) === activeIndex,
        onActivate: () => {
          setActive(flat.indexOf(item));
        },
        onRun: () => {
          run(item);
        },
      })),
  })).filter((group) => group.options.length > 0);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isMoveKey(event.key)) {
      event.preventDefault();
      setActive(moveActive(activeIndex, flat.length, MOVES[event.key]));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      run(flat[activeIndex]);
    }
  };

  return {
    listId,
    query,
    changeQuery: (value: string) => {
      setQuery(value);
      setActive(0);
    },
    activeId,
    resultCount: flat.length,
    groups,
    onKeyDown,
  };
}
