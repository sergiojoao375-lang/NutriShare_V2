import { serve } from 'https://deno.land/std@0.190.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const DIAS_SEMANA = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];

serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')! // acesso privilegiado — só corre no servidor
  );

  // 1. Buscar todos os padrões recorrentes detetados
  const { data: padroes, error } = await supabase.rpc('detetar_padroes_recorrentes');

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }

  const hoje = new Date().getDay(); // 0-6
  const amanha = (hoje + 1) % 7;

  // 2. Filtrar só os padrões cujo "dia habitual" é amanhã
  //    (lembrete enviado com 1 dia de antecedência)
  const padroesRelevantes = (padroes ?? []).filter(
    (p: { dia_semana: number }) => p.dia_semana === amanha
  );

  let notificacoesEnviadas = 0;

  for (const padrao of padroesRelevantes) {
    const { error: insertError } = await supabase.from('notifications').insert({
      user_id: padrao.doador_id,
      tipo: 'lembrete_doacao',
      titulo: `Costumas doar ${padrao.categoria} às ${DIAS_SEMANA[padrao.dia_semana]}s — não te esqueças de registar hoje!`,
      metadata: {
        categoria: padrao.categoria,
        media_kg: padrao.media_kg,
      },
    });

    if (!insertError) notificacoesEnviadas++;
  }

  return new Response(
    JSON.stringify({
      padroes_detetados: padroesRelevantes.length,
      notificacoes_enviadas: notificacoesEnviadas,
    }),
    { headers: { 'Content-Type': 'application/json' } }
  );
});
