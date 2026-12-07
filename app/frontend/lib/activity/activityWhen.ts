import { relateToToday } from "@/lib/timeline/groupByDay";

const dayFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "short",
});
const timeFormat = new Intl.DateTimeFormat("pt-BR", { timeStyle: "short" });

export function activityWhen(
  iso: string,
  now: Date,
  labels: { today: string; yesterday: string },
): string {
  const date = new Date(iso);
  const relation = relateToToday(date, now);
  const day =
    relation === "today"
      ? labels.today
      : relation === "yesterday"
        ? labels.yesterday
        : dayFormat.format(date).replace(/\./g, "");

  return `${day} · ${timeFormat.format(date)}`;
}

export function splitActor(
  description: string,
): { actor: string; rest: string } | null {
  const match = /^(\S+@\S+)\s(.+)$/.exec(description);

  return match ? { actor: match[1], rest: match[2] } : null;
}
