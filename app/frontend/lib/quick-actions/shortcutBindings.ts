import { type QuickAction } from "./quickActions.types";

export type ShortcutBindings = Record<string, string>;

// Uma letra minúscula ou um dígito: o formato que o backend aceita
// (Admin::SHORTCUT_SEQUENCE_FORMAT).
const KEY_PATTERN = /^[a-z0-9]$/;

export function isValidShortcutKey(key: string): boolean {
  return KEY_PATTERN.test(key);
}

export function sequencePrefix(action: QuickAction): "g" | "n" {
  return action.kind === "new" ? "n" : "g";
}

// "g a": o prefixo da página mais a tecla.
export function buildSequence(action: QuickAction, key: string): string {
  return `${sequencePrefix(action)} ${key}`;
}

// A tecla (sem o prefixo) de uma sequência salva; "" quando não há.
export function keyOfSequence(sequence: string | undefined): string {
  return sequence?.length === 3 ? sequence.slice(2) : "";
}

// "g a" vira "G A", para mostrar num selo de tecla.
export function formatSequence(sequence: string): string {
  return sequence.toUpperCase();
}

// A sequência de cada página: a salva pela pessoa (inclusive "" = sem tecla)
// ou a padrão do catálogo, para a página que nunca foi configurada.
export function effectiveBindings(
  actions: QuickAction[],
  saved: ShortcutBindings,
): ShortcutBindings {
  const bindings: ShortcutBindings = {};
  for (const action of actions) {
    bindings[action.key] =
      action.key in saved
        ? saved[action.key]
        : buildSequence(action, action.defaultKey);
  }

  return bindings;
}

// Chaves das páginas que dividem a mesma sequência entre as páginas
// escolhidas; página sem tecla nunca conflita.
export function conflictingKeys(
  actions: QuickAction[],
  letters: Record<string, string>,
): string[] {
  const owners = new Map<string, string[]>();
  for (const action of actions) {
    const letter = letters[action.key] ?? "";
    if (letter === "") continue;
    const sequence = buildSequence(action, letter);
    owners.set(sequence, [...(owners.get(sequence) ?? []), action.key]);
  }

  return [...owners.values()].filter((keys) => keys.length > 1).flat();
}

// Páginas fixadas no card: as escolhidas pela conta ou, enquanto ela não
// escolheu nenhuma, as padrão do catálogo.
export function pinnedKeys(
  allowed: QuickAction[],
  quickActionKeys: string[],
): string[] {
  return quickActionKeys.length > 0
    ? quickActionKeys
    : allowed.filter((action) => action.defaultPinned).map((a) => a.key);
}
