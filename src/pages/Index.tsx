import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Heart, Search, Shield, MessageCircle, Sparkles, ArrowRight, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import heroImage from "@/assets/hero-romantic.jpg";

const features = [
  {
    icon: Heart,
    title: "Compatibilidade Real",
    description: "Nosso sistema analisa estilo de vida, valores e objetivos para encontrar conexões genuínas.",
  },
  {
    icon: Shield,
    title: "Segurança & Privacidade",
    description: "Seus dados são protegidos. Controle quem vê seu perfil e bloqueie quem desejar.",
  },
  {
    icon: MessageCircle,
    title: "Contato Inteligente",
    description: "Comece com mensagens pré-definidas gratuitas e evolua para chat livre quando sentir conexão.",
  },
  {
    icon: Sparkles,
    title: "Perfis Detalhados",
    description: "Conheça a pessoa além da foto: estilo de vida, valores, objetivos e muito mais.",
  },
];

const stats = [
  { value: "50K+", label: "Usuários ativos" },
  { value: "12K+", label: "Matches feitos" },
  { value: "3K+", label: "Casais formados" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Casal romântico ao pôr do sol"
            className="w-full h-full object-cover"
            width={1920}
            height={1080}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/30 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm border border-primary/30 mb-6"
            >
              <Star className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-primary-foreground">Conexões baseadas em compatibilidade real</span>
            </motion.div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-primary-foreground leading-tight">
              Encontre quem{" "}
              <span className="italic text-rose-medium">combina</span>{" "}
              com você
            </h1>
            <p className="mt-6 text-lg md:text-xl text-primary-foreground/80 max-w-lg font-body">
              Mais do que aparência — encontre alguém que compartilhe seus valores, estilo de vida e sonhos.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base px-8 rounded-full shadow-[var(--shadow-soft)]" asChild>
                <Link to="/register">
                  Começar agora
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-base px-8 rounded-full bg-card/10 backdrop-blur-sm border-primary-foreground/30 text-primary-foreground hover:bg-card/20 hover:text-primary-foreground" asChild>
                <Link to="/browse">
                  <Search className="w-5 h-5 mr-2" />
                  Explorar perfis
                </Link>
              </Button>
            </div>

            <div className="mt-12 flex gap-8">
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  <div className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground">{stat.value}</div>
                  <div className="text-sm text-primary-foreground/60">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-blush">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Por que o <span className="text-primary">JWinsync</span>?
            </h2>
            <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
              Acreditamos que grandes relacionamentos começam com valores compartilhados.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-card shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-heading font-semibold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Como funciona
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { step: "1", title: "Crie seu perfil", desc: "Compartilhe seus valores, estilo de vida e o que busca em um parceiro." },
              { step: "2", title: "Descubra conexões", desc: "Explore perfis compatíveis e demonstre interesse com mensagens ou curtidas." },
              { step: "3", title: "Conecte-se", desc: "Quando houver match, desbloqueie o chat e comece a conversar de verdade." },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-heading font-bold mx-auto mb-4 shadow-[var(--shadow-soft)]">
                  {item.step}
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden" style={{ background: "var(--gradient-hero)" }}>
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Users className="w-12 h-12 text-primary-foreground/80 mx-auto mb-6" />
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-primary-foreground">
              Sua próxima grande história{" "}
              <span className="italic">começa aqui</span>
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/80 max-w-lg mx-auto">
              Junte-se a milhares de pessoas que encontraram conexões significativas.
            </p>
            <Button
              size="lg"
              variant="secondary"
              className="mt-8 text-base px-10 rounded-full"
              asChild
            >
              <Link to="/register">
                Criar minha conta grátis
                <Heart className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-card border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-primary fill-primary" />
              <span className="font-heading font-bold text-foreground">JWinsync</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 JWinsync. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
