import { type CommandPaletteBodyOption } from "../command-palette-body/CommandPaletteBody.types";

export interface CommandPaletteGroupProps {
  headingId: string;
  heading: string;
  options: CommandPaletteBodyOption[];
}
