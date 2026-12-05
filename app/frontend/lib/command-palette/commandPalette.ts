import { type ParseKeys } from "i18next";
import { type LucideIcon } from "lucide-react";

import { ACTION_ORDER, GO_TO_ORDER } from "@/config/commandPalette";
import { type QuickAction } from "@/lib/quick-actions/quickActions.types";

export type PaletteGroup = "go" | "actions";

export type PaletteCommand =
  { type: "visit"; href: string } | { type: "toggleTheme" };

export interface PaletteItem {
  id: string;
  group: PaletteGroup;
  labelKey: ParseKeys;
  icon: LucideIcon;
  command: PaletteCommand;
}

export interface PaletteThemeItem {
  labelKey: ParseKeys;
  icon: LucideIcon;
}

function toItem(action: QuickAction, group: PaletteGroup): PaletteItem {
  return {
    id: action.key,
    group,
    labelKey: action.labelKey,
    icon: action.icon,
    command: { type: "visit", href: action.href() },
  };
}

// Os itens que a conta pode usar: só páginas e ações cuja permissão a conta
// tem (nenhum item aparece para quem não pode abrir a página), na ordem da
// configuração, e por fim a troca de tema, que não exige permissão.
export function buildPaletteItems(
  actions: QuickAction[],
  permissions: string[],
  theme: PaletteThemeItem,
): PaletteItem[] {
  const allowed = actions.filter(
    (action) => !action.permission || permissions.includes(action.permission),
  );
  const byKey = new Map(allowed.map((action) => [action.key, action]));
  const pick = (keys: readonly string[], group: PaletteGroup) =>
    keys.flatMap((key) => {
      const action = byKey.get(key);

      return action ? [toItem(action, group)] : [];
    });

  return [
    ...pick(GO_TO_ORDER, "go"),
    ...pick(ACTION_ORDER, "actions"),
    {
      id: "toggle_theme",
      group: "actions",
      labelKey: theme.labelKey,
      icon: theme.icon,
      command: { type: "toggleTheme" },
    },
  ];
}

// Sem acento e sem diferença de maiúscula: "configuracoes" acha "Configurações".
export function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

// Todas as palavras da busca precisam aparecer no texto do item.
export function matchesQuery(label: string, query: string): boolean {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const text = normalizeSearch(label);

  return words.every((word) => text.includes(word));
}

// Próximo item ativo: dá a volta nas pontas; sem itens, não há ativo.
export function moveActive(
  current: number,
  count: number,
  direction: "next" | "previous" | "first" | "last",
): number {
  if (count === 0) return -1;
  if (direction === "first") return 0;
  if (direction === "last") return count - 1;
  if (direction === "next") return (current + 1) % count;

  return (current - 1 + count) % count;
}
