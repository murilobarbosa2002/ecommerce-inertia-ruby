import { type CommandPaletteOptionProps } from "./CommandPaletteOption.types";
import { commandPaletteOption } from "./CommandPaletteOption.variants";

export default function CommandPaletteOption({
  id,
  label,
  icon: Icon,
  selected,
  onActivate,
  onRun,
}: CommandPaletteOptionProps) {
  return (
    // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/interactive-supports-focus -- padrão combobox: o foco fica no campo (aria-activedescendant) e o teclado é tratado nele
    <div
      id={id}
      role="option"
      aria-selected={selected}
      onMouseMove={() => {
        if (!selected) onActivate();
      }}
      onClick={onRun}
      className={commandPaletteOption()}
    >
      <Icon className="size-[15px] shrink-0" aria-hidden="true" />
      {label}
    </div>
  );
}
