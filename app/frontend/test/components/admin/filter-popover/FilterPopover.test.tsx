import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it, vi } from "vitest";

import FilterPopover from "@/components/admin/filter-popover/FilterPopover";

const options = [
  { value: "owner", label: "Proprietário" },
  { value: "support", label: "Suporte" },
  { value: "finance", label: "Financeiro" },
];

function Harness({
  initial = [],
  onChange,
  items = options,
}: {
  initial?: string[];
  onChange?: (next: string[]) => void;
  items?: typeof options;
}) {
  const [selected, setSelected] = useState(initial);

  return (
    <FilterPopover
      label="Papel"
      options={items}
      selected={selected}
      onChange={(next) => {
        setSelected(next);
        onChange?.(next);
      }}
      clearLabel="Limpar"
      emptyLabel="Nenhum papel disponível"
    />
  );
}

async function open(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole("button", { name: /^Papel/ }));
}

describe("FilterPopover", () => {
  it("só mostra as opções depois de abrir o chip", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    expect(screen.queryByRole("checkbox")).toBeNull();

    await open(user);

    expect(screen.getAllByRole("checkbox")).toHaveLength(3);
    expect(screen.getByRole("group", { name: "Papel" })).toBeInTheDocument();
  });

  it("marcar uma opção avisa a nova lista e a contagem aparece no chip", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(<Harness onChange={onChange} />);
    await open(user);

    await user.click(screen.getByRole("checkbox", { name: "Suporte" }));
    await user.click(screen.getByRole("checkbox", { name: "Financeiro" }));

    expect(onChange).toHaveBeenLastCalledWith(["support", "finance"]);
    expect(container.querySelector("[data-filter-count]")).toHaveTextContent(
      "2",
    );
  });

  it("desmarcar tira a opção da lista", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Harness initial={["owner", "support"]} onChange={onChange} />);
    await open(user);

    await user.click(screen.getByRole("checkbox", { name: "Proprietário" }));

    expect(onChange).toHaveBeenLastCalledWith(["support"]);
  });

  it("as opções já escolhidas aparecem marcadas", async () => {
    const user = userEvent.setup();
    render(<Harness initial={["finance"]} />);
    await open(user);

    expect(screen.getByRole("checkbox", { name: "Financeiro" })).toBeChecked();
    expect(screen.getByRole("checkbox", { name: "Suporte" })).not.toBeChecked();
  });

  it("clicar no texto da opção também a marca", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    await open(user);

    await user.click(screen.getByText("Suporte"));

    expect(onChange).toHaveBeenLastCalledWith(["support"]);
  });

  it("a barra de espaço marca a opção focada", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    await open(user);

    screen.getByRole("checkbox", { name: "Proprietário" }).focus();
    await user.keyboard(" ");

    expect(onChange).toHaveBeenLastCalledWith(["owner"]);
  });

  describe("Limpar", () => {
    it("fica desabilitado sem nada marcado", async () => {
      const user = userEvent.setup();
      render(<Harness />);
      await open(user);

      expect(screen.getByRole("button", { name: "Limpar" })).toBeDisabled();
    });

    it("zera a seleção e o chip volta a inativo", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      const { container } = render(
        <Harness initial={["owner", "support"]} onChange={onChange} />,
      );
      await open(user);

      await user.click(screen.getByRole("button", { name: "Limpar" }));

      expect(onChange).toHaveBeenLastCalledWith([]);
      expect(container.querySelector("[data-filter-count]")).toBeNull();
      expect(screen.getByRole("button", { name: "Limpar" })).toBeDisabled();
    });
  });

  it("fecha com Esc e devolve o foco ao chip", async () => {
    const user = userEvent.setup();
    render(<Harness />);
    await open(user);

    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("checkbox")).toBeNull();
    });
    expect(screen.getByRole("button", { name: /^Papel/ })).toHaveFocus();
  });

  it("fecha com clique fora", async () => {
    const user = userEvent.setup();
    render(
      <div>
        <Harness />
        <p>fora</p>
      </div>,
    );
    await open(user);

    await user.click(screen.getByText("fora"));

    await waitFor(() => {
      expect(screen.queryByRole("checkbox")).toBeNull();
    });
  });

  it("sem opções, mostra o texto de vazio e nenhuma caixa", async () => {
    const user = userEvent.setup();
    render(<Harness items={[]} />);
    await open(user);

    expect(screen.getByText("Nenhum papel disponível")).toBeInTheDocument();
    expect(screen.queryByRole("checkbox")).toBeNull();
    expect(
      within(screen.getByRole("dialog")).getByRole("button", {
        name: "Limpar",
      }),
    ).toBeDisabled();
  });
});
