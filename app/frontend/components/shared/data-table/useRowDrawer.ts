import { useRef, useState } from "react";

// Estado de qual linha tem o Drawer de detalhe aberto (DataTable) — guarda a
// chave, não a linha em si, pra sobreviver a um reload que troca a
// identidade dos objetos de rows sem fechar o Drawer à toa (docs/adr/0029).
// Guarda também o elemento que abriu o Drawer (a linha da tabela ou o cartão
// do celular): o Radix só devolve o foco a um Dialog.Trigger, e aqui não há
// um, então sem isso o foco caía no <body> ao fechar
// (docs/bugs/accessibility.md).
export default function useRowDrawer<Row>(
  rows: Row[],
  getRowKey: (row: Row) => string | number,
) {
  const [openRowKey, setOpenRowKey] = useState<string | number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openRow = rows.find((row) => getRowKey(row) === openRowKey) ?? null;

  const openDrawer = (row: Row, opener?: HTMLElement | null) => {
    openerRef.current = opener ?? null;
    setOpenRowKey(getRowKey(row));
  };

  const closeDrawer = () => {
    setOpenRowKey(null);
  };

  const restoreFocus = (event: Event) => {
    const opener = openerRef.current;
    if (!opener?.isConnected) return;

    event.preventDefault();
    opener.focus();
  };

  return { openRow, openDrawer, closeDrawer, restoreFocus };
}
