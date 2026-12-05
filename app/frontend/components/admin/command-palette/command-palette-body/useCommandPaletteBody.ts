import { router, usePage } from "@inertiajs/react";
import { type LucideIcon, SunMoon } from "lucide-react";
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
import {
  type PaletteRecordGroup,
  recordItems,
} from "@/lib/command-palette/records";
import { type SharedProps } from "@/types";

import {
  type CommandPaletteBodyGroup,
  type CommandPaletteBodyProps,
} from "./CommandPaletteBody.types";
import useCommandPaletteRecords from "./useCommandPaletteRecords";

type EntryGroup = PaletteGroup | PaletteRecordGroup;

interface Entry {
  id: string;
  group: EntryGroup;
  label: string;
  hint?: string;
  icon: LucideIcon;
  run: () => void;
}

const GROUPS: EntryGroup[] = ["go", "actions", "admins", "roles"];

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
  const records = useCommandPaletteRecords(query, permissions);

  const items = useMemo(
    () =>
      buildPaletteItems(quickActions, permissions, {
        labelKey: "shared.commandPalette.toggleTheme",
        icon: SunMoon,
      }),
    [permissions],
  );

  const execute = (command: PaletteItem["command"]) => {
    onClose();
    if (command.type === "visit") {
      router.visit(command.href);
    } else {
      toggleTheme();
    }
  };

  const staticEntries: Entry[] = items
    .filter((item) => matchesQuery(t(item.labelKey), query))
    .map((item) => ({
      id: item.id,
      group: item.group,
      label: t(item.labelKey),
      icon: item.icon,
      run: () => {
        execute(item.command);
      },
    }));
  const recordEntries: Entry[] = recordItems(records.records).map((item) => ({
    id: item.id,
    group: item.group,
    label: item.label,
    hint: item.hint,
    icon: item.icon,
    run: () => {
      execute({ type: "visit", href: item.href });
    },
  }));
  const entries = [...staticEntries, ...recordEntries];

  const flat = GROUPS.flatMap((group) =>
    entries.filter((entry) => entry.group === group),
  );
  const activeIndex =
    flat.length === 0 ? -1 : Math.min(active, flat.length - 1);
  const optionId = (entry: Entry) => `${listId}-${entry.id}`;
  const activeId = activeIndex >= 0 ? optionId(flat[activeIndex]) : undefined;

  useEffect(() => {
    if (activeId) {
      document.getElementById(activeId)?.scrollIntoView({ block: "nearest" });
    }
  }, [activeId]);

  const groups: CommandPaletteBodyGroup[] = GROUPS.map((group) => ({
    key: group,
    headingId: `${listId}-group-${group}`,
    heading: t(`shared.commandPalette.groups.${group}`),
    options: flat
      .filter((entry) => entry.group === group)
      .map((entry) => ({
        id: optionId(entry),
        label: entry.label,
        hint: entry.hint,
        icon: entry.icon,
        selected: flat.indexOf(entry) === activeIndex,
        onActivate: () => {
          setActive(flat.indexOf(entry));
        },
        onRun: entry.run,
      })),
  })).filter((group) => group.options.length > 0);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (isMoveKey(event.key)) {
      event.preventDefault();
      setActive(moveActive(activeIndex, flat.length, MOVES[event.key]));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      flat[activeIndex].run();
    }
  };

  const searching = records.status === "loading";
  const failed = records.status === "error";
  let emptyText: string | null = null;
  if (flat.length === 0 && !failed) {
    emptyText = searching
      ? t("shared.commandPalette.searching")
      : t("shared.commandPalette.empty");
  }
  let statusText: string = t("shared.commandPalette.results", {
    count: flat.length,
  });
  if (failed) statusText = t("shared.commandPalette.searchError");
  else if (searching) statusText = t("shared.commandPalette.searching");
  else if (flat.length === 0) statusText = t("shared.commandPalette.empty");

  return {
    listId,
    query,
    changeQuery: (value: string) => {
      setQuery(value);
      setActive(0);
    },
    activeId,
    statusText,
    emptyText,
    notice: failed ? t("shared.commandPalette.searchError") : null,
    groups,
    onKeyDown,
  };
}
