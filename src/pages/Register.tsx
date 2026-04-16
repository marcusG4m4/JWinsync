import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight, ArrowLeft, User, MapPin, Camera, BookOpen, Dumbbell, Target, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { uploadProfilePhoto } from "@/lib/storage";
import { useToast } from "@/hooks/use-toast";

const steps = [
  { title: "Criação de conta", icon: User },
  { title: "Dados pessoais", icon: User },
  { title: "Localização", icon: MapPin },
  { title: "Sobre você", icon: BookOpen },
  { title: "Estilo de vida", icon: Dumbbell },
  { title: "Objetivos", icon: Target },
];

const Register = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "", age: "", height: "", weight: "", gender: "", orientation: "",
    city: "", state: "",
    bio: "", photo: "", photos: [] as string[],
    lifestyle: "", wantsKids: "", religion: "",
    goal: "",
  });

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate("/browse");
      }
    };
    checkSession();
  }, [navigate]);

  const updateField = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Gerar prévia local imediata
    const localUrl = URL.createObjectURL(file);
    updateField("photo", localUrl);

    setUploading(true);
    try {
      const url = await uploadProfilePhoto(file);
      if (url) {
        updateField("photo", url);
        updateField("photos", [url]);
        toast({
          title: "Foto carregada com sucesso!",
          variant: "default",
        });
      } else {
        throw new Error("Falha ao obter URL da imagem");
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Erro ao carregar foto",
        description: "Não foi possível enviar sua imagem. Verifique sua conexão.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async () => {
    const cleanEmail = formData.email.trim();
    if (!cleanEmail || !formData.password) {
      setStep(0);
      toast({
        title: "Campos obrigatórios",
        description: "E-mail e senha são necessários para criar sua conta.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      // 1. PRIMEIRO: Criar o usuário no Auth do Supabase
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: cleanEmail,
        password: formData.password,
      });

      if (authError) {
        if (authError.message.includes("already registered")) {
          toast({
            title: "Usuário já cadastrado",
            description: "Este e-mail já está em uso. Tente fazer login.",
            variant: "destructive",
          });
          navigate("/login");
          return;
        }
        throw authError;
      }

      const user = authData.user;

      if (!user) {
        throw new Error("Erro inesperado ao criar conta.");
      }

      // 2. SEGUNDO: Se o usuário foi criado, salvar os dados do perfil dele
      const profileData = {
        id: user.id,
        name: formData.name,
        age: formData.age ? parseInt(formData.age) : null,
        height: formData.height ? parseInt(formData.height) : null,
        weight: formData.weight ? parseInt(formData.weight) : null,
        gender: formData.gender,
        orientation: formData.orientation,
        city: formData.city,
        state: formData.state,
        bio: formData.bio,
        photo: formData.photo,
        photos: formData.photos,
        lifestyle: formData.lifestyle,
        religion: formData.religion,
        goal: formData.goal,
        wants_kids: formData.wantsKids,
      };

      // Tenta inserir o perfil. Se falhar (ex: RLS), o usuário ainda existe no Auth.
      const { error: profileError } = await supabase.from("profiles").insert([profileData]);

      if (profileError) {
        console.error("Erro detalhado do perfil:", profileError);
        // Não lançamos erro aqui para não travar o fluxo se o usuário foi criado no Auth mas o RLS bloqueou o perfil
        // (Isso acontece se o e-mail confirm estiver ON e RLS exigir auth)
        toast({
          title: "Conta criada, mas perfil pendente",
          description: "Sua conta foi criada. Por favor, confirme seu e-mail para completar seu perfil.",
        });
      }
      
      if (!authData.session) {
        toast({
          title: "Confirme seu e-mail!",
          description: "Sua conta foi criada, mas você precisa confirmá-la clicando no link enviado para seu e-mail antes de entrar.",
        });
        navigate("/login");
      } else {
        toast({
          title: "Conta criada com sucesso!",
          description: "Seu perfil foi configurado corretamente.",
        });
        navigate("/browse");
      }
    } catch (error: any) {
      console.error("Erro completo:", error);
      toast({
        title: "Erro ao criar conta",
        description: error.message || "Verifique seus dados e tente novamente.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const prev = () => setStep((s) => Math.max(s - 1, 0));
  const isLast = step === steps.length - 1;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-2xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8">
            <Heart className="w-10 h-10 text-primary mx-auto mb-4 fill-primary" />
            <h1 className="text-3xl font-heading font-bold text-foreground">Criar sua conta</h1>
            <p className="text-muted-foreground mt-2">Preencha seu perfil e encontre conexões reais.</p>
          </motion.div>

          {/* Steps indicator */}
          <div className="flex items-center justify-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${i <= step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                  {i < step ? <Check className="w-4 h-4" /> : i + 1}
                </div>
                {i < steps.length - 1 && <div className={`w-8 h-0.5 ${i < step ? "bg-primary" : "bg-muted"}`} />}
              </div>
            ))}
          </div>

          <div className="bg-card rounded-2xl border border-border shadow-[var(--shadow-card)] p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="text-xl font-heading font-semibold text-foreground mb-6 flex items-center gap-2">
                  {(() => { const Icon = steps[step].icon; return <Icon className="w-5 h-5 text-primary" />; })()}
                  {steps[step].title}
                </h2>

                {step === 0 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">E-mail</label>
                      <Input type="email" placeholder="seu@email.com" value={formData.email} onChange={(e) => updateField("email", e.target.value)} className="rounded-xl" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Senha</label>
                      <Input type="password" placeholder="********" value={formData.password} onChange={(e) => updateField("password", e.target.value)} className="rounded-xl" />
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">
                      Sua senha deve ter no mínimo 6 caracteres.
                    </p>
                  </div>
                )}

                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Nome</label>
                      <Input placeholder="Seu nome completo" value={formData.name} onChange={(e) => updateField("name", e.target.value)} className="rounded-xl" />
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">Idade</label>
                        <Input type="number" placeholder="25" value={formData.age} onChange={(e) => updateField("age", e.target.value)} className="rounded-xl" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">Altura (cm)</label>
                        <Input type="number" placeholder="170" value={formData.height} onChange={(e) => updateField("height", e.target.value)} className="rounded-xl" />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">Peso (kg)</label>
                        <Input type="number" placeholder="65" value={formData.weight} onChange={(e) => updateField("weight", e.target.value)} className="rounded-xl" />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">Gênero</label>
                        <Select value={formData.gender} onValueChange={(v) => updateField("gender", v)}>
                          <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Feminino">Feminino</SelectItem>
                            <SelectItem value="Masculino">Masculino</SelectItem>
                            <SelectItem value="Não-binário">Não-binário</SelectItem>
                            <SelectItem value="Outro">Outro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-foreground mb-1 block">Orientação</label>
                        <Select value={formData.orientation} onValueChange={(v) => updateField("orientation", v)}>
                          <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Heterossexual">Heterossexual</SelectItem>
                            <SelectItem value="Homossexual">Homossexual</SelectItem>
                            <SelectItem value="Bissexual">Bissexual</SelectItem>
                            <SelectItem value="Pansexual">Pansexual</SelectItem>
                            <SelectItem value="Outro">Outro</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Cidade</label>
                      <Input placeholder="Ex: São Paulo" value={formData.city} onChange={(e) => updateField("city", e.target.value)} className="rounded-xl" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Estado</label>
                      <Input placeholder="Ex: SP" value={formData.state} onChange={(e) => updateField("state", e.target.value)} className="rounded-xl" />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Foto de perfil</label>
                      <div className="relative group border-2 border-dashed border-border rounded-xl p-4 text-center hover:border-primary transition-colors cursor-pointer overflow-hidden min-h-[120px] flex flex-col items-center justify-center">
                        {formData.photo ? (
                          <div className="w-full h-32 relative">
                            <img src={formData.photo} alt="Preview" className="w-full h-full object-cover rounded-lg" />
                            <div className={`absolute inset-0 bg-black/40 transition-opacity flex items-center justify-center text-white text-xs ${uploading ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                              {uploading ? <Loader2 className="w-8 h-8 text-white animate-spin" /> : "Clique para trocar"}
                            </div>
                          </div>
                        ) : (
                          <>
                            {uploading ? <Loader2 className="w-8 h-8 text-primary animate-spin" /> : <Camera className="w-8 h-8 text-muted-foreground mx-auto mb-2" />}
                            <p className="text-sm text-muted-foreground">{uploading ? "Fazendo upload..." : "Clique para adicionar foto"}</p>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="absolute inset-0 opacity-0 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Biografia</label>
                      <Textarea placeholder="Conte um pouco sobre você, seus interesses e o que te torna único(a)..." value={formData.bio} onChange={(e) => updateField("bio", e.target.value)} className="rounded-xl min-h-[150px]" />
                    </div>
                  </div>
                )}

                {step === 4 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Estilo de vida</label>
                      <Select value={formData.lifestyle} onValueChange={(v) => updateField("lifestyle", v)}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Ativo">Ativo</SelectItem>
                          <SelectItem value="Fitness">Fitness</SelectItem>
                          <SelectItem value="Sedentário">Sedentário</SelectItem>
                          <SelectItem value="Moderado">Moderado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Deseja ter filhos?</label>
                      <Select value={formData.wantsKids} onValueChange={(v) => updateField("wantsKids", v)}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Sim">Sim</SelectItem>
                          <SelectItem value="Não">Não</SelectItem>
                          <SelectItem value="Talvez">Talvez</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">Religião</label>
                      <Select value={formData.religion} onValueChange={(v) => updateField("religion", v)}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Católica">Católica</SelectItem>
                          <SelectItem value="Evangélica">Evangélica</SelectItem>
                          <SelectItem value="Espírita">Espírita</SelectItem>
                          <SelectItem value="Espiritualista">Espiritualista</SelectItem>
                          <SelectItem value="Sem religião">Sem religião</SelectItem>
                          <SelectItem value="Agnóstica">Agnóstica</SelectItem>
                          <SelectItem value="Testemunha de Jeová">Testemunha de Jeová</SelectItem>
                          <SelectItem value="Outra">Outra</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                )}

                {step === 5 && (
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-1 block">O que você busca?</label>
                      <Select value={formData.goal} onValueChange={(v) => updateField("goal", v)}>
                        <SelectTrigger className="rounded-xl"><SelectValue placeholder="Selecione" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Relacionamento sério">Relacionamento sério</SelectItem>
                          <SelectItem value="Amizade">Amizade</SelectItem>
                          <SelectItem value="Conhecer pessoas">Conhecer pessoas</SelectItem>
                          <SelectItem value="Casual">Casual</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="mt-8 p-6 bg-secondary rounded-2xl text-center">
                      <Heart className="w-8 h-8 text-primary mx-auto mb-3 fill-primary animate-pulse-soft" />
                      <p className="text-foreground font-heading font-semibold">Quase lá!</p>
                      <p className="text-sm text-muted-foreground mt-1">Revise suas informações e crie sua conta para começar a encontrar pessoas incríveis.</p>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <Button variant="ghost" onClick={prev} disabled={step === 0 || loading} className="rounded-full">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Voltar
              </Button>
              {isLast ? (
                <Button onClick={handleSubmit} disabled={loading || uploading} className="rounded-full px-8">
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Criando...
                    </>
                  ) : (
                    <>
                      Criar conta
                      <Heart className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              ) : (
                <Button onClick={next} disabled={uploading} className="rounded-full px-8">
                  Próximo
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
