import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";

import DateField from "@/components/shared/date-field/DateField";

function Harness({
  initial = "",
  min,
  max,
}: {
  initial?: string;
  min?: string;
  max?: string;
}) {
  const [value, setValue] = useState(initial);

  return (
    <>
      <DateField
        label="De"
        placeholder="dd/mm/aaaa"
        value={value}
        onChange={setValue}
        min={min}
        max={max}
      />
      <output data-testid="value">{value}</output>
    </>
  );
}

function day(iso: string): HTMLButtonElement {
  const button = document.querySelector<HTMLButtonElement>(
    `td[data-day="${iso}"] button`,
  );
  if (!button) throw new Error(`dia ${iso} não está no calendário`);
  return button;
}

describe("DateField", () => {
  it("mostra o placeholder sem data e a data em dd/mm/aaaa com data", () => {
    const { rerender } = render(
      <DateField
        label="De"
        placeholder="dd/mm/aaaa"
        value=""
        onChange={() => undefined}
      />,
    );
    expect(
      screen.getByRole("button", { name: "De: dd/mm/aaaa" }),
    ).toHaveTextContent("dd/mm/aaaa");

    rerender(
      <DateField
        label="De"
        placeholder="dd/mm/aaaa"
        value="2026-11-10"
        onChange={() => undefined}
      />,
    );
    expect(
      screen.getByRole("button", { name: "De: 10/11/2026" }),
    ).toHaveTextContent("10/11/2026");
  });

  it("abre o calendário do painel, abre no mês da data e fecha ao escolher o dia", async () => {
    const user = userEvent.setup();
    render(<Harness initial="2026-11-10" />);

    await user.click(screen.getByRole("button", { name: "De: 10/11/2026" }));
    await user.click(day("2026-11-20"));

    expect(screen.getByTestId("value")).toHaveTextContent("2026-11-20");
    await waitFor(() => {
      expect(document.querySelector("td[data-day]")).toBeNull();
    });
  });

  it("escolher de novo a data marcada desmarca", async () => {
    const user = userEvent.setup();
    render(<Harness initial="2026-11-10" />);

    await user.click(screen.getByRole("button", { name: "De: 10/11/2026" }));
    await user.click(day("2026-11-10"));

    expect(screen.getByTestId("value")).toBeEmptyDOMElement();
  });

  it("desabilita as datas fora de min e max", async () => {
    const user = userEvent.setup();
    render(<Harness initial="2026-11-10" min="2026-11-05" max="2026-11-25" />);

    await user.click(screen.getByRole("button", { name: "De: 10/11/2026" }));

    expect(day("2026-11-04")).toBeDisabled();
    expect(day("2026-11-26")).toBeDisabled();
    expect(day("2026-11-05")).toBeEnabled();
    expect(day("2026-11-25")).toBeEnabled();
  });

  it("mostra sempre 6 semanas, para o painel não mudar de altura (nem de lado) ao trocar de mês", async () => {
    const user = userEvent.setup();
    render(<Harness initial="2026-02-10" />);

    await user.click(screen.getByRole("button", { name: "De: 10/02/2026" }));

    expect(document.querySelectorAll("tbody tr")).toHaveLength(6);
  });
});
