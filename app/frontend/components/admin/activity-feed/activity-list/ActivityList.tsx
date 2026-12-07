import { useTranslation } from "react-i18next";

import { activityWhen, splitActor } from "@/lib/activity/activityWhen";

import { type ActivityListProps } from "./ActivityList.types";

export default function ActivityList({
  items,
  now = new Date(),
}: ActivityListProps) {
  const { t } = useTranslation();
  const labels = {
    today: t("shared.timeline.today"),
    yesterday: t("shared.timeline.yesterday"),
  };

  return (
    <ol className="px-4 pt-1.5 pb-3">
      {items.map((item) => {
        const Icon = item.icon;
        const parts = splitActor(item.description);

        return (
          <li
            key={item.id}
            className="relative flex gap-3 py-2.5 not-last:before:absolute not-last:before:top-[34px] not-last:before:-bottom-1 not-last:before:left-[11px] not-last:before:w-px not-last:before:bg-line not-last:before:content-['']"
          >
            <div
              className={`grid size-[30px] shrink-0 place-items-center rounded-full ${item.tone}`}
            >
              <Icon className="size-[13px]" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <p className="text-sm wrap-anywhere text-fg">
                {parts ? (
                  <>
                    <b className="font-medium">{parts.actor}</b> {parts.rest}
                  </>
                ) : (
                  item.description
                )}
              </p>
              <time
                dateTime={item.happenedAt}
                className="font-mono text-xs text-fg-subtle"
              >
                {activityWhen(item.happenedAt, now, labels)}
              </time>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
