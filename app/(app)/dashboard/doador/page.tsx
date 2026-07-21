import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { EsgStatsCard } from '@/components/dashboard/EsgStatsCard';
import { ImpactChart } from '@/components/dashboard/ImpactChart';

type EstatisticasEsg = {
  total_doacoes: number;
  total_kg_salvos: number;
  total_co2_evitado: number;
  doacoes_por_mes: { mes: string; kg: number; doacoes: number }[] | null;
};

export default async function DashboardDoadorPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect('/login');

  const { data: stats } = await supabase
    .rpc('estatisticas_esg_doador', { p_doador_id: user.id })
    .single<EstatisticasEsg>();

  return (
    <div className="p-4 space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-display text-2xl font-medium text-casca dark:text-aveia">O teu Impacto</h1>
        <p className="text-sm text-casca/60 dark:text-aveia/60">
          Obrigado por reduzires o desperdício alimentar 🌱
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <EsgStatsCard
          icone="📦"
          label="Doações entregues"
          value={stats?.total_doacoes ?? 0}
          unidade=""
        />
        <EsgStatsCard
          icone="⚖️"
          label="Comida salva"
          value={stats?.total_kg_salvos ?? 0}
          unidade="kg"
        />
        <EsgStatsCard
          icone="🌍"
          label="CO2 evitado"
          value={stats?.total_co2_evitado ?? 0}
          unidade="kg"
        />
      </div>

      <ImpactChart dados={stats?.doacoes_por_mes ?? []} />
    </div>
  );
}
