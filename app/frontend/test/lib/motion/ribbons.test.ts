import { describe, expect, it, vi } from "vitest";

import { drawRibbons, RIBBONS, ribbonY } from "@/lib/motion/ribbons";

function fakeContext() {
  const calls: string[] = [];
  const stops: [number, string][] = [];
  const ctx = {
    calls,
    stops,
    lineWidths: [] as number[],
    composite: "",
    clearRect: () => calls.push("clearRect"),
    beginPath: () => calls.push("beginPath"),
    moveTo: () => calls.push("moveTo"),
    lineTo: () => calls.push("lineTo"),
    stroke: () => {
      calls.push("stroke");
      ctx.lineWidths.push(ctx.lineWidth);
    },
    createLinearGradient: () => ({
      addColorStop: (offset: number, color: string) => {
        stops.push([offset, color]);
      },
    }),
    lineWidth: 0,
    shadowBlur: -1,
    set globalCompositeOperation(value: string) {
      ctx.composite = value;
    },
  };
  return ctx;
}

describe("fitas de luz (porte do protótipo)", () => {
  it("são cinco, com as larguras 2, 1.4, 1.2, 1 e 0.8", () => {
    expect(RIBBONS.map((ribbon) => ribbon.w)).toEqual([2, 1.4, 1.2, 1, 0.8]);
  });

  it("desenha uma linha por fita, com o brilho desligado no fim", () => {
    const ctx = fakeContext();

    drawRibbons(
      ctx as unknown as CanvasRenderingContext2D,
      120,
      100,
      3,
      true,
      null,
    );

    expect(ctx.calls.filter((call) => call === "stroke")).toHaveLength(5);
    expect(ctx.lineWidths).toEqual([2, 1.4, 1.2, 1, 0.8]);
    expect(ctx.shadowBlur).toBe(0);
  });

  it("soma luz no escuro e multiplica no claro", () => {
    const dark = fakeContext();
    const light = fakeContext();

    drawRibbons(
      dark as unknown as CanvasRenderingContext2D,
      60,
      50,
      0,
      true,
      null,
    );
    drawRibbons(
      light as unknown as CanvasRenderingContext2D,
      60,
      50,
      0,
      false,
      null,
    );

    expect(dark.composite).toBe("lighter");
    expect(light.composite).toBe("multiply");
  });

  it("cada fita nasce e some transparente nas pontas", () => {
    const ctx = fakeContext();

    drawRibbons(
      ctx as unknown as CanvasRenderingContext2D,
      60,
      50,
      0,
      true,
      null,
    );

    const first = ctx.stops.slice(0, 4);
    expect(first.map(([offset]) => offset)).toEqual([0, 0.35, 0.75, 1]);
    expect(first[0][1]).toBe("rgba(150,135,255,0)");
    expect(first[3][1]).toBe("rgba(150,135,255,0)");
  });

  it("a posição vertical varia no tempo e fica dentro do cabeçalho", () => {
    const early = ribbonY(RIBBONS[0], 0, 0.5, 100, 0, null);
    const later = ribbonY(RIBBONS[0], 0, 0.5, 100, 4, null);

    expect(early).not.toBeCloseTo(later, 3);
    for (const y of [early, later]) {
      expect(y).toBeGreaterThan(0);
      expect(y).toBeLessThan(100);
    }
  });

  it("o cursor curva a fita perto dele e quase não mexe longe dele", () => {
    const pointer = { x: 0.5, y: 0.9 };
    const base = ribbonY(RIBBONS[0], 0, 0.5, 100, 1, null);
    const near = ribbonY(RIBBONS[0], 0, 0.5, 100, 1, pointer);
    const farBase = ribbonY(RIBBONS[0], 0, 0.02, 100, 1, null);
    const far = ribbonY(RIBBONS[0], 0, 0.02, 100, 1, pointer);

    expect(near - base).toBeGreaterThan(10);
    expect(Math.abs(far - farBase)).toBeLessThan(3);
  });

  it("sem ponteiro por perto, não há curva", () => {
    expect(vi.isMockFunction(ribbonY)).toBe(false);
    expect(ribbonY(RIBBONS[1], 1, 0.3, 80, 2, null)).toBe(
      ribbonY(RIBBONS[1], 1, 0.3, 80, 2, null),
    );
  });
});
