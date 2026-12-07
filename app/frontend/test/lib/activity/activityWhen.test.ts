import { describe, expect, it } from "vitest";

import { activityWhen, splitActor } from "@/lib/activity/activityWhen";

const labels = { today: "Hoje", yesterday: "Ontem" };
const now = new Date(2026, 11, 6, 15, 0);

describe("activityWhen", () => {
  it("usa Hoje e Ontem com a hora em mono", () => {
    expect(
      activityWhen(new Date(2026, 11, 6, 7, 54).toISOString(), now, labels),
    ).toBe("Hoje · 07:54");
    expect(
      activityWhen(new Date(2026, 11, 5, 22, 5).toISOString(), now, labels),
    ).toBe("Ontem · 22:05");
  });

  it("usa o dia e o mês abreviado para datas mais antigas", () => {
    expect(
      activityWhen(new Date(2026, 10, 10, 7, 54).toISOString(), now, labels),
    ).toBe("10 de nov · 07:54");
  });
});

describe("splitActor", () => {
  it("separa o e-mail que abre a frase do resto", () => {
    expect(
      splitActor("owner@example.com alterou as configurações da loja"),
    ).toEqual({
      actor: "owner@example.com",
      rest: "alterou as configurações da loja",
    });
  });

  it("não separa frase que não começa por e-mail", () => {
    expect(splitActor("Alterou as configurações da loja")).toBeNull();
    expect(splitActor("alterou as configurações da loja")).toBeNull();
  });
});
