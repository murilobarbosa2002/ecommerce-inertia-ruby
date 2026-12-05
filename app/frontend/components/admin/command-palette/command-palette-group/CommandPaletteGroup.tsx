import CommandPaletteOption from "../command-palette-option/CommandPaletteOption";
import { type CommandPaletteGroupProps } from "./CommandPaletteGroup.types";
import { commandPaletteGroup } from "./CommandPaletteGroup.variants";

export default function CommandPaletteGroup({
  headingId,
  heading,
  options,
}: CommandPaletteGroupProps) {
  const slots = commandPaletteGroup();

  return (
    <div role="group" aria-labelledby={headingId}>
      <div id={headingId} className={slots.heading()}>
        {heading}
      </div>
      {options.map((option) => (
        <CommandPaletteOption key={option.id} {...option} />
      ))}
    </div>
  );
}
