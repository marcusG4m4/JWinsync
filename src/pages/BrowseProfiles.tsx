import { useState } from "react";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import { supabase } from "@/lib/supabase";
import { useQuery } from "@tanstack/react-query";
import { mockProfiles } from "@/data/mockProfiles";

const BrowseProfiles = () => {
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    gender: "all",
    goal: "all",
    lifestyle: "all",
    ageMin: "",
    ageMax: "",
  });

  // Busca os dados do Supabase
  const { data: dbProfiles = [], isLoading, error } = useQuery({
    queryKey: ['profiles'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*');
      
      if (error) throw error;
      return data;
    }
  });

  // Usa mockProfiles se o banco estiver vazio
  const profiles = dbProfiles && dbProfiles.length > 0 ? dbProfiles : mockProfiles;

  const filteredProfiles = profiles.filter((p: any) => {
    if (searchTerm && !p.name.toLowerCase().includes(searchTerm.toLowerCase()) && !p.city.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    if (filters.gender !== "all" && p.gender !== filters.gender) return false;
    if (filters.goal !== "all" && p.goal !== filters.goal) return false;
    if (filters.lifestyle !== "all" && p.lifestyle !== filters.lifestyle) return false;
    if (filters.ageMin && p.age < parseInt(filters.ageMin)) return false;
    if (filters.ageMax && p.age > parseInt(filters.ageMax)) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-foreground">
              Explorar perfis
            </h1>
            <p className="mt-2 text-muted-foreground">Encontre alguém especial baseado em compatibilidade real.</p>
          </motion.div>

          {/* Search & Filter bar */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nome ou cidade..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 rounded-full"
              />
            </div>
            <Button
              variant={showFilters ? "default" : "outline"}
              className="rounded-full"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="w-4 h-4 mr-2" />
              Filtros
            </Button>
          </div>

          {/* Filters */}
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 p-6 bg-card rounded-2xl border border-border shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-semibold text-foreground">Filtros</h3>
                <button onClick={() => setFilters({ gender: "all", goal: "all", lifestyle: "all", ageMin: "", ageMax: "" })} className="text-sm text-primary hover:underline">
                  Limpar filtros
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <Select value={filters.gender} onValueChange={(v) => setFilters({ ...filters, gender: v })}>
                  <SelectTrigger><SelectValue placeholder="Gênero" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="Feminino">Feminino</SelectItem>
                    <SelectItem value="Masculino">Masculino</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filters.goal} onValueChange={(v) => setFilters({ ...filters, goal: v })}>
                  <SelectTrigger><SelectValue placeholder="Objetivo" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="Relacionamento sério">Relacionamento sério</SelectItem>
                    <SelectItem value="Amizade">Amizade</SelectItem>
                    <SelectItem value="Conhecer pessoas">Conhecer pessoas</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filters.lifestyle} onValueChange={(v) => setFilters({ ...filters, lifestyle: v })}>
                  <SelectTrigger><SelectValue placeholder="Estilo de vida" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todos</SelectItem>
                    <SelectItem value="Ativo">Ativo</SelectItem>
                    <SelectItem value="Fitness">Fitness</SelectItem>
                    <SelectItem value="Sedentário">Sedentário</SelectItem>
                  </SelectContent>
                </Select>
                <Input
                  type="number"
                  placeholder="Idade mín"
                  value={filters.ageMin}
                  onChange={(e) => setFilters({ ...filters, ageMin: e.target.value })}
                />
                <Input
                  type="number"
                  placeholder="Idade máx"
                  value={filters.ageMax}
                  onChange={(e) => setFilters({ ...filters, ageMax: e.target.value })}
                />
              </div>
            </motion.div>
          )}

          {/* Loading state */}
          {isLoading && (
            <div className="mt-16 text-center">
              <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-4" />
              <p className="text-lg text-muted-foreground">Carregando perfis reais...</p>
            </div>
          )}

          {/* Error state */}
          {error && (
            <div className="mt-16 text-center text-destructive">
              <X className="w-12 h-12 mx-auto mb-4" />
              <p className="text-lg font-semibold">Erro ao carregar dados do Supabase.</p>
              <p className="text-sm opacity-80">Verifique se sua URL e Anon Key no arquivo .env.local estão corretas.</p>
            </div>
          )}

          {/* Profile Grid */}
          {!isLoading && !error && (
            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
              {filteredProfiles.map((profile: any, i: number) => (
                <ProfileCard key={profile.id} profile={profile} index={i} />
              ))}
            </div>
          )}

          {!isLoading && !error && filteredProfiles.length === 0 && (
            <div className="mt-16 text-center">
              <X className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-lg text-muted-foreground">Nenhum perfil encontrado com esses filtros.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrowseProfiles;
