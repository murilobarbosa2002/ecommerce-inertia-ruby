import { useRef, useState } from "react";

type RowKey = string | number;

// Estado de qual linha tem o Drawer de detalhe aberto (DataTable) — guarda a
// chave, não a linha em si, pra sobreviver a um reload que troca a
// identidade dos objetos de rows sem fechar o Drawer à toa (docs/adr/0029).
// Guarda também o elemento que abriu o Drawer (a linha da tabela ou o cartão
// do celular): o Radix só devolve o foco a um Dialog.Trigger, e aqui não há
// um, então sem isso o foco caía no <body> ao fechar
// (docs/bugs/accessibility.md).
//
// Modo controlado (opcional): quem usa passa `selectedKey` (ex. um
// parâmetro da URL devolvido pelo servidor) e `onSelectedKeyChange`. O
// Drawer abre e fecha na hora (estado local) e avisa quem usa; quando
// `selectedKey` muda por fora (ex. o "voltar" do navegador), o estado local
// acompanha.
export default function useRowDrawer<Row>(
  rows: Row[],
  getRowKey: (row: Row) => RowKey,
  controlled?: {
    selectedKey: RowKey | null | undefined;
    onSelectedKeyChange: (key: RowKey | null) => void;
  },
) {
  const [openRowKey, setOpenRowKey] = useState<RowKey | null>(
    controlled?.selectedKey ?? null,
  );
  const [lastSelectedKey, setLastSelectedKey] = useState(
    controlled?.selectedKey,
  );
  const openerRef = useRef<HTMLElement | null>(null);

  if (controlled && controlled.selectedKey !== lastSelectedKey) {
    setLastSelectedKey(controlled.selectedKey);
    setOpenRowKey(controlled.selectedKey ?? null);
  }

  const openRow = rows.find((row) => getRowKey(row) === openRowKey) ?? null;

  const openDrawer = (row: Row, opener?: HTMLElement | null) => {
    openerRef.current = opener ?? null;
    const key = getRowKey(row);
    setOpenRowKey(key);
    controlled?.onSelectedKeyChange(key);
  };

  const closeDrawer = () => {
    setOpenRowKey(null);
    controlled?.onSelectedKeyChange(null);
  };

  const restoreFocus = (event: Event) => {
    const opener = openerRef.current;
    if (!opener?.isConnected) return;

    event.preventDefault();
    opener.focus();
  };

  return { openRow, openDrawer, closeDrawer, restoreFocus };
}
