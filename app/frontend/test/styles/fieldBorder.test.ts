import { describe, expect, it } from "vitest";

const FIELD_CONTROLS = [
  "input",
  "select",
  "time-input",
  "multi-select",
  "checkbox",
  "file-dropzone",
];

const sources = import.meta.glob<string>(
  "/components/shared/{input,select,time-input,multi-select,checkbox,file-dropzone}/*.{ts,tsx}",
  { query: "?raw", import: "default", eager: true },
);

const sourceOf = (control: string) =>
  Object.entries(sources)
    .filter(([path]) => path.includes(`/components/shared/${control}/`))
    .map(([, source]) => source)
    .join("\n");

describe("borda dos controles de formulário (docs/adr/0046)", () => {
  it("encontra o código de todos os controles", () => {
    for (const control of FIELD_CONTROLS) {
      expect(sourceOf(control).length).toBeGreaterThan(0);
    }
  });

  it.each(FIELD_CONTROLS)(
    "%s usa o token field e nunca line-strong, que é decorativo",
    (control) => {
      const source = sourceOf(control);
      expect(source).toContain("border-field");
      expect(source).not.toContain("border-line-strong");
    },
  );
});
