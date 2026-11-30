import { type KeyboardEvent, type MouseEvent } from "react";

const INTERACTIVE =
  "button, a, input, select, textarea, label, [role='menuitem'], [role='checkbox'], [role='switch'], [data-row-ignore]";

// Um clique na linha só abre o detalhe quando nasce no próprio DOM da linha e
// não num controle dentro dela (ação da linha, link, campo). Menus abertos
// por uma ação da linha vivem num portal: o React ainda propaga o clique deles
// para a linha, mas o alvo não é descendente dela no DOM, e por isso é
// ignorado aqui.
export function isRowActivation(event: MouseEvent<HTMLElement>): boolean {
  const row = event.currentTarget;
  const target = event.target;
  if (!(target instanceof Element) || !row.contains(target)) return false;

  const control = target.closest(INTERACTIVE);
  return control === null || !row.contains(control);
}

// Enter e espaço na própria linha focada (não num controle dentro dela).
export function isRowKeyActivation(event: KeyboardEvent<HTMLElement>): boolean {
  return (
    event.target === event.currentTarget &&
    (event.key === "Enter" || event.key === " ")
  );
}
