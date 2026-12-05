import { useEffect, useState } from "react";

import {
  EMPTY_RECORDS,
  fetchPaletteRecords,
  type PaletteRecords,
  RECORD_SEARCH_DEBOUNCE_MS,
  shouldSearchRecords,
} from "@/lib/command-palette/records";

export type RecordsStatus = "idle" | "loading" | "done" | "error";

interface RecordsState {
  query: string;
  status: RecordsStatus;
  records: PaletteRecords;
}

const INITIAL: RecordsState = {
  query: "",
  status: "idle",
  records: EMPTY_RECORDS,
};

export default function useCommandPaletteRecords(
  query: string,
  permissions: string[],
): { status: RecordsStatus; records: PaletteRecords } {
  const term = query.trim();
  const enabled = shouldSearchRecords(term, permissions);
  const [state, setState] = useState<RecordsState>(INITIAL);

  useEffect(() => {
    if (!enabled) return;

    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setState({ query: term, status: "loading", records: EMPTY_RECORDS });
      fetchPaletteRecords(term, controller.signal)
        .then((records) => {
          setState({ query: term, status: "done", records });
        })
        .catch(() => {
          if (controller.signal.aborted) return;
          setState({ query: term, status: "error", records: EMPTY_RECORDS });
        });
    }, RECORD_SEARCH_DEBOUNCE_MS);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [term, enabled]);

  if (!enabled) return { status: "idle", records: EMPTY_RECORDS };
  if (state.query !== term) {
    return { status: "loading", records: EMPTY_RECORDS };
  }

  return { status: state.status, records: state.records };
}
