import { useRef } from "react";
import { RadioGroup } from "radix-ui";

import useSlidingIndicator from "@/hooks/useSlidingIndicator";

import { type SegmentedControlProps } from "./SegmentedControl.types";
import {
  segmentedItem,
  segmentedRoot,
  segmentedThumb,
} from "./SegmentedControl.variants";

// Controle segmentado para períodos e modos: um RadioGroup do radix-ui (setas
// movem e marcam a opção, um só item na ordem de Tab) com um polegar que
// desliza até a opção marcada.
export default function SegmentedControl({
  label,
  options,
  className,
  ...props
}: SegmentedControlProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  useSlidingIndicator(
    rootRef,
    thumbRef,
    '[role="radio"][data-state="checked"]',
    { matchHeight: true },
  );

  return (
    <RadioGroup.Root
      ref={rootRef}
      aria-label={label}
      orientation="horizontal"
      className={segmentedRoot({ className })}
      {...props}
    >
      <span
        ref={thumbRef}
        aria-hidden="true"
        data-segmented-thumb=""
        className={segmentedThumb()}
      />
      {options.map((option) => (
        <RadioGroup.Item
          key={option.value}
          value={option.value}
          className={segmentedItem()}
        >
          {option.label}
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}
