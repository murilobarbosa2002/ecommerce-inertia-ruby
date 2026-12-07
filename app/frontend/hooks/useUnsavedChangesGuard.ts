import { useCallback, useEffect, useRef } from "react";
import { router } from "@inertiajs/react";

export default function useUnsavedChangesGuard(
  dirty: boolean,
  message: string,
) {
  const bypassing = useRef(false);

  useEffect(() => {
    if (!dirty) return;

    const removeVisitListener = router.on("before", () => {
      if (bypassing.current) return true;
      return window.confirm(message);
    });
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);

    return () => {
      removeVisitListener();
      window.removeEventListener("beforeunload", onBeforeUnload);
    };
  }, [dirty, message]);

  return useCallback(<T>(visit: () => T): T => {
    bypassing.current = true;
    try {
      return visit();
    } finally {
      bypassing.current = false;
    }
  }, []);
}
