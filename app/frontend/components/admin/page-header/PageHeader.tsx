import { ArrowLeft } from "lucide-react";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";

import { useBarAction } from "@/components/admin/panel-layout/BarActionContext";
import LightRibbons from "@/components/motion/LightRibbons";
import Link from "@/components/shared/link/Link";

import { type PageHeaderProps } from "./PageHeader.types";
import { pageHeader } from "./PageHeader.variants";

export default function PageHeader({
  title,
  description,
  variant = "list",
  icon: Icon,
  eyebrow,
  action,
  metrics,
  tabs,
  backHref,
  badge,
}: PageHeaderProps) {
  const { t } = useTranslation();
  const slots = pageHeader({ variant });
  const isForm = variant === "form";
  const isHero = variant === "hero";
  const rootRef = useRef<HTMLElement>(null);
  const actionRef = useRef(action);
  const bar = useBarAction();

  useEffect(() => {
    actionRef.current = action;
  });

  useEffect(() => {
    const root = rootRef.current;
    if (!bar || !root || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        bar.setBarAction({
          node: actionRef.current,
          visible: !entry.isIntersecting && actionRef.current !== undefined,
        });
      },
      { rootMargin: "-60px 0px 0px 0px" },
    );
    observer.observe(root);

    return () => {
      observer.disconnect();
      bar.setBarAction({ node: null, visible: false });
    };
  }, [bar]);

  return (
    <header ref={rootRef} className={slots.root()} data-page-header={variant}>
      <div
        aria-hidden="true"
        data-page-header-aurora=""
        className={`header-aurora ${isHero ? "" : "opacity-40"}`}
      />
      <LightRibbons />
      <div aria-hidden="true" className="grain-overlay" />

      <div className={slots.top()}>
        {isForm && backHref ? (
          <Link
            href={backHref}
            aria-label={t("shared.pageHeader.back")}
            className="icon-tile relative inline-grid size-12 shrink-0 place-items-center rounded-tile text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <ArrowLeft className="size-[22px]" aria-hidden="true" />
          </Link>
        ) : null}
        {!isForm && Icon ? (
          <span
            aria-hidden="true"
            data-page-header-tile=""
            className="icon-tile relative inline-grid size-12 shrink-0 place-items-center rounded-tile text-white"
          >
            <Icon className="size-[22px]" />
          </span>
        ) : null}

        <div className={slots.main()}>
          {eyebrow ? (
            <div className={slots.eyebrow()} data-page-header-eyebrow="">
              <span>{eyebrow.section}</span>
              {eyebrow.context ? (
                <>
                  <i
                    aria-hidden="true"
                    className="size-[3px] rounded-full bg-fg-subtle"
                  />
                  <span className="inline-flex h-5 items-center rounded-full bg-accent-soft px-2 font-mono text-[11.5px] font-normal tracking-normal text-accent-text normal-case">
                    {eyebrow.context}
                  </span>
                </>
              ) : null}
              {eyebrow.meta ? (
                <>
                  <i
                    aria-hidden="true"
                    className="size-[3px] rounded-full bg-fg-subtle"
                  />
                  <span
                    data-page-header-meta=""
                    className="inline-flex min-w-0 items-center gap-1.5"
                  >
                    {eyebrow.meta}
                  </span>
                </>
              ) : null}
            </div>
          ) : null}
          <div className="flex flex-wrap items-center gap-3">
            <h1 className={slots.title()}>{title}</h1>
            {badge}
          </div>
          {description ? (
            <p className={slots.description()}>{description}</p>
          ) : null}
        </div>

        {action ? <div className={slots.actions()}>{action}</div> : null}
      </div>

      {metrics && metrics.length > 0 ? (
        <dl className={slots.metrics()} data-page-header-metrics="">
          {metrics.map((metric) => (
            <div key={metric.label} className={slots.metric()}>
              {metric.live ? (
                <i className="live-dot" aria-hidden="true" />
              ) : null}
              <dt className="order-2">{metric.label}</dt>
              <dd className={`${slots.metricValue()} order-1`}>
                {metric.value}
              </dd>
            </div>
          ))}
        </dl>
      ) : null}

      {tabs ? <div className={slots.tabs()}>{tabs}</div> : null}
    </header>
  );
}
