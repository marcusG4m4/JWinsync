import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Heart, Menu, X, User, LogIn, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [session, setSession] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <Heart className="w-7 h-7 text-primary fill-primary group-hover:scale-110 transition-transform" />
            <span className="text-xl font-heading font-bold text-foreground">
              JWinsync
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-6">
            <Link to="/browse" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              Explorar
            </Link>
            
            {session ? (
              <>
                <Link to={`/profile/${session.user.id}`} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                  Meu Perfil
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Button variant="outline" size="sm" asChild>
                  <Link to="/login">
                    <LogIn className="w-4 h-4 mr-2" />
                    Entrar
                  </Link>
                </Button>
                <Button size="sm" asChild>
                  <Link to="/register">
                    <User className="w-4 h-4 mr-2" />
                    Criar conta
                  </Link>
                </Button>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-foreground"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-card border-b border-border"
          >
            <div className="container mx-auto px-4 py-4 flex flex-col gap-3">
              <Link to="/browse" className="text-sm font-medium text-muted-foreground hover:text-primary py-2" onClick={() => setIsOpen(false)}>
                Explorar
              </Link>
              
              {session ? (
                <>
                  <Link 
                    to={`/profile/${session.user.id}`} 
                    className="text-sm font-medium text-muted-foreground hover:text-primary py-2" 
                    onClick={() => setIsOpen(false)}
                  >
                    Meu Perfil
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="text-sm font-medium text-muted-foreground hover:text-primary py-2 text-left"
                  >
                    Sair
                  </button>
                </>
              ) : (
                <>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/login" onClick={() => setIsOpen(false)}>Entrar</Link>
                  </Button>
                  <Button size="sm" asChild>
                    <Link to="/register" onClick={() => setIsOpen(false)}>Criar conta</Link>
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
