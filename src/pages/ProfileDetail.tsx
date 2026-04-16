import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Heart, MessageCircle, Ruler, Weight, Baby, Church, Target, Dumbbell, Wine, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useQuery } from "@tanstack/react-query";
import { Loader2, X } from "lucide-react";

const predefinedMessages = [
  "Gostei do seu perfil! 😊",
  "Temos interesses em comum! 🌟",
  "Quero te conhecer melhor! 💬",
  "Adorei sua bio! ✨",
];

const ProfileDetail = () => {
  const { id } = useParams();
  const [sentMessage, setSentMessage] = useState<string | null>(null);

  const { data: profile, isLoading, error } = useQuery({
    queryKey: ['profile', id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', id)
        .single();
      
      if (error) throw error;
      return data;
    },
    enabled: !!id
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">Carregando perfil...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex items-center justify-center min-h-[80vh]">
          <div className="text-center">
            <X className="w-12 h-12 text-destructive mx-auto mb-4" />
            <p className="text-xl text-muted-foreground">Perfil não encontrado</p>
            <Button asChild className="mt-4 rounded-full">
              <Link to="/browse">Voltar</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const infoItems = [
    { icon: Ruler, label: "Altura", value: profile.height ? `${profile.height} cm` : "Não informado" },
    { icon: Weight, label: "Peso", value: profile.weight ? `${profile.weight} kg` : "Não informado" },
    { icon: Dumbbell, label: "Estilo de vida", value: profile.lifestyle || "Não informado" },
    { icon: Baby, label: "Deseja filhos", value: profile.wantsKids || profile.wants_kids || "Não informado" },
    { icon: Church, label: "Religião", value: profile.religion || "Não informado" },
    { icon: Target, label: "Objetivo", value: profile.goal || "Não informado" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <Link to="/browse" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6">
            <ArrowLeft className="w-4 h-4" />
            Voltar
          </Link>

          <div className="grid lg:grid-cols-5 gap-8">
            {/* Photos */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2"
            >
              <div className="rounded-2xl overflow-hidden shadow-[var(--shadow-elevated)]">
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="w-full aspect-[3/4] object-cover"
                />
              </div>
              {profile.photos && profile.photos.length > 1 && (
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {profile.photos.slice(1).map((photo: string, i: number) => (
                    <div key={i} className="rounded-xl overflow-hidden">
                      <img src={photo} alt="" className="w-full aspect-square object-cover" loading="lazy" />
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-3 space-y-6"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
                      {profile.name}, {profile.age}
                    </h1>
                    <div className="flex items-center gap-1 text-muted-foreground mt-1">
                      <MapPin className="w-4 h-4" />
                      <span>{profile.city}{profile.state ? `, ${profile.state}` : ""}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="icon" variant="outline" className="rounded-full w-12 h-12">
                      <Heart className="w-5 h-5" />
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2 mt-4">
                  {profile.goal && <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm font-medium">{profile.goal}</span>}
                  {profile.gender && <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">{profile.gender}</span>}
                  {profile.orientation && <span className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">{profile.orientation}</span>}
                </div>
              </div>

              {/* Bio */}
              <div className="p-6 bg-card rounded-2xl border border-border shadow-[var(--shadow-card)]">
                <h3 className="font-heading font-semibold text-foreground mb-2">Sobre</h3>
                <p className="text-muted-foreground leading-relaxed">{profile.bio || "Nenhuma biografia informada."}</p>
              </div>

              {/* Details */}
              <div className="p-6 bg-card rounded-2xl border border-border shadow-[var(--shadow-card)]">
                <h3 className="font-heading font-semibold text-foreground mb-4">Informações</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {infoItems.map((item) => (
                    <div key={item.label} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">{item.label}</div>
                        <div className="text-sm font-medium text-foreground">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div className="p-6 bg-card rounded-2xl border border-border shadow-[var(--shadow-card)]">
                <h3 className="font-heading font-semibold text-foreground mb-2">Enviar mensagem</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Envie uma mensagem rápida gratuita ou desbloqueie o chat livre.
                </p>

                {sentMessage ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-4 bg-secondary rounded-xl text-center"
                  >
                    <Send className="w-6 h-6 text-primary mx-auto mb-2" />
                    <p className="text-sm font-medium text-foreground">Mensagem enviada!</p>
                    <p className="text-xs text-muted-foreground mt-1">"{sentMessage}"</p>
                  </motion.div>
                ) : (
                  <div className="space-y-2">
                    {predefinedMessages.map((msg) => (
                      <button
                        key={msg}
                        onClick={() => setSentMessage(msg)}
                        className="w-full text-left px-4 py-3 rounded-xl border border-border hover:border-primary hover:bg-secondary transition-all text-sm text-foreground"
                      >
                        {msg}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-4 pt-4 border-t border-border">
                  <Button className="w-full rounded-full" variant="default">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Desbloquear chat livre — Premium
                  </Button>
                  <p className="text-xs text-muted-foreground text-center mt-2">
                    Converse sem limites após ativar o plano premium.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDetail;
