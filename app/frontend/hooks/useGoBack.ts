import { router } from "@inertiajs/react";

import { root_path } from "@/routes";

// "Voltar" das páginas de erro: a página anterior do histórico, ou o painel
// quando a pessoa abriu o endereço direto e não há para onde voltar.
export default function useGoBack(): () => void {
  return () => {
    if (window.history.length > 1) {
      window.history.back();
    } else {
      router.visit(root_path());
    }
  };
}
