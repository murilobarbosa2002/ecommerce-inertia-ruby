import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { dismissBootScreen } from "@/lib/bootScreen";

describe("dismissBootScreen", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    document.body.innerHTML = '<div id="boot-screen" role="status"></div>';
  });

  afterEach(() => {
    vi.useRealTimers();
    document.body.innerHTML = "";
  });

  it("marca a tela como concluída para o CSS fazer o fundido", () => {
    dismissBootScreen();

    expect(document.getElementById("boot-screen")).toHaveAttribute(
      "data-state",
      "done",
    );
  });

  it("remove a tela do DOM quando a transição termina", () => {
    dismissBootScreen();

    document
      .getElementById("boot-screen")
      ?.dispatchEvent(new Event("transitionend"));

    expect(document.getElementById("boot-screen")).toBeNull();
  });

  it("remove mesmo se a transição nunca disparar", () => {
    dismissBootScreen();

    vi.advanceTimersByTime(600);

    expect(document.getElementById("boot-screen")).toBeNull();
  });

  it("não falha quando a tela não existe (ex. página sem o layout do painel)", () => {
    document.body.innerHTML = "";

    expect(() => {
      dismissBootScreen();
    }).not.toThrow();
  });
});
