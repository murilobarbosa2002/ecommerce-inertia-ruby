import { useEffect, useRef, useState } from "react";

import {
  findTarget,
  isEditableTarget,
  isModalOpen,
  isPrefix,
  SEQUENCE_TIMEOUT_MS,
  sequenceKey,
  type ShortcutTarget,
} from "@/lib/shortcuts/shortcuts";

// Atalhos em sequência (docs/adr/0055): um prefixo (G ou N) e, em até 1,6s,
// a tecla da página. Devolve o prefixo à espera da segunda tecla, para a dica.
export default function useKeyboardShortcuts(
  targets: ShortcutTarget[],
  onNavigate: (target: ShortcutTarget) => void,
): string | null {
  const [pending, setPending] = useState<string | null>(null);
  const navigate = useRef(onNavigate);

  useEffect(() => {
    navigate.current = onNavigate;
  }, [onNavigate]);

  useEffect(() => {
    if (targets.length === 0) return;

    let prefix: string | null = null;
    let timer = 0;

    const clear = () => {
      prefix = null;
      window.clearTimeout(timer);
      setPending(null);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      const key = sequenceKey(event);
      if (key === null) return;
      if (isEditableTarget(event.target) || isModalOpen(document)) {
        clear();
        return;
      }

      if (prefix !== null) {
        const target = findTarget(targets, prefix, key);
        clear();
        if (target) {
          event.preventDefault();
          navigate.current(target);
        }
        return;
      }

      if (isPrefix(targets, key)) {
        prefix = key;
        setPending(key);
        timer = window.setTimeout(clear, SEQUENCE_TIMEOUT_MS);
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(timer);
      setPending(null);
    };
  }, [targets]);

  return targets.length === 0 ? null : pending;
}
