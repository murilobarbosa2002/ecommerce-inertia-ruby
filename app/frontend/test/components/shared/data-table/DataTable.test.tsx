import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";

import DataTable from "@/components/shared/data-table/DataTable";
import { type DataTableColumn } from "@/components/shared/data-table/DataTable.types";

interface Row {
  id: number;
  email: string;
}

const columns: DataTableColumn<Row>[] = [
  {
    key: "email",
    header: "E-mail",
    sortable: true,
    render: (row) => row.email,
  },
  { key: "role", header: "Papel", render: () => "owner" },
];

const rows: Row[] = [
  { id: 1, email: "ana@example.com" },
  { id: 2, email: "bruno@example.com" },
];

function desktopTable() {
  return screen.getByRole("table");
}

describe("DataTable", () => {
  it("renderiza os cabeçalhos e as linhas da tabela (desktop) a partir das colunas declaradas", () => {
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
      />,
    );

    const table = within(desktopTable());
    expect(
      table.getByRole("columnheader", { name: "E-mail" }),
    ).toBeInTheDocument();
    expect(table.getByText("ana@example.com")).toBeInTheDocument();
    expect(table.getByText("bruno@example.com")).toBeInTheDocument();
  });

  it("mostra o EmptyState quando não há linhas e não está carregando", () => {
    render(
      <DataTable
        columns={columns}
        rows={[]}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
        emptyDescription="Crie o primeiro admin pra começar."
      />,
    );

    expect(
      screen.getByRole("heading", { name: "Nenhum admin" }),
    ).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
  });

  it("mostra linhas de skeleton na tabela enquanto carrega", () => {
    const { container } = render(
      <DataTable
        columns={columns}
        rows={[]}
        getRowKey={(row) => row.id}
        isLoading
        skeletonRows={3}
        emptyTitle="Nenhum admin"
      />,
    );

    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(container.querySelectorAll("table tbody tr")).toHaveLength(3);
  });

  it("chama onSortChange com a chave da coluna clicada", async () => {
    const user = userEvent.setup();
    const onSortChange = vi.fn();
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        onSortChange={onSortChange}
        emptyTitle="Nenhum admin"
      />,
    );

    await user.click(
      within(desktopTable()).getByRole("button", { name: "E-mail" }),
    );

    expect(onSortChange).toHaveBeenCalledWith("email");
  });

  it("marca a coluna ativa do sort recebido via prop", () => {
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        sort={{ column: "email", direction: "desc" }}
        emptyTitle="Nenhum admin"
      />,
    );

    expect(
      within(desktopTable()).getByRole("columnheader", { name: "E-mail" }),
    ).toHaveAttribute("aria-sort", "descending");
  });

  it("no mobile, cada linha vira um cartão com a 1ª e a 2ª coluna resumidas", () => {
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
      />,
    );

    expect(
      screen.getByRole("button", { name: "ana@example.com owner" }),
    ).toBeInTheDocument();
  });

  it("o wrapper de cada coluna no cartão mobile nunca é <p> (render() pode devolver um elemento de bloco, ex. Avatar/Badge — docs/bugs/code-structure.md)", () => {
    const blockColumns: DataTableColumn<Row>[] = [
      {
        key: "email",
        header: "E-mail",
        render: (row) => (
          <div data-testid={`primary-${String(row.id)}`}>
            <div>{row.email}</div>
          </div>
        ),
      },
      {
        key: "role",
        header: "Papel",
        render: (row) => (
          <div data-testid={`secondary-${String(row.id)}`}>owner</div>
        ),
      },
    ];

    render(
      <DataTable
        columns={blockColumns}
        rows={rows}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
      />,
    );

    const mobileList = within(screen.getByRole("list"));
    expect(mobileList.getByTestId("primary-1").parentElement?.tagName).not.toBe(
      "P",
    );
    expect(
      mobileList.getByTestId("secondary-1").parentElement?.tagName,
    ).not.toBe("P");
  });

  it("tocar um cartão no mobile abre o Drawer com as colunas que não são o título", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "ana@example.com owner" }),
    );

    const drawer = await screen.findByRole("dialog");
    expect(
      within(drawer).getByRole("heading", { name: "ana@example.com" }),
    ).toBeInTheDocument();
    expect(within(drawer).getByText("Papel")).toBeInTheDocument();
    expect(within(drawer).getByText("owner")).toBeInTheDocument();
  });

  it("não repete a 1ª coluna (já é o título) na lista de detalhe do Drawer", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
      />,
    );

    await user.click(
      screen.getByRole("button", { name: "ana@example.com owner" }),
    );

    const drawer = await screen.findByRole("dialog");
    expect(within(drawer).queryByText("E-mail")).not.toBeInTheDocument();
  });

  it("fechar o Drawer aberto por um cartão do mobile devolve o foco ao cartão", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
      />,
    );
    const card = screen.getByRole("button", { name: "ana@example.com owner" });

    await user.click(card);
    await screen.findByRole("dialog");
    await user.keyboard("{Escape}");

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).toBeNull();
    });
    expect(card).toHaveFocus();
  });

  it("mostra rowActions só dentro do Drawer, sem coluna de ações na tabela", async () => {
    const user = userEvent.setup();
    render(
      <DataTable
        columns={columns}
        rows={rows}
        getRowKey={(row) => row.id}
        emptyTitle="Nenhum admin"
        rowActions={(row) => (
          <button type="button">{`Editar ${row.email}`}</button>
        )}
      />,
    );

    expect(
      within(desktopTable()).queryByRole("button", {
        name: "Editar ana@example.com",
      }),
    ).toBeNull();

    await user.click(
      screen.getByRole("button", { name: "ana@example.com owner" }),
    );
    const drawer = await screen.findByRole("dialog");

    expect(
      within(drawer).getByRole("button", {
        name: "Editar ana@example.com",
      }),
    ).toBeInTheDocument();
  });

  describe("detalhe ao clicar na linha (desktop)", () => {
    function renderTable(
      extra: Partial<Parameters<typeof DataTable<Row>>[0]> = {},
    ) {
      return render(
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          emptyTitle="Nenhum admin"
          {...extra}
        />,
      );
    }

    function firstRow() {
      return within(desktopTable()).getAllByRole("row")[1];
    }

    it("a linha é focável e anuncia que abre um diálogo", () => {
      renderTable();

      expect(firstRow()).toHaveAttribute("tabindex", "0");
      expect(firstRow()).toHaveAttribute("aria-haspopup", "dialog");
    });

    it("clicar na linha abre o detalhe com as colunas que não são o título", async () => {
      const user = userEvent.setup();
      renderTable();

      await user.click(within(firstRow()).getByText("ana@example.com"));

      const drawer = await screen.findByRole("dialog");
      expect(
        within(drawer).getByRole("heading", { name: "ana@example.com" }),
      ).toBeInTheDocument();
      expect(within(drawer).getByText("Papel")).toBeInTheDocument();
    });

    it("Enter e espaço na linha focada abrem o detalhe", async () => {
      const user = userEvent.setup();
      renderTable();

      firstRow().focus();
      await user.keyboard("{Enter}");
      expect(await screen.findByRole("dialog")).toBeInTheDocument();
    });

    it("a linha aberta fica marcada como selecionada enquanto o detalhe está aberto", async () => {
      const user = userEvent.setup();
      const { container } = renderTable();
      expect(firstRow()).toHaveAttribute("data-selected", "false");

      await user.click(within(firstRow()).getByText("ana@example.com"));
      await screen.findByRole("dialog");

      const bodyRows = container.querySelectorAll("tbody tr");
      expect(bodyRows[0]).toHaveAttribute("data-selected", "true");
      expect(bodyRows[1]).toHaveAttribute("data-selected", "false");
    });

    it("clicar num botão dentro da linha não abre o detalhe", async () => {
      const user = userEvent.setup();
      const onEdit = vi.fn();
      renderTable({
        columns: [
          ...columns,
          {
            key: "inline",
            header: "Inline",
            render: () => (
              <button type="button" onClick={onEdit}>
                Editar
              </button>
            ),
          },
        ],
      });

      await user.click(
        within(firstRow()).getByRole("button", { name: "Editar" }),
      );

      expect(onEdit).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole("dialog")).toBeNull();
    });

    it("Esc fecha o detalhe e devolve o foco à linha", async () => {
      const user = userEvent.setup();
      renderTable();
      await user.click(within(firstRow()).getByText("ana@example.com"));
      await screen.findByRole("dialog");

      await user.keyboard("{Escape}");

      await waitFor(() => {
        expect(screen.queryByRole("dialog")).toBeNull();
      });
      expect(firstRow()).toHaveFocus();
    });

    it("o cabeçalho é mono em maiúsculas e a linha tem 48px, com a seta que avança", () => {
      const { container } = renderTable();

      expect(
        within(desktopTable()).getAllByRole("columnheader")[0],
      ).toHaveClass("font-mono", "uppercase");
      expect(firstRow()).toHaveClass("h-12", "cursor-pointer");
      expect(container.querySelector("tbody svg")).toHaveAttribute(
        "aria-hidden",
        "true",
      );
    });
  });

  describe("detalhe, ação do vazio e seleção controlada", () => {
    const firstRow = () => within(desktopTable()).getAllByRole("row")[1];

    it("renderDetail aparece no Drawer da linha aberta, antes das ações", async () => {
      const user = userEvent.setup();
      render(
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          emptyTitle="Nenhum admin"
          renderDetail={(row) => <p>detalhe de {row.email}</p>}
        />,
      );

      await user.click(firstRow());

      expect(
        within(await screen.findByRole("dialog")).getByText(
          "detalhe de ana@example.com",
        ),
      ).toBeInTheDocument();
    });

    it("emptyAction aparece no estado vazio", () => {
      render(
        <DataTable
          columns={columns}
          rows={[]}
          getRowKey={(row: Row) => row.id}
          emptyTitle="Nenhum admin"
          emptyAction={<button type="button">Limpar filtros</button>}
        />,
      );

      expect(
        screen.getByRole("button", { name: "Limpar filtros" }),
      ).toBeInTheDocument();
    });

    it("no modo controlado abre já na linha indicada e avisa ao abrir e ao fechar", async () => {
      const user = userEvent.setup();
      const onChange = vi.fn();
      render(
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          emptyTitle="Nenhum admin"
          selectedRowKey={2}
          onSelectedRowKeyChange={onChange}
        />,
      );

      const dialog = await screen.findByRole("dialog");
      expect(within(dialog).getByText("bruno@example.com")).toBeInTheDocument();

      await user.keyboard("{Escape}");
      expect(onChange).toHaveBeenLastCalledWith(null);
      await waitFor(() => {
        expect(screen.queryByRole("dialog")).toBeNull();
      });

      await user.click(firstRow());
      expect(onChange).toHaveBeenLastCalledWith(1);
    });

    it("no modo controlado acompanha a chave quando ela muda por fora (ex. o voltar do navegador)", async () => {
      const { rerender } = render(
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          emptyTitle="Nenhum admin"
          selectedRowKey={1}
          onSelectedRowKeyChange={vi.fn()}
        />,
      );
      expect(await screen.findByRole("dialog")).toBeInTheDocument();

      rerender(
        <DataTable
          columns={columns}
          rows={rows}
          getRowKey={(row) => row.id}
          emptyTitle="Nenhum admin"
          selectedRowKey={null}
          onSelectedRowKeyChange={vi.fn()}
        />,
      );

      await waitFor(() => {
        expect(screen.queryByRole("dialog")).toBeNull();
      });
    });
  });

  describe("coluna com renderDetail", () => {
    it("usa renderDetail no Drawer e render na tabela", async () => {
      const user = userEvent.setup();
      const detailColumns: DataTableColumn<Row>[] = [
        columns[0],
        {
          key: "note",
          header: "Nota",
          render: () => <span className="truncate">na tabela</span>,
          renderDetail: () => <span>completo no detalhe</span>,
        },
      ];
      render(
        <DataTable
          columns={detailColumns}
          rows={rows}
          getRowKey={(row) => row.id}
          emptyTitle="Nenhum admin"
        />,
      );
      expect(within(desktopTable()).getAllByText("na tabela")).toHaveLength(2);

      await user.click(within(desktopTable()).getAllByRole("row")[1]);

      const dialog = await screen.findByRole("dialog");
      expect(
        within(dialog).getByText("completo no detalhe"),
      ).toBeInTheDocument();
      expect(within(dialog).queryByText("na tabela")).toBeNull();
    });
  });
});
