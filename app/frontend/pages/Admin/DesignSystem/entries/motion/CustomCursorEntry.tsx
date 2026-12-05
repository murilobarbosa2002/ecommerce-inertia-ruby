import { useTranslation } from "react-i18next";

const STATES = [
  { key: "normal", target: "default", down: false },
  { key: "clickable", target: "hot", down: false },
  { key: "pressed", target: "default", down: true },
  { key: "pressedClickable", target: "hot", down: true },
] as const;

const CENTER = "translate(56px, 40px)";

export default function CustomCursorEntry() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col gap-4 p-4">
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-5">
        {STATES.map((state) => (
          <li key={state.key} className="flex flex-col items-center gap-2">
            <div
              aria-hidden="true"
              data-cursor-host=""
              data-preview=""
              data-active=""
              data-target={state.target}
              data-down={state.down ? "" : undefined}
              className="h-20 w-28 rounded-control border border-line bg-surface-muted"
            >
              <div data-cursor-ring="" style={{ transform: CENTER }} />
              <div data-cursor-dot="" style={{ transform: CENTER }} />
            </div>
            <span className="text-center text-xs text-fg-muted">
              {t(`admin.designSystem.demo.cursor.${state.key}`)}
            </span>
          </li>
        ))}
        <li className="flex flex-col items-center gap-2">
          <input
            type="text"
            readOnly
            value={t("admin.designSystem.demo.cursor.textValue")}
            aria-label={t("admin.designSystem.demo.cursor.text")}
            className="h-20 w-28 rounded-control border border-field bg-surface px-2 text-center text-xs text-fg-muted"
          />
          <span className="text-center text-xs text-fg-muted">
            {t("admin.designSystem.demo.cursor.text")}
          </span>
        </li>
      </ul>
      <p className="text-xs text-fg-muted">
        {t("admin.designSystem.demo.cursor.note")}
      </p>
    </div>
  );
}
