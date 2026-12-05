import { type LucideIcon } from "lucide-react";

export interface CommandPaletteBodyProps {
  onClose: () => void;
}

export interface CommandPaletteBodyOption {
  id: string;
  label: string;
  icon: LucideIcon;
  selected: boolean;
  onActivate: () => void;
  onRun: () => void;
}

export interface CommandPaletteBodyGroup {
  key: string;
  headingId: string;
  heading: string;
  options: CommandPaletteBodyOption[];
}
