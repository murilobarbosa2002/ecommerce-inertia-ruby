export type CursorTarget = "default" | "hot" | "text";

export interface CursorPoint {
  x: number;
  y: number;
}

// Fração do caminho que o anel percorre por quadro: o atraso que dá a
// sensação de inércia. Com movimento reduzido o anel acompanha direto (1).
export const RING_INERTIA = 0.2;

// Distância (px) abaixo da qual o anel é considerado parado: o laço de
// animação para de pedir quadros.
const SETTLED_DISTANCE = 0.1;

export const CLICKABLE_SELECTOR = [
  "a[href]",
  "button",
  "summary",
  "select",
  "label[for]",
  "[role='button']",
  "[role='tab']",
  "[role='radio']",
  "[role='checkbox']",
  "[role='switch']",
  "[role='menuitem']",
  "[role='option']",
  "[data-clickable]",
].join(",");

export const TEXT_FIELD_SELECTOR = [
  "input:not([type='checkbox']):not([type='radio']):not([type='button']):not([type='submit']):not([type='reset'])",
  "textarea",
  "[contenteditable]:not([contenteditable='false'])",
].join(",");

const DISABLED_SELECTOR = ":disabled,[aria-disabled='true']";

// Campo de texto vence clicável (um input dentro de um label continua sendo
// campo); clicável desabilitado não acende o anel.
export function cursorTargetFor(element: Element | null): CursorTarget {
  if (!element) return "default";
  if (element.closest(TEXT_FIELD_SELECTOR)) return "text";

  const clickable = element.closest(CLICKABLE_SELECTOR);
  if (clickable && !clickable.matches(DISABLED_SELECTOR)) return "hot";

  return "default";
}

export function ringStep(
  ring: CursorPoint,
  target: CursorPoint,
  inertia: number,
): { point: CursorPoint; settled: boolean } {
  const x = ring.x + (target.x - ring.x) * inertia;
  const y = ring.y + (target.y - ring.y) * inertia;
  const settled =
    Math.abs(target.x - x) < SETTLED_DISTANCE &&
    Math.abs(target.y - y) < SETTLED_DISTANCE;

  return settled
    ? { point: { x: target.x, y: target.y }, settled: true }
    : { point: { x, y }, settled: false };
}
