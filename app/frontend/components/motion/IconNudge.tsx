import { type ReactNode, useEffect, useRef } from "react";

import useMotionDisabled from "@/hooks/useMotionDisabled";
import { isHoverPointer } from "@/lib/motion/pointer";

export interface IconNudgeProps {
  children: ReactNode;
  // Vira true quando o item passa a ser o selecionado (página atual).
  selected?: boolean;
  className?: string;
}

const EASE = "cubic-bezier(0.3, 1.35, 0.5, 1)";

const HOVER = [
  { transform: "scale(1) rotate(0deg)" },
  { transform: "scale(1.28) rotate(-12deg)", offset: 0.35 },
  { transform: "scale(1.1) rotate(8deg)", offset: 0.7 },
  { transform: "scale(1.14) rotate(0deg)" },
];
const LEAVE = [
  { transform: "scale(1.14) rotate(0deg)" },
  { transform: "scale(1) rotate(0deg)" },
];
const PRESS = [
  { transform: "scale(1.14) rotate(0deg)" },
  { transform: "scale(0.78) rotate(0deg)" },
];
const SELECT = [
  { transform: "scale(1) rotate(0deg)" },
  { transform: "scale(1.32) rotate(-14deg)", offset: 0.3 },
  { transform: "scale(0.9) rotate(9deg)", offset: 0.65 },
  { transform: "scale(1) rotate(0deg)" },
];

// Ícone que reage ao item que o contém: ao passar o mouse cresce e balança
// de um lado para o outro (e fica um pouco maior), ao pressionar encolhe, e
// ao virar o item selecionado dá um pulo. Quem escuta é o link/botão mais
// próximo, não só o ícone, e movimento reduzido desliga tudo.
export default function IconNudge({
  children,
  selected = false,
  className,
}: IconNudgeProps) {
  const disabled = useMotionDisabled();
  const ref = useRef<HTMLSpanElement>(null);
  const wasSelected = useRef(selected);

  useEffect(() => {
    const icon = ref.current;
    const host = icon?.closest("a, button");
    if (disabled || !icon || !host || typeof icon.animate !== "function") {
      return undefined;
    }

    let current: Animation | null = null;
    const play = (
      frames: Keyframe[],
      duration: number,
      easing = "ease-out",
      fill: FillMode = "forwards",
    ) => {
      current?.cancel();
      current = icon.animate(frames, { duration, easing, fill });
    };

    const enter = (event: Event) => {
      if (isHoverPointer((event as PointerEvent).pointerType)) {
        play(HOVER, 520, EASE);
      }
    };
    const leave = () => {
      play(LEAVE, 260);
    };
    const down = () => {
      play(PRESS, 110);
    };
    const up = () => {
      play(HOVER, 420, EASE);
    };

    host.addEventListener("pointerenter", enter);
    host.addEventListener("pointerleave", leave);
    host.addEventListener("pointerdown", down);
    host.addEventListener("pointerup", up);

    return () => {
      host.removeEventListener("pointerenter", enter);
      host.removeEventListener("pointerleave", leave);
      host.removeEventListener("pointerdown", down);
      host.removeEventListener("pointerup", up);
      current?.cancel();
    };
  }, [disabled]);

  useEffect(() => {
    const icon = ref.current;
    if (
      selected &&
      !wasSelected.current &&
      !disabled &&
      icon &&
      typeof icon.animate === "function"
    ) {
      icon.animate(SELECT, { duration: 480, easing: EASE });
    }
    wasSelected.current = selected;
  }, [selected, disabled]);

  return (
    <span
      ref={ref}
      data-icon-nudge=""
      className={`inline-flex shrink-0 ${className ?? ""}`.trim()}
    >
      {children}
    </span>
  );
}
