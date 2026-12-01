import { useEffect, useRef } from "react";

import useIsVisible from "@/hooks/useIsVisible";
import useMotionDisabled from "@/hooks/useMotionDisabled";
import { isHoverPointer } from "@/lib/motion/pointer";
import {
  drawRibbons,
  POINTER_MEMORY_MS,
  type RibbonPointer,
} from "@/lib/motion/ribbons";

export interface LightRibbonsProps {
  className?: string;
}

const MAX_DPR = 2;

export default function LightRibbons({ className }: LightRibbonsProps) {
  const ref = useRef<HTMLCanvasElement>(null);
  const visible = useIsVisible(ref);
  const disabled = useMotionDisabled();

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    let lastMove = Number.NEGATIVE_INFINITY;
    let pointer: RibbonPointer = { x: 0.5, y: 0.5 };
    let frame = 0;

    const isDark = () => document.documentElement.classList.contains("dark");

    const draw = (now: number) => {
      const width = host.clientWidth;
      const height = host.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      if (
        canvas.width !== Math.floor(width * dpr) ||
        canvas.height !== Math.floor(height * dpr)
      ) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const near = now - lastMove < POINTER_MEMORY_MS;
      drawRibbons(
        ctx,
        width,
        height,
        now / 1000,
        isDark(),
        near ? pointer : null,
      );
    };

    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const onMove = (event: PointerEvent) => {
      if (!isHoverPointer(event.pointerType)) return;
      const rect = host.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer = {
        x: (event.clientX - rect.left) / rect.width,
        y: (event.clientY - rect.top) / rect.height,
      };
      lastMove = performance.now();
    };

    host.addEventListener("pointermove", onMove);

    const redraw = () => {
      if (!disabled) return;
      draw(performance.now());
    };
    const themeObserver = new MutationObserver(redraw);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    const resizeObserver = new ResizeObserver(redraw);
    resizeObserver.observe(host);

    if (disabled) draw(performance.now());
    else if (visible) frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      themeObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [disabled, visible]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      data-ribbons={disabled ? "static" : visible ? "running" : "paused"}
      className={`pointer-events-none absolute inset-0 size-full ribbon-mask ${className ?? ""}`}
    />
  );
}
