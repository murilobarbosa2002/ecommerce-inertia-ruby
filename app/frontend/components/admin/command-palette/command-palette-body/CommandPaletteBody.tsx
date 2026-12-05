import { useTranslation } from "react-i18next";

import CommandPaletteGroup from "../command-palette-group/CommandPaletteGroup";
import { type CommandPaletteBodyProps } from "./CommandPaletteBody.types";
import { commandPaletteBody } from "./CommandPaletteBody.variants";
import useCommandPaletteBody from "./useCommandPaletteBody";

export default function CommandPaletteBody(props: CommandPaletteBodyProps) {
  const { t } = useTranslation();
  const slots = commandPaletteBody();
  const palette = useCommandPaletteBody(props);

  return (
    <>
      <input
        role="combobox"
        aria-expanded="true"
        aria-controls={palette.listId}
        aria-activedescendant={palette.activeId}
        aria-autocomplete="list"
        aria-label={t("shared.commandPalette.label")}
        autoComplete="off"
        spellCheck={false}
        value={palette.query}
        placeholder={t("shared.commandPalette.placeholder")}
        onChange={(event) => {
          palette.changeQuery(event.target.value);
        }}
        onKeyDown={palette.onKeyDown}
        className={slots.input()}
      />
      <div role="status" className="sr-only">
        {palette.resultCount === 0
          ? t("shared.commandPalette.empty")
          : t("shared.commandPalette.results", { count: palette.resultCount })}
      </div>
      <div
        id={palette.listId}
        role="listbox"
        aria-label={t("shared.commandPalette.label")}
        className={slots.list()}
      >
        {palette.resultCount === 0 ? (
          <p aria-hidden="true" className={slots.empty()}>
            {t("shared.commandPalette.empty")}
          </p>
        ) : null}
        {palette.groups.map((group) => (
          <CommandPaletteGroup
            key={group.key}
            headingId={group.headingId}
            heading={group.heading}
            options={group.options}
          />
        ))}
      </div>
    </>
  );
}
