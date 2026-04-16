import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
import { mockProfiles } from '../data/mockProfiles';

// Carrega as variáveis do .env.local
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Erro: VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY não definidos no .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function seedProfiles() {
  console.log('🚀 Iniciando a migração de perfis para o Supabase...');

  // Formata os dados para o formato do banco (remove IDs se forem gerados automaticamente pelo Supabase)
  const profilesToInsert = mockProfiles.map(({ id, ...profile }) => ({
    ...profile,
    // Se o seu banco espera JSON para 'photos' e 'vices', o JS já trata isso corretamente
  }));

  const { data, error } = await supabase
    .from('profiles')
    .insert(profilesToInsert)
    .select();

  if (error) {
    console.error('❌ Erro ao inserir perfis:', error.message);
    return;
  }

  console.log(`✅ Sucesso! ${data.length} perfis foram migrados para o banco de dados.`);
}

seedProfiles();
