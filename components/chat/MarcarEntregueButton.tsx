'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export function MarcarEntregueButton({ conversationId }: { conversationId: string }) {
  const [status, setStatus] = useState<string | null>(null);
  const [podeConfirmar, setPodeConfirmar] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const [confirmado, setConfirmado] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    supabase
      .rpc('conversa_donation_status', { p_conversation_id: conversationId })
      .then(({ data, error }) => {
        if (!error && data && data[0]) {
          setStatus(data[0].status);
          setPodeConfirmar(data[0].is_participante);
        }
      });
  }, [conversationId]);

  const handleConfirmar = async () => {
    setConfirmando(true);
    const { data, error } = await supabase.rpc('marcar_entregue', {
      p_conversation_id: conversationId,
    });
    setConfirmando(false);
    if (!error && data) {
      setConfirmado(true);
      setStatus('entregue');
    }
  };

  if (!podeConfirmar || status === 'entregue' || status === null) {
    return status === 'entregue' ? (
      <span className="text-xs text-folha dark:text-papaia font-medium">
        ✅ Entrega confirmada
      </span>
    ) : null;
  }

  return (
    <button
      onClick={handleConfirmar}
      disabled={confirmando || confirmado}
      className="text-xs bg-papaia hover:bg-papaia-escuro disabled:bg-casca/20 text-white font-medium rounded-full px-3 py-1.5 transition-colors"
    >
      {confirmando ? 'A confirmar...' : confirmado ? '✅ Confirmado' : 'Marcar como entregue'}
    </button>
  );
}
