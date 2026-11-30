export interface FilterOption {
  value: string;
  label: string;
}

export interface FilterPopoverProps {
  label: string;
  options: FilterOption[];
  selected: string[];
  onChange: (next: string[]) => void;
  clearLabel: string;
  // Texto quando não há opção nenhuma a escolher.
  emptyLabel: string;
}
