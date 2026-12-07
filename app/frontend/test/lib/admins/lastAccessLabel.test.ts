import { describe, expect, it } from "vitest";

import lastAccessLabel from "@/lib/admins/lastAccessLabel";

const now = new Date("2026-12-07T12:00:00Z");
const t = ((key: string, options?: { count?: number }) =>
  options?.count === undefined
    ? key
    : `${key}:${String(options.count)}`) as never;

function ago(ms: number) {
  return new Date(now.getTime() - ms).toISOString();
}
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;

describe("lastAccessLabel", () => {
  it.each([
    [0, "admin.admins.lastAccess.now"],
    [-5 * MIN, "admin.admins.lastAccess.now"],
    [30_000, "admin.admins.lastAccess.now"],
    [12 * MIN, "admin.admins.lastAccess.minutes:12"],
    [59 * MIN, "admin.admins.lastAccess.minutes:59"],
    [60 * MIN, "admin.admins.lastAccess.hours:1"],
    [23 * HOUR, "admin.admins.lastAccess.hours:23"],
    [24 * HOUR, "admin.admins.lastAccess.yesterday"],
    [47 * HOUR, "admin.admins.lastAccess.yesterday"],
    [4 * DAY, "admin.admins.lastAccess.days:4"],
    [7 * DAY, "admin.admins.lastAccess.weeks:1"],
    [20 * DAY, "admin.admins.lastAccess.weeks:2"],
    [30 * DAY, "admin.admins.lastAccess.months:1"],
    [95 * DAY, "admin.admins.lastAccess.months:3"],
  ])("%i ms atrás vira %s", (elapsed, expected) => {
    expect(lastAccessLabel(ago(elapsed), now, t)).toBe(expected);
  });
});
