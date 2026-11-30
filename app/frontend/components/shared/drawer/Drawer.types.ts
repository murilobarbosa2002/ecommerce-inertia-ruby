import { type ReactNode } from "react";

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  // ReactNode, não só string — o título costuma vir do mesmo render() de
  // uma coluna da DataTable, que pode compor mais que texto puro.
  title: ReactNode;
  children: ReactNode;
  // Chamado quando o foco volta ao fechar: quem abriu o Drawer sem um
  // Dialog.Trigger (o Radix só devolve o foco a ele) devolve o foco por aqui.
  onCloseAutoFocus?: (event: Event) => void;
}
