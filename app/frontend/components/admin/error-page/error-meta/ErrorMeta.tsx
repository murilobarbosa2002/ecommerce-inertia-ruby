import { Check, Copy } from "lucide-react";

import Button from "@/components/shared/button/Button";
import useCopyToClipboard from "@/hooks/useCopyToClipboard";

import { type ErrorPageMeta } from "../ErrorPage.types";
import { errorPage } from "../ErrorPage.variants";

export default function ErrorMeta({ label, value, copy }: ErrorPageMeta) {
  const slots = errorPage();
  const { copied, copy: copyValue } = useCopyToClipboard(value);
  const CopyIcon = copied ? Check : Copy;

  return (
    <p className={slots.meta()}>
      {label}
      <code className={slots.metaValue()}>{value}</code>
      {copy ? (
        <>
          <Button
            type="button"
            intent="ghost"
            size="icon"
            aria-label={copied ? copy.copiedLabel : copy.label}
            onClick={copyValue}
          >
            <CopyIcon className="size-4" aria-hidden="true" />
          </Button>
          <span role="status" className="sr-only">
            {copied ? copy.copiedLabel : ""}
          </span>
        </>
      ) : null}
    </p>
  );
}
