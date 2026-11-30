import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import Button from "@/components/shared/button/Button";

describe("Button", () => {
  it("renderiza o conteúdo e repassa props nativas", () => {
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Entrar</Button>);

    screen.getByRole("button", { name: "Entrar" }).click();

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("aplica a className passada junto da variante", () => {
    render(<Button className="max-w-sm">Entrar</Button>);

    expect(screen.getByRole("button")).toHaveClass("max-w-sm");
  });

  it("fica desabilitado quando disabled é passado", () => {
    render(<Button disabled>Entrar</Button>);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("usa a variante primary, sem largura cheia, por padrão", () => {
    render(<Button>Entrar</Button>);

    const button = screen.getByRole("button");
    expect(button).toHaveClass("bg-accent");
    expect(button).not.toHaveClass("w-full");
  });

  it("fullWidth ocupa a largura toda", () => {
    render(<Button fullWidth>Entrar</Button>);

    expect(screen.getByRole("button")).toHaveClass("w-full");
  });

  it("intent=ghost não tem fundo sólido", () => {
    render(<Button intent="ghost">Sair</Button>);

    const button = screen.getByRole("button");
    expect(button).not.toHaveClass("bg-accent");
    expect(button).toHaveClass("text-fg-muted");
  });

  it.each([
    ["secondary", "bg-surface-muted"],
    ["outline", "border-line-strong"],
    ["danger", "bg-danger-solid"],
  ] as const)("intent=%s aplica a classe %s", (intent, expectedClass) => {
    render(<Button intent={intent}>Ação</Button>);

    expect(screen.getByRole("button")).toHaveClass(expectedClass);
  });

  it.each([
    ["sm", "h-7"],
    ["md", "h-8"],
    ["lg", "h-10"],
    ["icon", "size-7.5"],
  ] as const)("size=%s aplica a classe %s", (size, expectedClass) => {
    render(<Button size={size}>Ação</Button>);

    expect(screen.getByRole("button")).toHaveClass(expectedClass);
  });

  describe("loading", () => {
    it("desabilita o botão e marca aria-busy", () => {
      render(<Button loading>Salvar</Button>);

      const button = screen.getByRole("button", { name: "Salvar" });
      expect(button).toBeDisabled();
      expect(button).toHaveAttribute("aria-busy", "true");
    });

    it("mostra o spinner sem esconder o rótulo", () => {
      const { container } = render(<Button loading>Salvar</Button>);

      expect(container.querySelector("[data-spinner]")).toBeInTheDocument();
      expect(screen.getByText("Salvar")).toBeInTheDocument();
    });

    it("não renderiza spinner nem aria-busy quando não está carregando", () => {
      const { container } = render(<Button>Salvar</Button>);

      expect(container.querySelector("[data-spinner]")).not.toBeInTheDocument();
      expect(screen.getByRole("button")).not.toHaveAttribute("aria-busy");
    });

    it("não chama onClick enquanto carrega", () => {
      const onClick = vi.fn();
      render(
        <Button loading onClick={onClick}>
          Salvar
        </Button>,
      );

      screen.getByRole("button").click();

      expect(onClick).not.toHaveBeenCalled();
    });

    describe("largura", () => {
      afterEach(() => {
        vi.restoreAllMocks();
      });

      function stubWidth(width: number) {
        vi.spyOn(
          HTMLElement.prototype,
          "getBoundingClientRect",
        ).mockReturnValue({
          width,
        } as DOMRect);
      }

      it("trava a largura de antes do carregamento e solta depois", () => {
        stubWidth(120);
        const { rerender } = render(<Button>Salvar</Button>);

        rerender(<Button loading>Salvando…</Button>);
        expect(screen.getByRole("button").style.minWidth).toBe("120px");

        rerender(<Button>Salvar</Button>);
        expect(screen.getByRole("button").style.minWidth).toBe("");
      });

      it("não trava nada quando já nasce carregando", () => {
        stubWidth(120);
        render(<Button loading>Salvando…</Button>);

        expect(screen.getByRole("button").style.minWidth).toBe("");
      });
    });
  });

  it("o primário leva o brilho que varre, o filete claro e a sombra de acento", () => {
    render(<Button>Salvar</Button>);

    expect(screen.getByRole("button")).toHaveClass("button-shine");
    expect(screen.getByRole("button").className).toContain(
      "inset_0_1px_0_rgb(255_255_255/0.18)",
    );
  });

  it("os outros tipos não levam o brilho que varre", () => {
    render(<Button intent="secondary">Salvar</Button>);

    expect(screen.getByRole("button")).not.toHaveClass("button-shine");
  });

  it("encolhe a 97% ao ser pressionado", () => {
    render(<Button>Salvar</Button>);

    expect(screen.getByRole("button")).toHaveClass("active:scale-97");
  });

  it("o secundário tem fundo surface-muted e borda line-strong", () => {
    render(<Button intent="secondary">Salvar</Button>);

    expect(screen.getByRole("button")).toHaveClass(
      "bg-surface-muted",
      "border-line-strong",
    );
  });
});
