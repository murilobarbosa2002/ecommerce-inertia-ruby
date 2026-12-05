import { useEffect, useRef } from "react";

import useMediaQuery from "@/hooks/useMediaQuery";
import useMotionDisabled from "@/hooks/useMotionDisabled";
import {
  type CursorPoint,
  cursorTargetFor,
  RING_INERTIA,
  ringStep,
} from "@/lib/motion/cursor";

// Atributo em <html> que esconde o cursor nativo (styles/cursor.css). Só é
// posto depois do primeiro movimento do mouse: se o JavaScript falhar antes
// disso, o cursor nativo continua visível.
export const NATIVE_CURSOR_HIDDEN_ATTRIBUTE = "data-custom-cursor";

export default function CustomCursor() {
  const finePointer = useMediaQuery("(pointer: fine)");
  const forcedColors = useMediaQuery("(forced-colors: active)");
  const motionDisabled = useMotionDisabled();
  const enabled = finePointer && !forcedColors;

  const hostRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const ringElement = ringRef.current;
    const dotElement = dotRef.current;
    if (!enabled || !host || !ringElement || !dotElement) return;

    const root = document.documentElement;
    const inertia = motionDisabled ? 1 : RING_INERTIA;
    let pointer: CursorPoint = { x: 0, y: 0 };
    let ring: CursorPoint = { x: 0, y: 0 };
    let frame = 0;
    let seen = false;

    const place = (element: HTMLElement, point: CursorPoint) => {
      element.style.transform = `translate(${String(point.x)}px, ${String(point.y)}px)`;
    };

    const tick = () => {
      frame = 0;
      const next = ringStep(ring, pointer, inertia);
      ring = next.point;
      place(ringElement, ring);
      if (!next.settled) frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      pointer = { x: event.clientX, y: event.clientY };
      place(dotElement, pointer);
      if (!seen) {
        seen = true;
        ring = pointer;
        place(ringElement, ring);
        root.setAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE, "");
      }
      host.dataset.active = "";
      host.dataset.target = cursorTargetFor(
        event.target instanceof Element ? event.target : null,
      );
      if (frame === 0) frame = requestAnimationFrame(tick);
    };

    const onDown = () => {
      host.dataset.down = "";
    };
    const onUp = () => {
      delete host.dataset.down;
    };
    const onLeave = () => {
      delete host.dataset.active;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    root.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      root.removeEventListener("pointerleave", onLeave);
      if (frame !== 0) cancelAnimationFrame(frame);
      root.removeAttribute(NATIVE_CURSOR_HIDDEN_ATTRIBUTE);
    };
  }, [enabled, motionDisabled]);

  if (!enabled) return null;

  return (
    <div ref={hostRef} aria-hidden="true" data-cursor-host="">
      <div ref={ringRef} data-cursor-ring="" />
      <div ref={dotRef} data-cursor-dot="" />
    </div>
  );
}
