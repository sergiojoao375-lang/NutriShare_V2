'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function criarDoacao(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  const lat = parseFloat(formData.get('lat') as string);
  const lng = parseFloat(formData.get('lng') as string);

  if (isNaN(lat) || isNaN(lng)) {
    redirect(
      `/doacoes/nova?erro=${encodeURIComponent(
        'Não foi possível obter a tua localização. Ativa o GPS e tenta novamente.'
      )}`
    );
  }

  let foto_url: string | null = null;
  const foto = formData.get('foto') as File;

  if (foto && foto.size > 0) {
    const extensao = foto.name.split('.').pop();
    const nomeArquivo = `${user!.id}/${Date.now()}.${extensao}`;

    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('doacoes-fotos')
      .upload(nomeArquivo, foto);

    if (uploadError) {
      redirect(
        `/doacoes/nova?erro=${encodeURIComponent('Falha no upload da foto: ' + uploadError.message)}`
      );
    }

    const { data: urlData } = supabase.storage
      .from('doacoes-fotos')
      .getPublicUrl(uploadData!.path);

    foto_url = urlData.publicUrl;
  }

  const { error } = await supabase.rpc('criar_doacao_com_localizacao', {
    p_doador_id: user!.id,
    p_titulo: formData.get('titulo') as string,
    p_descricao: (formData.get('descricao') as string) || null,
    p_quantidade_kg: parseFloat(formData.get('quantidade_kg') as string),
    p_categoria: formData.get('categoria') as string,
    p_foto_url: foto_url,
    p_lat: lat,
    p_lng: lng,
    p_validade: formData.get('validade') as string,
  });

  if (error) {
    redirect(`/doacoes/nova?erro=${encodeURIComponent(error.message)}`);
  }

  revalidatePath('/mapa');
  redirect('/mapa');
}
