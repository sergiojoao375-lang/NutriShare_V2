'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function reservarDoacao(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  const donationId = formData.get('donation_id') as string;

  const { data: conversationId, error } = await supabase.rpc('reservar_doacao', {
    p_donation_id: donationId,
  });

  if (error || !conversationId) {
    redirect(
      `/mapa?erro=${encodeURIComponent(error?.message ?? 'Não foi possível reservar esta doação')}`
    );
  }

  revalidatePath('/mapa');
  redirect(`/chat/${conversationId}`);
}
