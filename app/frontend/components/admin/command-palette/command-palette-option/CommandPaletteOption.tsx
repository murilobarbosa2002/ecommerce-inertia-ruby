import { type CommandPaletteOptionProps } from "./CommandPaletteOption.types";
import { commandPaletteOption } from "./CommandPaletteOption.variants";

export default function CommandPaletteOption({
  id,
  label,
  hint,
  icon: Icon,
  selected,
  onActivate,
  onRun,
}: CommandPaletteOptionProps) {
  const slots = commandPaletteOption();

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
      className={slots.root()}
    >
      <Icon className="size-[15px] shrink-0" aria-hidden="true" />
      <span className={slots.label()}>{label}</span>
      {hint ? <span className={slots.hint()}>{hint}</span> : null}
    </div>
  );
}
