export interface Profile {
  id: string;
  name: string;
  age: number;
  city: string;
  state: string;
  bio: string;
  photo: string;
  photos: string[];
  height: number;
  weight: number;
  gender: string;
  orientation: string;
  lifestyle: string;
  wantsKids: string;
  religion: string;
  goal: string;
}

export const mockProfiles: Profile[] = [
  {
    id: "1",
    name: "Marina Silva",
    age: 28,
    city: "São Paulo",
    state: "SP",
    bio: "Apaixonada por viagens e gastronomia. Busco alguém que compartilhe da mesma paixão por descobrir novos sabores e lugares.",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&h=1000&fit=crop",
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&h=1000&fit=crop",
    ],
    height: 165,
    weight: 58,
    gender: "Feminino",
    orientation: "Heterossexual",
    lifestyle: "Ativo",
    wantsKids: "Sim",
    religion: "Católica",
    goal: "Relacionamento sério",
  },
  {
    id: "2",
    name: "Lucas Oliveira",
    age: 32,
    city: "Rio de Janeiro",
    state: "RJ",
    bio: "Surfista de fim de semana e engenheiro durante a semana. Procuro alguém para compartilhar pôr do sol na praia.",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=1000&fit=crop",
    ],
    height: 180,
    weight: 78,
    gender: "Masculino",
    orientation: "Heterossexual",
    lifestyle: "Fitness",
    wantsKids: "Talvez",
    religion: "Sem religião",
    goal: "Relacionamento sério",
  },
  {
    id: "3",
    name: "Camila Santos",
    age: 25,
    city: "Belo Horizonte",
    state: "MG",
    bio: "Artista e professora de yoga. Acredito que a conexão verdadeira nasce da alma. Vegetariana e apaixonada por animais.",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=500&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&h=1000&fit=crop",
    ],
    height: 170,
    weight: 55,
    gender: "Feminino",
    orientation: "Bissexual",
    lifestyle: "Fitness",
    wantsKids: "Não",
    religion: "Espiritualista",
    goal: "Amizade",
  },
  {
    id: "4",
    name: "Rafael Costa",
    age: 30,
    city: "Curitiba",
    state: "PR",
    bio: "Chef de cozinha com paixão por vinhos. Adoro cozinhar para quem amo. Procuro alguém para construir algo especial.",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&h=1000&fit=crop",
    ],
    height: 175,
    weight: 82,
    gender: "Masculino",
    orientation: "Heterossexual",
    lifestyle: "Ativo",
    wantsKids: "Sim",
    religion: "Católica",
    goal: "Relacionamento sério",
  },
  {
    id: "5",
    name: "Isabela Ferreira",
    age: 27,
    city: "Florianópolis",
    state: "SC",
    bio: "Fotógrafa e nômade digital. Meu lugar favorito é qualquer um com boa companhia e um café quentinho.",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&h=1000&fit=crop",
    ],
    height: 162,
    weight: 53,
    gender: "Feminino",
    orientation: "Heterossexual",
    lifestyle: "Ativo",
    wantsKids: "Talvez",
    religion: "Agnóstica",
    goal: "Conhecer pessoas",
  },
  {
    id: "6",
    name: "Thiago Mendes",
    age: 35,
    city: "Porto Alegre",
    state: "RS",
    bio: "Médico e músico nas horas vagas. Toco violão e adoro uma boa conversa. Procuro conexão genuína.",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=500&fit=crop",
    photos: [
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=800&h=1000&fit=crop",
    ],
    height: 183,
    weight: 85,
    gender: "Masculino",
    orientation: "Heterossexual",
    lifestyle: "Ativo",
    wantsKids: "Sim",
    religion: "Evangélica",
    goal: "Relacionamento sério",
  },
];
