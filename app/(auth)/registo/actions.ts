'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function registar(formData: FormData) {
  const supabase = await createClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const nome = formData.get('nome') as string;
  const role = formData.get('role') as string;
  const organizacao = formData.get('organizacao') as string | null;

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/confirm`,
      data: {
        nome,
        role,
        organizacao: organizacao || null,
      },
    },
  });

  if (error || !data.user) {
    redirect(`/registo?erro=${encodeURIComponent(error?.message ?? 'Erro ao criar conta')}`);
  }

  // O perfil já é criado automaticamente pelo trigger `on_auth_user_created`
  // na base de dados, a partir dos metadados enviados acima.

  redirect('/registo/confirma-email');
}
