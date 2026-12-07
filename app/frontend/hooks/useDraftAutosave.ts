import { useEffect, useRef, useState } from "react";
import { router } from "@inertiajs/react";

// Pausa depois da última tecla antes de gravar: digitar de uma vez vira uma
// requisição, não uma por letra.
export const DRAFT_AUTOSAVE_DELAY_MS = 1500;

export type DraftSaveStatus = "idle" | "saving" | "saved";

type Payload = Record<string, string | number | number[]>;

// Grava o rascunho sozinho depois de uma pausa na digitação, enquanto o
// formulário tem alteração não salva (docs/adr/0060 e docs/adr/0062). Atualiza
// só a prop `draft` da página (partial reload), sem recarregar nem perder o
// que está na tela. Serve a qualquer rascunho: quem chama diz as rotas.
export default function useDraftAutosave<V extends Payload>({
  values,
  dirty,
  draftId,
  baseline = null,
  createPath,
  updatePath,
  createExtra,
  runVisit = (visit) => visit(),
}: {
  values: V;
  dirty: boolean;
  draftId: number | null;
  // O que o servidor já tem: igual a isso, não há o que gravar. Sem isso,
  // abrir um rascunho o regravaria na hora (e uma gravação atrasada podia
  // chegar depois de Descartar).
  baseline?: V | null;
  createPath: () => string;
  updatePath: (id: number) => string;
  // Dado só da criação (ex. o alvo da edição).
  createExtra?: Payload;
  // Envolve a requisição do autosave: telas com aviso de "alterações não
  // salvas" passam o `withoutGuard`, para a gravação do próprio rascunho não
  // disparar a pergunta de sair da página.
  runVisit?: <T>(visit: () => T) => T;
}) {
  const [status, setStatus] = useState<DraftSaveStatus>("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastSent = useRef<string | null>(
    baseline ? JSON.stringify(baseline) : null,
  );
  const serialized = JSON.stringify(values);
  const serializedExtra = JSON.stringify(createExtra ?? {});

  useEffect(() => {
    if (!dirty || serialized === lastSent.current) return undefined;

    const payload = JSON.parse(serialized) as V;
    const extra = JSON.parse(serializedExtra) as Payload;

    timer.current = setTimeout(() => {
      lastSent.current = serialized;
      setStatus("saving");
      const options = {
        only: ["draft"],
        preserveState: true,
        preserveScroll: true,
        replace: true,
        onSuccess: () => {
          setStatus("saved");
        },
        onError: () => {
          setStatus("idle");
        },
      };

      runVisit(() => {
        if (draftId === null) {
          router.post(createPath(), { ...payload, ...extra }, options);
        } else {
          router.patch(updatePath(draftId), payload, options);
        }
      });
    }, DRAFT_AUTOSAVE_DELAY_MS);

    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
    // createPath/updatePath são funções de rota estáveis por chamador.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [serialized, serializedExtra, dirty, draftId]);

  return { status };
}
