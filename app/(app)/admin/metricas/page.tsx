import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { EsgStatsCard } from '@/components/dashboard/EsgStatsCard';

type MetricasGlobais = {
  total_utilizadores: number;
  total_doadores: number;
  total_receptores: number;
  total_voluntarios: number;
  total_doacoes_entregues: number;
  total_kg_salvos: number;
  total_co2_evitado: number;
  denuncias_pendentes: number;
};

export default async function AdminMetricasPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: m, error } = await supabase.rpc('metricas_globais').single<MetricasGlobais>();

  if (error) {
    return (
      <p className="text-sm text-papaia-escuro bg-papaia/10 border border-papaia/20 rounded-xl px-4 py-3">
        {error.message}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="font-display text-2xl font-medium text-casca dark:text-aveia">Métricas Globais</h1>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <EsgStatsCard icone="👥" label="Utilizadores" value={m?.total_utilizadores ?? 0} unidade="" />
        <EsgStatsCard icone="🏪" label="Doadores" value={m?.total_doadores ?? 0} unidade="" />
        <EsgStatsCard icone="🤝" label="Recetores" value={m?.total_receptores ?? 0} unidade="" />
        <EsgStatsCard icone="🚴" label="Voluntários" value={m?.total_voluntarios ?? 0} unidade="" />
        <EsgStatsCard
          icone="📦"
          label="Doações entregues"
          value={m?.total_doacoes_entregues ?? 0}
          unidade=""
        />
        <EsgStatsCard icone="⚖️" label="Comida salva" value={m?.total_kg_salvos ?? 0} unidade="kg" />
        <EsgStatsCard icone="🌍" label="CO2 evitado" value={m?.total_co2_evitado ?? 0} unidade="kg" />
        <EsgStatsCard
          icone="⚠️"
          label="Denúncias pendentes"
          value={m?.denuncias_pendentes ?? 0}
          unidade=""
        />
      </div>
    </div>
  );
}
