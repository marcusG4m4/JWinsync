import { supabase } from "./supabase";

export async function uploadProfilePhoto(file: File) {
  try {
    // 1. Gera um nome único para o arquivo
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${fileName}`;

    // 2. Faz o upload para o bucket 'profile-photos'
    const { error: uploadError, data } = await supabase.storage
      .from('profile-photos')
      .upload(filePath, file);

    if (uploadError) {
      throw uploadError;
    }

    // 3. Pega a URL pública da imagem
    const { data: { publicUrl } } = supabase.storage
      .from('profile-photos')
      .getPublicUrl(filePath);

    return publicUrl;
  } catch (error) {
    console.error('Erro ao fazer upload da imagem:', error);
    return null;
  }
}
