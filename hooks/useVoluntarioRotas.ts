'use client';

import { useState, useCallback } from 'react';
import { calcularRotaOtimizada, type RotaOtimizada } from '@/lib/geo/routing';
import { createClient } from '@/lib/supabase/client';

type Coordenada = { lat: number; lng: number };
type Paragem = { id: string; titulo: string; lat: number; lng: number };

export function useVoluntarioRotas() {
  const [selecionadas, setSelecionadas] = useState<Paragem[]>([]);
  const [rota, setRota] = useState<RotaOtimizada | null>(null);
  const [calculando, setCalculando] = useState(false);
  const [confirmando, setConfirmando] = useState(false);
  const supabase = createClient();

  const toggleParagem = (paragem: Paragem) => {
    setSelecionadas((prev) =>
      prev.some((p) => p.id === paragem.id)
        ? prev.filter((p) => p.id !== paragem.id)
        : [...prev, paragem]
    );
    setRota(null); // muda a seleção, a rota antiga deixa de ser válida
  };

  const otimizarRota = useCallback(
    async (origem: Coordenada) => {
      if (selecionadas.length === 0) return;
      setCalculando(true);
      try {
        const resultado = await calcularRotaOtimizada(origem, selecionadas);
        setRota(resultado);
      } finally {
        setCalculando(false);
      }
    },
    [selecionadas]
  );

  const confirmarRecolhas = useCallback(async () => {
    setConfirmando(true);
    try {
      for (const paragem of selecionadas) {
        await supabase.rpc('atribuir_voluntario', { p_donation_id: paragem.id });
      }
      setSelecionadas([]);
      setRota(null);
    } finally {
      setConfirmando(false);
    }
  }, [selecionadas]);

  return {
    selecionadas,
    toggleParagem,
    rota,
    otimizarRota,
    calculando,
    confirmarRecolhas,
    confirmando,
  };
}
