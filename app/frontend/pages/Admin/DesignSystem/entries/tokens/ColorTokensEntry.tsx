import { useTranslation } from "react-i18next";

import Badge from "@/components/shared/badge/Badge";
import { contrastRatio, readColorTokens } from "@/lib/color/contrast";
import tokensCss from "@/styles/tokens.css?raw";

const TEXT_MINIMUM = 4.5;
const INTERFACE_MINIMUM = 3;

const themes = [
  { id: "light", tokens: readColorTokens(tokensCss, ":root") },
  { id: "dark", tokens: readColorTokens(tokensCss, ".dark") },
] as const;

const formatRatio = (ratio: number) => ratio.toFixed(2).replace(".", ",");

export default function ColorTokensEntry() {
  const { t } = useTranslation();

  return (
    <div className="grid gap-8 xl:grid-cols-2">
      {themes.map(({ id, tokens }) => (
        <div key={id} className="min-w-0 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <caption className="mb-2 text-left text-sm font-semibold text-fg">
              {t(`admin.designSystem.colors.${id}`)}
            </caption>
            <thead>
              <tr className="border-b border-line text-xs text-fg-subtle">
                <th scope="col" className="py-2 pr-3 font-medium">
                  {t("admin.designSystem.colors.swatch")}
                </th>
                <th scope="col" className="py-2 pr-3 font-medium">
                  {t("admin.designSystem.colors.token")}
                </th>
                <th scope="col" className="py-2 pr-3 font-medium">
                  {t("admin.designSystem.colors.value")}
                </th>
                <th scope="col" className="py-2 font-medium">
                  {t("admin.designSystem.colors.contrast")}
                </th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(tokens).map(([name, hex]) => {
                const ratio = contrastRatio(hex, tokens.surface);

                return (
                  <tr key={name} className="border-b border-line">
                    <td className="py-1.5 pr-3">
                      <span
                        aria-hidden="true"
                        className="block size-5 rounded-sm border border-line-strong"
                        style={{ backgroundColor: hex }}
                      />
                    </td>
                    <td className="py-1.5 pr-3 font-mono text-xs text-fg">
                      {name}
                    </td>
                    <td className="py-1.5 pr-3 font-mono text-xs text-fg-muted">
                      {hex}
                    </td>
                    <td className="py-1.5">
                      <span className="inline-flex items-center gap-2">
                        <span className="font-mono text-xs text-fg-muted tabular-nums">
                          {formatRatio(ratio)}:1
                        </span>
                        {ratio >= TEXT_MINIMUM ? (
                          <Badge tone="success">
                            {t("admin.designSystem.colors.textLevel")}
                          </Badge>
                        ) : ratio >= INTERFACE_MINIMUM ? (
                          <Badge tone="info">
                            {t("admin.designSystem.colors.interfaceLevel")}
                          </Badge>
                        ) : (
                          <Badge>
                            {t("admin.designSystem.colors.decorative")}
                          </Badge>
                        )}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
