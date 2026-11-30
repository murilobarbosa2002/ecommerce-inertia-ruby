import { useCallback, useEffect, useRef, useState } from "react";

import { type NavigationProgressState } from "./NavigationProgress.types";

export const SHOW_DELAY_MS = 120;
const TICK_MS = 180;
const START_VALUE = 0.12;
const CRAWL_LIMIT = 0.85;
const CRAWL_TARGET = 0.9;
const CRAWL_FACTOR = 0.12;
const HIDE_AFTER_DONE_MS = 320;
const RESET_AFTER_DONE_MS = 700;

const IDLE: NavigationProgressState = { visible: false, value: 0 };

// Controla a barra: só aparece depois de SHOW_DELAY_MS (navegação instantânea
// não pisca), sobe rápido até cerca de 85% e conclui quando a última visita
// termina. Visitas sobrepostas contam como uma só espera.
export default function useNavigationProgress() {
  const [state, setState] = useState<NavigationProgressState>(IDLE);
  const active = useRef(0);
  const delayTimer = useRef<number | undefined>(undefined);
  const crawlTimer = useRef<number | undefined>(undefined);
  const doneTimers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    window.clearTimeout(delayTimer.current);
    window.clearInterval(crawlTimer.current);
    doneTimers.current.forEach((timer) => {
      window.clearTimeout(timer);
    });
    doneTimers.current = [];
  }, []);

  const start = useCallback(() => {
    active.current += 1;
    if (active.current > 1) return;

    clearTimers();
    delayTimer.current = window.setTimeout(() => {
      setState({ visible: true, value: START_VALUE });
      crawlTimer.current = window.setInterval(() => {
        setState((current) =>
          current.value < CRAWL_LIMIT
            ? {
                ...current,
                value:
                  current.value + (CRAWL_TARGET - current.value) * CRAWL_FACTOR,
              }
            : current,
        );
      }, TICK_MS);
    }, SHOW_DELAY_MS);
  }, [clearTimers]);

  const finish = useCallback(() => {
    active.current = Math.max(0, active.current - 1);
    if (active.current > 0) return;

    window.clearTimeout(delayTimer.current);
    window.clearInterval(crawlTimer.current);
    setState((current) =>
      current.visible ? { visible: true, value: 1 } : current,
    );
    doneTimers.current.push(
      window.setTimeout(() => {
        setState((current) => ({ ...current, visible: false }));
      }, HIDE_AFTER_DONE_MS),
      window.setTimeout(() => {
        setState(IDLE);
      }, RESET_AFTER_DONE_MS),
    );
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  return { state, start, finish };
}
