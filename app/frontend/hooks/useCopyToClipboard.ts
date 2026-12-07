import { useEffect, useState } from "react";

const RESET_DELAY_MS = 2000;

export default function useCopyToClipboard(text: string) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;

    const timer = window.setTimeout(() => {
      setCopied(false);
    }, RESET_DELAY_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [copied]);

  const copy = () => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        setCopied(true);
      })
      .catch(() => undefined);
  };

  return { copied, copy };
}
