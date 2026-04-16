import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import Login from "../pages/Login";
import { BrowserRouter } from "react-router-dom";
import { supabase } from "../lib/supabase";

// Mock do supabase
vi.mock("../lib/supabase", () => ({
  supabase: {
    auth: {
      getSession: vi.fn().mockResolvedValue({ data: { session: null }, error: null }),
      signInWithPassword: vi.fn(),
    },
  },
}));

// Mock do hook useToast
const mockToast = vi.fn();
vi.mock("../hooks/use-toast", () => ({
  useToast: () => ({
    toast: mockToast,
  }),
}));

// Mock do components/Navbar para evitar problemas com links
vi.mock("../components/Navbar", () => ({
  default: () => <nav>Navbar Mock</nav>,
}));

describe("Login Page - Validação de E-mail não confirmado", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve exibir toast de erro quando o Supabase retorna 'Email not confirmed'", async () => {
    (supabase.auth.signInWithPassword as any).mockResolvedValueOnce({
      data: { user: null, session: null },
      error: { message: "Email not confirmed" },
    });

    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    const emailInput = screen.getByPlaceholderText("seu@email.com");
    const passwordInput = screen.getByPlaceholderText("********");
    const loginButton = screen.getByRole("button", { name: /entrar/i });

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "E-mail não confirmado",
          description: expect.stringContaining("Você precisa confirmar seu e-mail"),
          variant: "destructive",
        })
      );
    });
  });

  it("deve exibir toast de erro quando o Supabase retorna sucesso mas sem sessão (e-mail pendente)", async () => {
    (supabase.auth.signInWithPassword as any).mockResolvedValueOnce({
      data: { user: { id: "123" }, session: null },
      error: null,
    });

    render(
      <BrowserRouter>
        <Login />
      </BrowserRouter>
    );

    const emailInput = screen.getByPlaceholderText("seu@email.com");
    const passwordInput = screen.getByPlaceholderText("********");
    const loginButton = screen.getByRole("button", { name: /entrar/i });

    fireEvent.change(emailInput, { target: { value: "test@example.com" } });
    fireEvent.change(passwordInput, { target: { value: "password123" } });
    fireEvent.click(loginButton);

    await waitFor(() => {
      expect(mockToast).toHaveBeenCalledWith(
        expect.objectContaining({
          title: "Sessão não iniciada",
          description: expect.stringContaining("O login foi aceito, mas a sessão não foi criada"),
          variant: "destructive",
        })
      );
    });
  });
});
