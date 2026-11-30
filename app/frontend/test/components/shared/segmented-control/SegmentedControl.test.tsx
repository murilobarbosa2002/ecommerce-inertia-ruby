import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import SegmentedControl from "@/components/shared/segmented-control/SegmentedControl";

const options = [
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
  { value: "90d", label: "90d" },
];

describe("SegmentedControl", () => {
  it("é um grupo de rádio com nome acessível e uma opção por item", () => {
    render(<SegmentedControl label="Período" options={options} />);

    expect(
      screen.getByRole("radiogroup", { name: "Período" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  it("marca a opção do valor inicial", () => {
    render(
      <SegmentedControl label="Período" options={options} defaultValue="30d" />,
    );

    expect(screen.getByRole("radio", { name: "30d" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "7d" })).not.toBeChecked();
  });

  it("troca a opção ao clicar e avisa a mudança", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <SegmentedControl
        label="Período"
        options={options}
        defaultValue="7d"
        onValueChange={onValueChange}
      />,
    );

    await user.click(screen.getByRole("radio", { name: "90d" }));

    expect(onValueChange).toHaveBeenCalledWith("90d");
    expect(screen.getByRole("radio", { name: "90d" })).toBeChecked();
  });

  it("as setas movem o foco entre as opções, e só a marcada entra na ordem de Tab", async () => {
    const user = userEvent.setup();
    render(
      <SegmentedControl label="Período" options={options} defaultValue="7d" />,
    );

    await user.tab();
    expect(screen.getByRole("radio", { name: "7d" })).toHaveFocus();

    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("radio", { name: "30d" })).toHaveFocus();
  });

  it("a barra de espaço marca a opção focada", async () => {
    const user = userEvent.setup();
    render(
      <SegmentedControl label="Período" options={options} defaultValue="7d" />,
    );

    await user.tab();
    await user.keyboard("{ArrowRight}");
    await user.keyboard(" ");

    expect(screen.getByRole("radio", { name: "30d" })).toBeChecked();
  });

  it("uma opção desabilitada não é marcada ao clicar", async () => {
    const user = userEvent.setup();
    render(
      <SegmentedControl
        label="Período"
        options={options}
        defaultValue="7d"
        disabled
      />,
    );

    await user.click(screen.getByRole("radio", { name: "30d" }));

    expect(screen.getByRole("radio", { name: "7d" })).toBeChecked();
  });

  describe("polegar deslizante", () => {
    beforeEach(() => {
      Object.defineProperties(HTMLElement.prototype, {
        offsetLeft: {
          configurable: true,
          get(this: HTMLElement) {
            return this.textContent === "30d" ? 40 : 4;
          },
        },
        offsetTop: {
          configurable: true,
          get() {
            return 4;
          },
        },
        offsetWidth: {
          configurable: true,
          get(this: HTMLElement) {
            return this.textContent === "30d" ? 44 : 36;
          },
        },
      });
    });

    afterEach(() => {
      Reflect.deleteProperty(HTMLElement.prototype, "offsetLeft");
      Reflect.deleteProperty(HTMLElement.prototype, "offsetTop");
      Reflect.deleteProperty(HTMLElement.prototype, "offsetWidth");
    });

    it("fica sobre a opção marcada e acompanha a troca", async () => {
      const user = userEvent.setup();
      const { container } = render(
        <SegmentedControl
          label="Período"
          options={options}
          defaultValue="7d"
        />,
      );
      const thumb = container.querySelector<HTMLElement>(
        "[data-segmented-thumb]",
      );
      expect(thumb?.style.transform).toBe("translate(4px, 4px)");
      expect(thumb).toHaveAttribute("aria-hidden", "true");

      await user.click(screen.getByRole("radio", { name: "30d" }));

      await waitFor(() => {
        expect(thumb?.style.transform).toBe("translate(40px, 4px)");
      });
      expect(thumb?.style.width).toBe("44px");
    });

    it("sem transição com movimento reduzido", () => {
      const { container } = render(
        <SegmentedControl
          label="Período"
          options={options}
          defaultValue="7d"
        />,
      );

      expect(container.querySelector("[data-segmented-thumb]")).toHaveClass(
        "motion-reduce:transition-none",
      );
    });
  });
});
