import GlowSurface from "@/components/motion/GlowSurface";
import Odometer from "@/components/motion/Odometer";
import Sparkline from "@/components/motion/Sparkline";
import TiltSurface from "@/components/motion/TiltSurface";
import Card from "@/components/shared/card/Card";
import Skeleton from "@/components/shared/skeleton/Skeleton";

import { type StatCardProps } from "./StatCard.types";

const deltaTone = {
  positive: "text-success-text",
  negative: "text-danger-text",
  neutral: "text-fg-muted",
} as const;

export default function StatCard({
  icon: Icon,
  label,
  value,
  emptyLabel,
  loading = false,
  error,
  delta,
  trend,
}: StatCardProps) {
  return (
    <TiltSurface>
      <GlowSurface className="rounded-card">
        <Card aria-busy={loading || undefined} className="space-y-2">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-fg-muted">{label}</p>
            <div className="flex size-8 shrink-0 items-center justify-center rounded-control bg-accent-soft text-accent-text">
              <Icon className="size-4" aria-hidden="true" />
            </div>
          </div>

          {loading ? (
            <Skeleton className="h-8 w-16" />
          ) : error ? (
            <p role="alert" className="text-sm text-danger-text">
              {error}
            </p>
          ) : value === null ? (
            <p className="font-mono text-3xl font-medium text-fg-subtle">
              <span aria-hidden="true">—</span>
              {emptyLabel && <span className="sr-only">{emptyLabel}</span>}
            </p>
          ) : (
            <Odometer
              value={value}
              className="block font-mono text-3xl font-medium tracking-tight text-fg"
            />
          )}

          {delta && !loading && !error && (
            <p
              data-stat-delta={delta.tone}
              className={`font-mono text-xs ${deltaTone[delta.tone]}`}
            >
              {delta.label}
            </p>
          )}

          {trend && !loading && !error && (
            <Sparkline
              values={trend.values}
              label={trend.label}
              tone={trend.tone}
            />
          )}
        </Card>
      </GlowSurface>
    </TiltSurface>
  );
}
