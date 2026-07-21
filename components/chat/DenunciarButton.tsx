'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';

export function DenunciarButton({ conversationId }: { conversationId: string }) {
  const [enviado, setEnviado] = useState(false);
  const supabase = createClient();

  const handleDenunciar = async () => {
    const motivo = window.prompt('Descreve o motivo da denúncia:');
    if (!motivo || !motivo.trim()) return;

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;

    const { data: convInfo } = await supabase.rpc('conversa_donation_status', {
      p_conversation_id: conversationId,
    });

    const donationId = convInfo?.[0]?.donation_id ?? null;

    const { error } = await supabase.from('reports').insert({
      reporter_id: user.id,
      reported_donation_id: donationId,
      motivo: motivo.trim(),
    });

    if (!error) setEnviado(true);
  };

  if (enviado) {
    return <span className="text-xs text-casca/40 dark:text-aveia/40">Denúncia enviada</span>;
  }

  return (
    <button onClick={handleDenunciar} className="text-xs text-casca/40 dark:text-aveia/40 hover:text-red-500">
      Denunciar
    </button>
  );
}
