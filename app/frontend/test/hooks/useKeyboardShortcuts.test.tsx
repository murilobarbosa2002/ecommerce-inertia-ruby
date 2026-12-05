import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import useKeyboardShortcuts from "@/hooks/useKeyboardShortcuts";
import quickActions from "@/config/quickActions";
import {
  activeShortcuts,
  type ShortcutTarget,
} from "@/lib/shortcuts/shortcuts";

const targets = activeShortcuts(
  quickActions,
  ["manage_admins", "manage_roles", "manage_store_settings"],
  { enabled: true, bindings: {}, pinnedKeys: [] },
);

const onNavigate = vi.fn<(target: ShortcutTarget) => void>();

function Probe({ list = targets }: { list?: ShortcutTarget[] }) {
  const pending = useKeyboardShortcuts(list, onNavigate);

  return (
    <>
      <p data-testid="pending">{pending ?? "nada"}</p>
      <input aria-label="campo" />
      <button>botão</button>
    </>
  );
}

function press(
  key: string,
  init: KeyboardEventInit = {},
  target: EventTarget = document.body,
) {
  act(() => {
    target.dispatchEvent(
      new KeyboardEvent("keydown", { key, bubbles: true, ...init }),
    );
  });
}

function type(keys: string, target?: EventTarget) {
  for (const key of keys) press(key, {}, target);
}

function pending() {
  return screen.getByTestId("pending").textContent;
}

beforeEach(() => {
  vi.useFakeTimers();
  onNavigate.mockClear();
});

afterEach(() => {
  vi.useRealTimers();
  document.body.innerHTML = "";
});

describe("useKeyboardShortcuts", () => {
  it("N seguido de A navega para a página, e o prefixo fica à espera", () => {
    render(<Probe />);

    type("n");
    expect(pending()).toBe("n");

    type("a");
    expect(onNavigate).toHaveBeenCalledTimes(1);
    expect(onNavigate.mock.calls[0][0].action.key).toBe("new_admin");
    expect(pending()).toBe("nada");
  });

  it("G seguido de C vai para as configurações da loja", () => {
    render(<Probe />);

    type("gc");

    expect(onNavigate.mock.calls[0][0].action.key).toBe("store_settings");
  });

  it("maiúscula vale como minúscula", () => {
    render(<Probe />);

    press("N", { shiftKey: true });
    press("P", { shiftKey: true });

    expect(onNavigate.mock.calls[0][0].action.key).toBe("new_role");
  });

  it("a sequência expira em 1,6s e a segunda tecla deixa de valer", () => {
    render(<Probe />);

    type("n");
    expect(pending()).toBe("n");
    act(() => {
      vi.advanceTimersByTime(1599);
    });
    expect(pending()).toBe("n");
    act(() => {
      vi.advanceTimersByTime(2);
    });
    expect(pending()).toBe("nada");

    type("a");
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it("segunda tecla errada descarta o prefixo sem navegar", () => {
    render(<Probe />);

    type("nz");
    expect(pending()).toBe("nada");
    type("a");

    expect(onNavigate).not.toHaveBeenCalled();
  });

  it("tecla que não é prefixo não faz nada", () => {
    render(<Probe />);

    type("xa");

    expect(pending()).toBe("nada");
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it("nunca dispara dentro de um campo de texto", () => {
    render(<Probe />);

    const field = screen.getByLabelText("campo");
    field.focus();
    type("na", field);

    expect(pending()).toBe("nada");
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it("com um diálogo aberto, não navega por trás dele", () => {
    render(<Probe />);
    const dialog = document.createElement("div");
    dialog.setAttribute("role", "dialog");
    document.body.append(dialog);

    type("na");

    expect(onNavigate).not.toHaveBeenCalled();
  });

  it.each([
    ["Ctrl", { ctrlKey: true }],
    ["Cmd", { metaKey: true }],
    ["Alt", { altKey: true }],
  ])("ignora o prefixo com %s", (_name, modifier) => {
    render(<Probe />);

    press("n", modifier);

    expect(pending()).toBe("nada");
  });

  it("tecla segurada (repetição) não inicia a sequência", () => {
    render(<Probe />);

    act(() => {
      window.dispatchEvent(
        new KeyboardEvent("keydown", { key: "n", repeat: true }),
      );
    });

    expect(pending()).toBe("nada");
  });

  it("sem atalhos ativos, nada acontece", () => {
    render(<Probe list={[]} />);

    type("na");

    expect(pending()).toBe("nada");
    expect(onNavigate).not.toHaveBeenCalled();
  });

  it("ao desmontar, para de ouvir o teclado", () => {
    const { unmount } = render(<Probe />);
    unmount();

    type("na");

    expect(onNavigate).not.toHaveBeenCalled();
  });
});
