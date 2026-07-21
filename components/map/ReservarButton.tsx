'use client';

import { useState } from 'react';
import { reservarDoacao } from '@/app/(app)/doacoes/actions';

export function ReservarButton({ donationId }: { donationId: string }) {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (formData: FormData) => {
    if (submitting) return; // bloqueia cliques repetidos
    setSubmitting(true);
    try {
      await reservarDoacao(formData);
    } catch {
      // O redirect da Server Action lança um erro interno esperado do
      // Next.js — não é um erro real, por isso não tratamos aqui.
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form action={handleSubmit}>
      <input type="hidden" name="donation_id" value={donationId} />
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-papaia hover:bg-papaia-escuro disabled:bg-casca/20 text-white text-xs font-medium rounded-full px-3 py-1.5"
      >
        {submitting ? 'A reservar...' : 'Reservar e conversar'}
      </button>
    </form>
  );
}
