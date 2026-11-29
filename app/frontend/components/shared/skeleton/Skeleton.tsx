import { type SkeletonProps } from "./Skeleton.types";
import { skeleton } from "./Skeleton.variants";

export default function Skeleton({
  className,
  shape,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={skeleton({ shape, className })}
      {...props}
    />
  );
}
