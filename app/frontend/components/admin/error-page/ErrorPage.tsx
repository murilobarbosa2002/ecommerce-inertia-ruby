import { useRef } from "react";

import Parallax from "@/components/motion/Parallax";
import Button from "@/components/shared/button/Button";
import { button } from "@/components/shared/button/Button.variants";
import Link from "@/components/shared/link/Link";
import useAutoFocus from "@/hooks/useAutoFocus";

import ErrorCode from "./error-code/ErrorCode";
import { type ErrorPageAction, type ErrorPageProps } from "./ErrorPage.types";
import { errorPage } from "./ErrorPage.variants";

function ErrorAction({
  action,
  intent,
}: {
  action: ErrorPageAction;
  intent: "primary" | "secondary";
}) {
  if ("href" in action) {
    return (
      <Link href={action.href} className={button({ intent })}>
        {action.label}
      </Link>
    );
  }

  return (
    <Button type="button" intent={intent} onClick={action.onClick}>
      {action.label}
    </Button>
  );
}

export default function ErrorPage({
  code,
  icon: Icon,
  title,
  text,
  meta,
  suggestionsLabel,
  suggestions = [],
  primary,
  secondary,
}: ErrorPageProps) {
  const slots = errorPage();
  const titleRef = useRef<HTMLHeadingElement>(null);
  useAutoFocus(titleRef);

  return (
    <Parallax className={slots.root()}>
      <ErrorCode code={code} />
      <div className={slots.body()}>
        <span className={slots.tile()}>
          <Icon className="size-[22px]" aria-hidden="true" />
        </span>
        <h1 ref={titleRef} tabIndex={-1} className={slots.title()}>
          {title}
        </h1>
        <p className={slots.text()}>{text}</p>
        {meta ? (
          <p className={slots.meta()}>
            {meta.label}
            <code className={slots.metaValue()}>{meta.value}</code>
          </p>
        ) : null}
        {suggestions.length > 0 ? (
          <div className={slots.suggestions()}>
            <span>{suggestionsLabel}</span>
            {suggestions.map((suggestion) => (
              <Link
                key={suggestion.href}
                href={suggestion.href}
                className={slots.suggestionLink()}
              >
                {suggestion.label}
              </Link>
            ))}
          </div>
        ) : null}
        <div className={slots.actions()}>
          {secondary ? (
            <ErrorAction action={secondary} intent="secondary" />
          ) : null}
          <ErrorAction action={primary} intent="primary" />
        </div>
      </div>
    </Parallax>
  );
}
