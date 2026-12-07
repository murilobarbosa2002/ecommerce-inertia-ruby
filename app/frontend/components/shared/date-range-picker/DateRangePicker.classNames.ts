// Visual do calendário (react-day-picker) com os tokens do painel,
// compartilhado entre o intervalo de datas e o campo de data.
export const dayPickerClassNames = {
  months: "flex",
  month: "relative space-y-2",
  month_caption: "flex h-9 items-center justify-center px-8",
  caption_label: "text-sm font-medium text-fg",
  nav: "absolute inset-x-0 top-0 z-10 flex h-9 items-center justify-between px-1",
  button_previous:
    "inline-flex size-7 items-center justify-center rounded-control text-fg-muted hover:bg-surface-muted hover:text-fg",
  button_next:
    "inline-flex size-7 items-center justify-center rounded-control text-fg-muted hover:bg-surface-muted hover:text-fg",
  chevron: "size-4 fill-current",
  month_grid: "mt-2 w-full table-fixed border-collapse",
  weekday: "p-0 pb-1 text-center text-xs font-normal text-fg-subtle",
  day: "h-9 p-0 text-center text-sm",
  day_button:
    "size-9 rounded-control text-fg transition-colors hover:bg-surface-muted",
  range_start: "rounded-l-control bg-accent text-accent-fg",
  range_end: "rounded-r-control bg-accent text-accent-fg",
  range_middle: "bg-accent-soft text-accent-text",
  selected: "bg-accent text-accent-fg",
  today: "font-semibold text-accent-text",
  outside: "text-fg-subtle opacity-50",
  disabled: "opacity-30",
};
