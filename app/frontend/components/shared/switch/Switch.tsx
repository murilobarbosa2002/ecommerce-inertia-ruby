import { Switch as RadixSwitch } from "radix-ui";

import { type SwitchProps } from "./Switch.types";
import { switchRoot, switchThumb } from "./Switch.variants";

export default function Switch({ className, ...props }: SwitchProps) {
  return (
    <RadixSwitch.Root className={switchRoot({ className })} {...props}>
      <RadixSwitch.Thumb className={switchThumb()} />
    </RadixSwitch.Root>
  );
}
