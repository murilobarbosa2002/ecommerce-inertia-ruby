import { type QuickAction } from "@/lib/quick-actions/quickActions.types";
import {
  effectiveBindings,
  pinnedKeys,
  type ShortcutBindings,
} from "@/lib/quick-actions/shortcutBindings";

// Tempo que a dica fica na tela e que o prefixo (G ou N) espera pela segunda
// tecla antes de ser descartado.
export const SEQUENCE_TIMEOUT_MS = 1600;

export interface ShortcutPreferences {
  enabled: boolean;
  bindings: ShortcutBindings;
  pinnedKeys: string[];
}

export interface ShortcutTarget {
  sequence: string;
  action: QuickAction;
}

// Os atalhos que a conta pode usar agora: só de página fixada, com a
// permissão dela e com tecla. Desativados, nenhum.
export function activeShortcuts(
  actions: QuickAction[],
  permissions: string[],
  preferences: ShortcutPreferences,
): ShortcutTarget[] {
  if (!preferences.enabled) return [];

  const allowed = actions.filter(
    (action) => !action.permission || permissions.includes(action.permission),
  );
  const pinned = pinnedKeys(allowed, preferences.pinnedKeys);
  const bindings = effectiveBindings(allowed, preferences.bindings);

  return allowed
    .filter((action) => pinned.includes(action.key) && bindings[action.key])
    .map((action) => ({ sequence: bindings[action.key], action }));
}

export function isPrefix(targets: ShortcutTarget[], key: string): boolean {
  return targets.some((target) => target.sequence.startsWith(`${key} `));
}

export function findTarget(
  targets: ShortcutTarget[],
  prefix: string,
  key: string,
): ShortcutTarget | undefined {
  return targets.find((target) => target.sequence === `${prefix} ${key}`);
}

export function optionsFor(
  targets: ShortcutTarget[],
  prefix: string,
): ShortcutTarget[] {
  return targets.filter((target) => target.sequence.startsWith(`${prefix} `));
}

const EDITABLE_SELECTOR = [
  "input:not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']):not([type='reset'])",
  "textarea",
  "select",
  "[contenteditable]:not([contenteditable='false'])",
  "[role='textbox']",
  "[role='combobox']",
].join(",");

// Nunca dispara com o foco num campo onde a pessoa digita (WCAG 2.1.4).
export function isEditableTarget(target: EventTarget | null): boolean {
  return (
    target instanceof Element && target.closest(EDITABLE_SELECTOR) !== null
  );
}

// Com um diálogo aberto, navegar para outra página por trás dele confunde.
// Diálogo já fechando (data-state="closed", ainda no DOM só pela animação de
// saída) não conta: senão o atalho some durante esses ~200ms.
export function isModalOpen(doc: Document): boolean {
  return (
    doc.querySelector(
      "[role='dialog']:not([data-state='closed']), [aria-modal='true']:not([data-state='closed'])",
    ) !== null
  );
}

export interface ShortcutKeyEvent {
  key: string;
  ctrlKey: boolean;
  metaKey: boolean;
  altKey: boolean;
  repeat: boolean;
  isComposing: boolean;
  defaultPrevented: boolean;
}

// Tecla que pode fazer parte de uma sequência: um caractere sem modificador,
// sem repetição e sem composição de texto (IME).
export function sequenceKey(event: ShortcutKeyEvent): string | null {
  if (
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    event.repeat ||
    event.isComposing ||
    event.defaultPrevented
  ) {
    return null;
  }
  const key = event.key.toLowerCase();

  return /^[a-z0-9]$/.test(key) ? key : null;
}
