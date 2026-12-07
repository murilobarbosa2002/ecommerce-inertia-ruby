import { type TFunction } from "i18next";

const MINUTE = 60_000;

// "agora", "há 12 min", "há 3 h", "ontem", "há 4 dias", "há 2 semanas" e
// "há 3 meses" a partir de um instante ISO. `now` entra por parâmetro pra o
// teste ser determinístico. Datas no futuro (relógio adiantado) viram "agora".
export default function lastAccessLabel(
  iso: string,
  now: Date,
  t: TFunction,
): string {
  const minutes = Math.floor(
    (now.getTime() - new Date(iso).getTime()) / MINUTE,
  );

  if (minutes < 1) return t("admin.admins.lastAccess.now");
  if (minutes < 60)
    return t("admin.admins.lastAccess.minutes", { count: minutes });

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return t("admin.admins.lastAccess.hours", { count: hours });

  const days = Math.floor(hours / 24);
  if (days === 1) return t("admin.admins.lastAccess.yesterday");
  if (days < 7) return t("admin.admins.lastAccess.days", { count: days });
  if (days < 30) {
    return t("admin.admins.lastAccess.weeks", { count: Math.floor(days / 7) });
  }

  return t("admin.admins.lastAccess.months", { count: Math.floor(days / 30) });
}
