import { render, screen, waitFor } from "@testing-library/react";
import Home from "../pages/Home";
import { AppThemeProvider } from "../contexts/ThemeContext";
import { MemoryRouter } from "react-router-dom";

describe("Home Page", () => {
  test("renders initial pokemons", async () => {
    render(
      <AppThemeProvider>
        <MemoryRouter>
          <Home />
        </MemoryRouter>
      </AppThemeProvider>
    );

    await waitFor(() =>
      expect(screen.getByText(/bulbasaur/i)).toBeInTheDocument()
    );
  });
});
