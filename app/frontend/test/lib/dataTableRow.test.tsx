import { fireEvent, render, screen } from "@testing-library/react";
import { createPortal } from "react-dom";
import { describe, expect, it, vi } from "vitest";

import { isRowActivation, isRowKeyActivation } from "@/lib/dataTableRow";

function Row({ onActivate }: { onActivate: (value: boolean) => void }) {
  return (
    <table>
      <tbody>
        <tr
          data-testid="row"
          tabIndex={0}
          onClick={(event) => {
            onActivate(isRowActivation(event));
          }}
          onKeyDown={(event) => {
            onActivate(isRowKeyActivation(event));
          }}
        >
          <td>
            <span data-testid="text">texto</span>
          </td>
          <td>
            <button type="button">Editar</button>
            <a href="/x">Link</a>
            <input aria-label="campo" />
            <span data-row-ignore="" data-testid="ignored">
              ignorado
            </span>
            {createPortal(<div data-testid="portal">menu</div>, document.body)}
          </td>
        </tr>
      </tbody>
    </table>
  );
}

describe("isRowActivation", () => {
  it("o clique no texto da linha ativa", () => {
    const onActivate = vi.fn();
    render(<Row onActivate={onActivate} />);

    fireEvent.click(screen.getByTestId("text"));

    expect(onActivate).toHaveBeenLastCalledWith(true);
  });

  it.each([
    ["botão", () => screen.getByRole("button", { name: "Editar" })],
    ["link", () => screen.getByRole("link", { name: "Link" })],
    ["campo", () => screen.getByLabelText("campo")],
    [
      "elemento marcado com data-row-ignore",
      () => screen.getByTestId("ignored"),
    ],
  ])("o clique num(a) %s dentro da linha não ativa", (_name, target) => {
    const onActivate = vi.fn();
    render(<Row onActivate={onActivate} />);

    fireEvent.click(target());

    expect(onActivate).toHaveBeenLastCalledWith(false);
  });

  it("o clique no conteúdo de um portal (menu aberto por uma ação) não ativa", () => {
    const onActivate = vi.fn();
    render(<Row onActivate={onActivate} />);

    fireEvent.click(screen.getByTestId("portal"));

    expect(onActivate).toHaveBeenLastCalledWith(false);
  });

  it("o clique na própria linha ativa", () => {
    const onActivate = vi.fn();
    render(<Row onActivate={onActivate} />);

    fireEvent.click(screen.getByTestId("row"));

    expect(onActivate).toHaveBeenLastCalledWith(true);
  });
});

describe("isRowKeyActivation", () => {
  it.each(["Enter", " "])("a tecla %j na linha focada ativa", (key) => {
    const onActivate = vi.fn();
    render(<Row onActivate={onActivate} />);

    fireEvent.keyDown(screen.getByTestId("row"), { key });

    expect(onActivate).toHaveBeenLastCalledWith(true);
  });

  it("outras teclas não ativam", () => {
    const onActivate = vi.fn();
    render(<Row onActivate={onActivate} />);

    fireEvent.keyDown(screen.getByTestId("row"), { key: "a" });

    expect(onActivate).toHaveBeenLastCalledWith(false);
  });

  it("Enter dentro de um controle da linha não ativa a linha", () => {
    const onActivate = vi.fn();
    render(<Row onActivate={onActivate} />);

    fireEvent.keyDown(screen.getByRole("button", { name: "Editar" }), {
      key: "Enter",
    });

    expect(onActivate).toHaveBeenLastCalledWith(false);
  });
});
