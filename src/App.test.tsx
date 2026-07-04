import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders the Venlare hero", () => {
  render(<App />);

  expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
    "Seu concorrente já aparece no Google. Você ainda não.",
  );
});
