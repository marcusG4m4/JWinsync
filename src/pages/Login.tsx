import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, LogIn, Mail, Lock, Loader2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ToastAction } from "@/components/ui/toast";
import Navbar from "@/components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";

const Login = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleResendConfirmation = async (email: string) => {
    if (!email) return;
    setResendLoading(true);
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: email,
      });

      if (error) throw error;

      toast({
        title: "E-mail reenviado",
        description: "Enviamos um novo link de confirmação para sua caixa de entrada.",
      });
    } catch (error: any) {
      toast({
        title: "Erro ao reenviar",
        description: error.message || "Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setResendLoading(false);
    }
  };

  useEffect(() => {
    // Verificar se já está logado
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate("/browse");
      }
    };
    checkSession();
  }, [navigate]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha e-mail e senha.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);

    try {
      console.log("Tentando login para:", cleanEmail);
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: password,
      });

      if (error) {
        console.error("Erro retornado pelo Supabase:", error);

        if (error.message.includes("Email not confirmed") || error.message.includes("Email confirmation")) {
          toast({
            title: "E-mail não confirmado",
            description: "Você precisa confirmar seu e-mail antes de entrar.",
            variant: "destructive",
            action: (
              <ToastAction 
                altText="Reenviar e-mail" 
                onClick={() => handleResendConfirmation(cleanEmail)}
                disabled={resendLoading}
              >
                {resendLoading ? "Enviando..." : "Reenviar"}
              </ToastAction>
            ),
          });
          return;
        }

        if (error.message.includes("Invalid login credentials")) {
          toast({
            title: "Credenciais inválidas",
            description: "E-mail ou senha incorretos. Verifique os dados e tente novamente.",
            variant: "destructive",
          });
          return;
        }

        throw error;
      }

      console.log("Resultado do login (data):", data);

      if (data?.session) {
        toast({
          title: "Login realizado com sucesso!",
          description: "Bem-vindo(a) de volta.",
        });
        navigate("/browse");
      } else {
        console.warn("Login bem-sucedido mas sem sessão. Verifique se o e-mail foi confirmado.");
        toast({
          title: "Sessão não iniciada",
          description: "O login foi aceito, mas a sessão não foi criada. Por favor, confirme seu e-mail.",
          variant: "destructive",
          action: (
            <ToastAction 
              altText="Reenviar e-mail" 
              onClick={() => handleResendConfirmation(cleanEmail)}
              disabled={resendLoading}
            >
              {resendLoading ? "Enviando..." : "Reenviar"}
            </ToastAction>
          ),
        });
      }
    } catch (error: any) {
      console.error("Erro capturado no catch:", error);
      toast({
        title: "Erro ao entrar",
        description: error.message || "Ocorreu um erro inesperado. Tente novamente mais tarde.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-md">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Heart className="w-12 h-12 text-primary mx-auto mb-4 fill-primary" />
            <h1 className="text-3xl font-heading font-bold text-foreground">Entrar no JWinsync</h1>
            <p className="text-muted-foreground mt-2">Encontre sua conexão real hoje.</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card rounded-2xl border border-border shadow-[var(--shadow-card)] p-8"
          >
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  E-mail
                </label>
                <Input
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="rounded-xl"
                  required
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-foreground flex items-center gap-2">
                    <Lock className="w-4 h-4 text-primary" />
                    Senha
                  </label>
                  <button type="button" className="text-xs text-primary hover:underline">
                    Esqueceu a senha?
                  </button>
                </div>
                <Input
                  type="password"
                  placeholder="********"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="rounded-xl"
                  required
                />
              </div>

              <Button type="submit" className="w-full rounded-full mt-6" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Entrando...
                  </>
                ) : (
                  <>
                    Entrar
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground">
                Não tem uma conta?{" "}
                <Link to="/register" className="text-primary font-semibold hover:underline">
                  Cadastre-se agora
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Login;
