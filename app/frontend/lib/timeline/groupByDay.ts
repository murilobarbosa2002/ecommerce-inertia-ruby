export interface DayGroup<Item> {
  key: string;
  date: Date;
  items: Item[];
}

const pad = (value: number) => String(value).padStart(2, "0");

export function dayKey(date: Date): string {
  return `${String(date.getFullYear())}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// Agrupa por dia local, na ordem em que cada dia aparece pela primeira vez:
// quem recebe os eventos já ordenados (do mais recente ao mais antigo) mantém
// essa ordem, e itens de um mesmo dia ficam juntos mesmo se chegarem
// intercalados.
export function groupByDay<Item>(
  items: Item[],
  getIso: (item: Item) => string,
): DayGroup<Item>[] {
  const groups = new Map<string, DayGroup<Item>>();

  for (const item of items) {
    const date = new Date(getIso(item));
    const key = dayKey(date);
    const group = groups.get(key);

    if (group) {
      group.items.push(item);
    } else {
      groups.set(key, { key, date, items: [item] });
    }
  }

  return Array.from(groups.values());
}

export type DayRelation = "today" | "yesterday" | "other";

export function relateToToday(date: Date, now: Date): DayRelation {
  const today = dayKey(now);
  if (dayKey(date) === today) return "today";

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  return dayKey(date) === dayKey(yesterday) ? "yesterday" : "other";
}
