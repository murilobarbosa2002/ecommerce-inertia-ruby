import { afterEach, describe, expect, it } from "vitest";

import { cursorTargetFor, RING_INERTIA, ringStep } from "@/lib/motion/cursor";

function mount(html: string): HTMLElement {
  document.body.innerHTML = html;

  return document.body;
}

afterEach(() => {
  document.body.innerHTML = "";
});

describe("cursorTargetFor", () => {
  it("devolve default sem elemento e sobre conteúdo comum", () => {
    mount("<p id='texto'>Olá</p>");

    expect(cursorTargetFor(null)).toBe("default");
    expect(cursorTargetFor(document.getElementById("texto"))).toBe("default");
  });

  it.each([
    ["link com href", "<a id='alvo' href='/x'>x</a>"],
    ["botão", "<button id='alvo'>x</button>"],
    ["resumo", "<details><summary id='alvo'>x</summary></details>"],
    ["select", "<select id='alvo'></select>"],
    [
      "label com for",
      "<label id='alvo' for='c'>x</label><input id='c' type='checkbox'>",
    ],
    ["role=tab", "<div id='alvo' role='tab'>x</div>"],
    ["role=radio", "<div id='alvo' role='radio'>x</div>"],
    ["role=switch", "<div id='alvo' role='switch'>x</div>"],
    ["role=menuitem", "<div id='alvo' role='menuitem'>x</div>"],
    ["data-clickable", "<div id='alvo' data-clickable>x</div>"],
    ["caixa de seleção", "<input id='alvo' type='checkbox'>"],
  ])("trata %s como clicável", (_name, html) => {
    mount(html);

    const target = document.getElementById("alvo");
    // a caixa de seleção só é clicável pelo role/label; sem eles vale default
    expect(cursorTargetFor(target)).toBe(
      _name === "caixa de seleção" ? "default" : "hot",
    );
  });

  it("um filho de um elemento clicável também é clicável", () => {
    mount("<button><span id='icone'>i</span></button>");

    expect(cursorTargetFor(document.getElementById("icone"))).toBe("hot");
  });

  it("link sem href não é clicável", () => {
    mount("<a id='alvo'>x</a>");

    expect(cursorTargetFor(document.getElementById("alvo"))).toBe("default");
  });

  it("botão desabilitado e aria-disabled não acendem o anel", () => {
    mount(
      "<button id='a' disabled>x</button><div id='b' role='button' aria-disabled='true'>x</div>",
    );

    expect(cursorTargetFor(document.getElementById("a"))).toBe("default");
    expect(cursorTargetFor(document.getElementById("b"))).toBe("default");
  });

  it.each([
    ["input de texto", "<input id='alvo' type='text'>"],
    ["input sem type", "<input id='alvo'>"],
    ["senha", "<input id='alvo' type='password'>"],
    ["textarea", "<textarea id='alvo'></textarea>"],
    ["contenteditable", "<div id='alvo' contenteditable='true'>x</div>"],
  ])("%s é campo de texto", (_name, html) => {
    mount(html);

    expect(cursorTargetFor(document.getElementById("alvo"))).toBe("text");
  });

  it("botões e caixas do tipo input não são campo de texto", () => {
    mount(
      "<input id='a' type='submit'><input id='b' type='button'><input id='c' type='radio'>",
    );

    expect(cursorTargetFor(document.getElementById("a"))).not.toBe("text");
    expect(cursorTargetFor(document.getElementById("b"))).not.toBe("text");
    expect(cursorTargetFor(document.getElementById("c"))).not.toBe("text");
  });

  it("contenteditable=false não é campo de texto", () => {
    mount("<div id='alvo' contenteditable='false'>x</div>");

    expect(cursorTargetFor(document.getElementById("alvo"))).toBe("default");
  });

  it("campo de texto dentro de um label clicável continua sendo campo de texto", () => {
    mount("<label for='x'><input id='x' type='text'></label>");

    expect(cursorTargetFor(document.getElementById("x"))).toBe("text");
  });
});

describe("ringStep", () => {
  it("anda uma fração do caminho por quadro", () => {
    const { point, settled } = ringStep(
      { x: 0, y: 0 },
      { x: 100, y: 50 },
      RING_INERTIA,
    );

    expect(point).toEqual({ x: 20, y: 10 });
    expect(settled).toBe(false);
  });

  it("com inércia 1 chega direto no destino", () => {
    const { point, settled } = ringStep({ x: 0, y: 0 }, { x: 100, y: 50 }, 1);

    expect(point).toEqual({ x: 100, y: 50 });
    expect(settled).toBe(true);
  });

  it("cola no destino quando já está a menos de 0,1px, sem arrastar o laço", () => {
    const { point, settled } = ringStep(
      { x: 99.95, y: 50 },
      { x: 100, y: 50 },
      RING_INERTIA,
    );

    expect(point).toEqual({ x: 100, y: 50 });
    expect(settled).toBe(true);
  });

  it("converge para o destino em alguns quadros", () => {
    let ring = { x: 0, y: 0 };
    let frames = 0;
    for (;;) {
      const next = ringStep(ring, { x: 300, y: 200 }, RING_INERTIA);
      ring = next.point;
      frames += 1;
      if (next.settled || frames > 200) break;
    }

    expect(ring).toEqual({ x: 300, y: 200 });
    expect(frames).toBeLessThan(60);
  });
});
