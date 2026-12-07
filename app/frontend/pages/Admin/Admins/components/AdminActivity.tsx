import { type ParseKeys } from "i18next";
import { History } from "lucide-react";
import { useTranslation } from "react-i18next";

import { activityWhen } from "@/lib/activity/activityWhen";

import { type AdminActivityEvent } from "../Index.types";

export default function AdminActivity({
  events,
}: {
  events: AdminActivityEvent[];
}) {
  const { t } = useTranslation();
  const now = new Date();
  const labels = {
    today: t("shared.timeline.today"),
    yesterday: t("shared.timeline.yesterday"),
  };

  return (
    <section className="mt-4 border-t border-line pt-4">
      <h3 className="mb-3 font-mono text-xs font-medium tracking-wide text-fg-subtle uppercase">
        {t("admin.admins.index.activityTitle")}
      </h3>
      {events.length === 0 ? (
        <p className="text-sm text-fg-muted">
          {t("admin.admins.index.activityEmpty")}
        </p>
      ) : (
        <ol className="space-y-3">
          {events.map((event) => (
            <li key={event.id} className="flex items-start gap-3">
              <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent-text">
                <History className="size-3.5" aria-hidden="true" />
              </span>
              <div className="min-w-0 text-sm">
                <p className="text-fg">
                  {t(
                    `admin.auditEvents.types.${event.event_type}` as ParseKeys,
                  )}
                </p>
                <time
                  dateTime={event.happened_at}
                  className="font-mono text-xs text-fg-subtle"
                >
                  {activityWhen(event.happened_at, now, labels)}
                </time>
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
