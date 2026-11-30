import { describe, expect, it } from "vitest";

import {
  isHoverPointer,
  pointerOffset,
  pointerRatio,
} from "@/lib/motion/pointer";

const rect = { left: 100, top: 50, width: 200, height: 100 };

describe("pointerOffset", () => {
  it("devolve a posição relativa ao canto superior esquerdo", () => {
    expect(pointerOffset(150, 80, rect)).toEqual({ x: 50, y: 30 });
  });
});

describe("pointerRatio", () => {
  it("devolve -0.5 na borda esquerda/superior, 0 no centro e 0.5 na direita/inferior", () => {
    expect(pointerRatio(100, 50, rect)).toEqual({ x: -0.5, y: -0.5 });
    expect(pointerRatio(200, 100, rect)).toEqual({ x: 0, y: 0 });
    expect(pointerRatio(300, 150, rect)).toEqual({ x: 0.5, y: 0.5 });
  });

  it("devolve zero (nunca NaN) para elemento sem área", () => {
    expect(
      pointerRatio(10, 10, { left: 0, top: 0, width: 0, height: 0 }),
    ).toEqual({ x: 0, y: 0 });
  });
});

describe("isHoverPointer", () => {
  it("aceita mouse e caneta e recusa toque", () => {
    expect(isHoverPointer("mouse")).toBe(true);
    expect(isHoverPointer("pen")).toBe(true);
    expect(isHoverPointer("touch")).toBe(false);
  });
});
