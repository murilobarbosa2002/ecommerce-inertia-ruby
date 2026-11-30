import { motion, useReducedMotion } from "motion/react";
import {
  type KeyboardEventHandler,
  type MouseEventHandler,
  type ReactNode,
} from "react";

type StaggerItemElement = "div" | "li" | "tr";

const DISTANCE = 12;
const BLUR_DISTANCE = 14;

export type StaggerItemEffect = "rise" | "blur";

// Filho de StaggerGroup — cada item precisa das próprias `variants`
// ("hidden"/"show") pra herdar o estágio do pai via Framer Motion
// (propagação de variant por nome, não por valor), nunca a animação
// completa escrita de novo em cada lugar que usa. Props explícitas (não
// HTMLMotionProps), mesmo racional do StaggerGroup.
export default function StaggerItem({
  as = "div",
  duration,
  effect = "rise",
  className,
  children,
  tabIndex,
  onClick,
  onKeyDown,
  attributes,
}: {
  as?: StaggerItemElement;
  duration?: number;
  effect?: StaggerItemEffect;
  className?: string;
  children?: ReactNode;
  tabIndex?: number;
  onClick?: MouseEventHandler<HTMLElement>;
  onKeyDown?: KeyboardEventHandler<HTMLElement>;
  attributes?: Record<
    `aria-${string}` | `data-${string}`,
    string | boolean | undefined
  >;
}) {
  const shouldReduceMotion = useReducedMotion();
  const Component = motion[as];
  const blur = effect === "blur";
  const offset = shouldReduceMotion ? 0 : blur ? BLUR_DISTANCE : DISTANCE;
  const resolvedDuration = duration ?? (blur ? 0.65 : 0.3);
  const easing: [number, number, number, number] = blur
    ? [0.2, 0.8, 0.2, 1]
    : [0.16, 1, 0.3, 1];
  const hidden =
    blur && !shouldReduceMotion
      ? { opacity: 0, y: offset, scale: 0.985, filter: "blur(8px)" }
      : { opacity: 0, y: offset };
  const show =
    blur && !shouldReduceMotion
      ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
      : { opacity: 1, y: 0 };

  return (
    <Component
      className={className}
      tabIndex={tabIndex}
      onClick={onClick}
      onKeyDown={onKeyDown}
      {...attributes}
      variants={{
        hidden,
        show: {
          ...show,
          transition: {
            duration: shouldReduceMotion ? 0 : resolvedDuration,
            ease: easing,
          },
        },
      }}
    >
      {children}
    </Component>
  );
}
