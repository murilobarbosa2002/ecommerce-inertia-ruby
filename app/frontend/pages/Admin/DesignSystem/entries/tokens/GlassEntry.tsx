import { useTranslation } from "react-i18next";

import Card from "@/components/shared/card/Card";
import {
  compositeOver,
  contrastRatio,
  readColorTokens,
} from "@/lib/color/contrast";
import tokensCss from "@/styles/tokens.css?raw";

import GalleryExample from "../../components/GalleryExample";

const WORST_CASE_BACKDROP = { dark: "#6b63b8", light: "#9c98b8" } as const;
const TEXT_TOKENS = ["fg", "fg-muted", "fg-subtle"] as const;

const themes = [
  { id: "light", selector: ":root" },
  { id: "dark", selector: ".dark" },
] as const;

function glassOpacity(selector: ":root" | ".dark"): number {
  const escaped = selector.replace(".", "\\.");
  const block = new RegExp(`(?:^|\\n)${escaped}\\s*\\{([^}]*)\\}`).exec(
    tokensCss,
  );
  const match = /--glass-opacity:\s*([\d.]+)/.exec(block?.[1] ?? "");
  return match ? Number(match[1]) : 1;
}

const formatRatio = (ratio: number) => ratio.toFixed(2).replace(".", ",");

export default function GlassEntry() {
  const { t } = useTranslation();

  return (
    <div className="space-y-6">
      <GalleryExample label={t("admin.designSystem.glass.over")}>
        <div className="relative isolate w-full overflow-hidden rounded-card p-6">
          <div
            aria-hidden="true"
            className="absolute -top-10 -left-6 -z-10 size-40 rounded-full bg-accent blur-xl"
          />
          <div
            aria-hidden="true"
            className="absolute -right-6 -bottom-10 -z-10 size-48 rounded-full bg-[rgb(56_189_248)] blur-xl"
          />
          <Card className="max-w-sm space-y-1 p-4">
            <p className="text-sm font-semibold text-fg">
              {t("admin.designSystem.glass.title")}
            </p>
            <p className="text-sm text-fg-muted">
              {t("admin.designSystem.glass.muted")}
            </p>
            <p className="text-xs text-fg-subtle">
              {t("admin.designSystem.glass.subtle")}
            </p>
          </Card>
        </div>
      </GalleryExample>

      <div className="grid gap-6 xl:grid-cols-2">
        {themes.map(({ id, selector }) => {
          const tokens = readColorTokens(tokensCss, selector);
          const composite = compositeOver(
            tokens.surface,
            glassOpacity(selector),
            WORST_CASE_BACKDROP[id],
          );

          return (
            <table key={id} className="w-full text-left text-sm">
              <caption className="mb-2 text-left text-sm font-semibold text-fg">
                {t(`admin.designSystem.colors.${id}`)} ·{" "}
                {t("admin.designSystem.glass.worstCase")}
              </caption>
              <thead>
                <tr className="border-b border-line text-xs text-fg-subtle">
                  <th scope="col" className="py-2 pr-3 font-medium">
                    {t("admin.designSystem.colors.token")}
                  </th>
                  <th scope="col" className="py-2 pr-3 font-medium">
                    {t("admin.designSystem.glass.onGlass")}
                  </th>
                  <th scope="col" className="py-2 font-medium">
                    {t("admin.designSystem.glass.onSolid")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {TEXT_TOKENS.map((token) => (
                  <tr key={token} className="border-b border-line">
                    <td className="py-1.5 pr-3 font-mono text-xs text-fg">
                      {token}
                    </td>
                    <td className="py-1.5 pr-3 font-mono text-xs text-fg-muted tabular-nums">
                      {formatRatio(contrastRatio(tokens[token], composite))}:1
                    </td>
                    <td className="py-1.5 font-mono text-xs text-fg-muted tabular-nums">
                      {formatRatio(
                        contrastRatio(tokens[token], tokens.surface),
                      )}
                      :1
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        })}
      </div>
    </div>
  );
}
