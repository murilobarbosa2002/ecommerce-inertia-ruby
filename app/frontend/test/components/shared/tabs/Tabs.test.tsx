import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/shared/tabs/Tabs";

function renderTabs(defaultValue = "tab1") {
  return render(
    <Tabs defaultValue={defaultValue}>
      <TabsList>
        <TabsTrigger value="tab1">Aba 1</TabsTrigger>
        <TabsTrigger value="tab2">Aba 2</TabsTrigger>
      </TabsList>
      <TabsContent value="tab1">Conteúdo 1</TabsContent>
      <TabsContent value="tab2">Conteúdo 2</TabsContent>
    </Tabs>,
  );
}

describe("Tabs", () => {
  it("mostra o conteúdo da aba inicial", () => {
    renderTabs();

    expect(screen.getByText("Conteúdo 1")).toBeInTheDocument();
    expect(screen.queryByText("Conteúdo 2")).not.toBeInTheDocument();
  });

  it("troca o conteúdo ao clicar em outra aba", async () => {
    const user = userEvent.setup();
    renderTabs();

    await user.click(screen.getByRole("tab", { name: "Aba 2" }));

    expect(screen.getByText("Conteúdo 2")).toBeInTheDocument();
    expect(screen.queryByText("Conteúdo 1")).not.toBeInTheDocument();
  });

  it("marca a aba ativa com aria-selected", async () => {
    const user = userEvent.setup();
    renderTabs();

    expect(screen.getByRole("tab", { name: "Aba 1" })).toHaveAttribute(
      "aria-selected",
      "true",
    );

    await user.click(screen.getByRole("tab", { name: "Aba 2" }));

    expect(screen.getByRole("tab", { name: "Aba 2" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "Aba 1" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("a aba ativa fica com aria-selected e a outra não", () => {
    renderTabs();

    expect(screen.getByRole("tab", { name: "Aba 1" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "Aba 2" })).toHaveAttribute(
      "aria-selected",
      "false",
    );
  });

  it("as setas movem o foco e a seleção entre as abas", async () => {
    const user = userEvent.setup();
    renderTabs();

    await user.tab();
    await user.keyboard("{ArrowRight}");

    expect(screen.getByRole("tab", { name: "Aba 2" })).toHaveFocus();
    expect(screen.getByRole("tab", { name: "Aba 2" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByText("Conteúdo 2")).toBeInTheDocument();
  });

  it("a aba tem 42px de altura", () => {
    renderTabs();

    expect(screen.getByRole("tab", { name: "Aba 1" })).toHaveClass("h-10.5");
  });

  describe("contagem", () => {
    it("mostra a contagem em pílula depois do rótulo", () => {
      const { container } = render(
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a" count={12}>
              Admins
            </TabsTrigger>
            <TabsTrigger value="b">Papéis</TabsTrigger>
          </TabsList>
        </Tabs>,
      );

      expect(container.querySelector("[data-tabs-count]")).toHaveTextContent(
        "12",
      );
      expect(container.querySelectorAll("[data-tabs-count]")).toHaveLength(1);
    });

    it("mostra o zero (a contagem 0 não some)", () => {
      const { container } = render(
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a" count={0}>
              Admins
            </TabsTrigger>
          </TabsList>
        </Tabs>,
      );

      expect(container.querySelector("[data-tabs-count]")).toHaveTextContent(
        "0",
      );
    });
  });

  describe("indicador deslizante", () => {
    beforeEach(() => {
      Object.defineProperties(HTMLElement.prototype, {
        offsetLeft: {
          configurable: true,
          get(this: HTMLElement) {
            return Number(this.dataset.left ?? 0);
          },
        },
        offsetWidth: {
          configurable: true,
          get(this: HTMLElement) {
            return Number(this.dataset.width ?? 0);
          },
        },
      });
    });

    afterEach(() => {
      Reflect.deleteProperty(HTMLElement.prototype, "offsetLeft");
      Reflect.deleteProperty(HTMLElement.prototype, "offsetWidth");
    });

    function renderMeasured() {
      return render(
        <Tabs defaultValue="a">
          <TabsList>
            <TabsTrigger value="a" data-left="0" data-width="60">
              A
            </TabsTrigger>
            <TabsTrigger value="b" data-left="64" data-width="90">
              B
            </TabsTrigger>
          </TabsList>
        </Tabs>,
      );
    }

    function indicator(container: HTMLElement) {
      const element = container.querySelector<HTMLElement>(
        "[data-tabs-indicator]",
      );
      if (!element) throw new Error("sem indicador");
      return element;
    }

    it("nasce sobre a aba ativa, escondido do leitor de tela", () => {
      const { container } = renderMeasured();

      expect(indicator(container)).toHaveAttribute("aria-hidden", "true");
      expect(indicator(container).style.transform).toBe("translateX(0px)");
      expect(indicator(container).style.width).toBe("60px");
      expect(indicator(container).style.opacity).toBe("1");
    });

    it("não copia a altura da aba: o traço tem os 2px próprios", () => {
      const { container } = renderMeasured();

      expect(indicator(container).style.height).toBe("");
      expect(indicator(container)).toHaveClass("h-0.5");
    });

    it("desliza até a aba clicada, com a largura dela", async () => {
      const user = userEvent.setup();
      const { container } = renderMeasured();

      await user.click(screen.getByRole("tab", { name: "B" }));

      await waitFor(() => {
        expect(indicator(container).style.transform).toBe("translateX(64px)");
      });
      expect(indicator(container).style.width).toBe("90px");
    });

    it("só liga a transição depois da primeira medição", async () => {
      const { container } = renderMeasured();

      expect(indicator(container)).not.toHaveAttribute("data-ready");

      await waitFor(() => {
        expect(indicator(container)).toHaveAttribute("data-ready", "true");
      });
    });

    it("para de observar a lista ao desmontar", () => {
      const disconnect = vi.spyOn(MutationObserver.prototype, "disconnect");
      const { unmount } = renderMeasured();

      unmount();

      expect(disconnect).toHaveBeenCalled();
      disconnect.mockRestore();
    });

    it("sem transição com movimento reduzido", () => {
      const { container } = renderMeasured();

      expect(indicator(container)).toHaveClass("motion-reduce:transition-none");
    });
  });
});
