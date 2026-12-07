export function localTimestamp(
  date: string,
  time: string,
  fallbackTime: string,
): string {
  if (!date) return "";

  const instant = new Date(`${date}T${time || fallbackTime}`);

  return Number.isNaN(instant.getTime()) ? "" : instant.toISOString();
}
