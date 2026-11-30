import { describe, expect, it } from "vitest";

import { buildSparkline } from "@/lib/motion/sparkline";

describe("buildSparkline", () => {
  it("não desenha com menos de dois pontos", () => {
    expect(buildSparkline([])).toBeNull();
    expect(buildSparkline([5])).toBeNull();
  });

  it("o menor valor fica embaixo e o maior em cima, respeitando o respiro", () => {
    const geometry = buildSparkline([0, 10], { padding: 3 });

    expect(geometry?.line).toBe("M0 31 L100 3");
    expect(geometry?.last).toEqual({ x: 100, y: 3 });
  });

  it("espalha os pontos igualmente no eixo x", () => {
    const geometry = buildSparkline([1, 2, 3], { width: 100 });

    expect(geometry?.line).toMatch(/^M0 .* L50 .* L100 /);
  });

  it("série constante vira uma linha no meio, nunca NaN", () => {
    const geometry = buildSparkline([4, 4, 4], { height: 34 });

    expect(geometry?.line).toBe("M0 17 L50 17 L100 17");
    expect(geometry?.line).not.toContain("NaN");
  });

  it("a área fecha a linha pelo fundo", () => {
    const geometry = buildSparkline([0, 10], { width: 100, height: 34 });

    expect(geometry?.area).toBe("M0 31 L100 3 L100 34 L0 34Z");
  });
});
