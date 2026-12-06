import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import ErrorScreen from "@/components/admin/error-screen/ErrorScreen";

describe("ErrorScreen", () => {
  it("é a região principal da página, sem menu nem barra do painel", () => {
    render(
      <ErrorScreen>
        <p>conteúdo</p>
      </ErrorScreen>,
    );

    const main = screen.getByRole("main");
    expect(main).toHaveTextContent("conteúdo");
    expect(screen.queryByRole("navigation")).toBeNull();
    expect(screen.queryByRole("banner")).toBeNull();
  });
});
