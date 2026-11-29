import { Separator as RadixSeparator } from "radix-ui";

import { type SeparatorProps } from "./Separator.types";
import { separator } from "./Separator.variants";

export default function Separator({
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: SeparatorProps) {
  return (
    <RadixSeparator.Root
      orientation={orientation}
      decorative={decorative}
      className={separator({ orientation, className })}
      {...props}
    />
  );
}
