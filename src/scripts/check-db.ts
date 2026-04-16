import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';

// Carrega as variáveis do .env.local
dotenv.config({ path: '.env.local' });

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('❌ Erro: VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY não definidos no .env.local');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function checkDatabase() {
  console.log('🔍 Conectando ao Supabase para verificar perfis...');

  const { data, error, count } = await supabase
    .from('profiles')
    .select('*', { count: 'exact' });

  if (error) {
    console.error('❌ Erro ao buscar perfis:', error.message);
    return;
  }

  console.log(`✅ Conexão estabelecida com sucesso!`);
  console.log(`📊 Total de perfis encontrados: ${count}`);
  
  if (data && data.length > 0) {
    console.log('\n--- Primeiros 5 Perfis ---');
    data.slice(0, 5).forEach((profile, index) => {
      console.log(`${index + 1}. ${profile.name} (${profile.age} anos) - ${profile.city}/${profile.state}`);
      console.log(`   ID: ${profile.id}`);
      console.log(`   Objetivo: ${profile.goal}`);
      console.log('--------------------------');
    });
  } else {
    console.log('⚠️ A tabela "profiles" está vazia.');
  }
}

checkDatabase();
