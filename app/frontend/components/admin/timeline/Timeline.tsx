import { useId } from "react";
import { useTranslation } from "react-i18next";

import EmptyState from "@/components/shared/empty-state/EmptyState";
import { groupByDay, relateToToday } from "@/lib/timeline/groupByDay";

import { type TimelineItem, type TimelineProps } from "./Timeline.types";

const dayFormat = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});
const timeFormat = new Intl.DateTimeFormat("pt-BR", { timeStyle: "short" });

export default function Timeline({
  items,
  emptyTitle,
  emptyDescription,
  emptyAction,
  headingLevel = 3,
  now = new Date(),
}: TimelineProps) {
  const { t } = useTranslation();
  const idPrefix = useId();
  const Heading = `h${String(headingLevel)}` as "h3" | "h4";

  if (items.length === 0) {
    return (
      <EmptyState
        titleAs="h3"
        title={emptyTitle}
        description={emptyDescription}
      >
        {emptyAction}
      </EmptyState>
    );
  }

  const groups = groupByDay(items, (item: TimelineItem) => item.happenedAt);

  return (
    <div className="space-y-5">
      {groups.map((group) => {
        const headingId = `${idPrefix}-${group.key}`;
        const relation = relateToToday(group.date, now);

        return (
          <section key={group.key} aria-labelledby={headingId}>
            <Heading
              id={headingId}
              className="mb-2 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase"
            >
              {relation === "today"
                ? t("shared.timeline.today")
                : relation === "yesterday"
                  ? t("shared.timeline.yesterday")
                  : dayFormat.format(group.date)}
            </Heading>
            <ol className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.id}>
                    <div className="-mx-2 flex items-start gap-3 rounded-control px-2 py-2.5 transition-colors hover:bg-surface-muted">
                      <div
                        className={`flex size-9 shrink-0 items-center justify-center rounded-full ${item.tone}`}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm wrap-anywhere text-fg">
                          {item.content}
                        </p>
                        <div className="mt-0.5 flex items-center gap-2">
                          {item.badge}
                          <time
                            dateTime={item.happenedAt}
                            className="font-mono text-xs text-fg-subtle"
                          >
                            {timeFormat.format(new Date(item.happenedAt))}
                          </time>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}
