import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { ResolverDenunciaButton } from './ResolverDenunciaButton';

type DenunciaComRelacoes = {
  id: string;
  motivo: string;
  resolvido: boolean;
  created_at: string;
  reporter: { nome: string } | null;
  donation: { titulo: string } | null;
};

export default async function AdminDenunciasPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: denuncias } = await supabase
    .from('reports')
    .select(
      `
      id, motivo, resolvido, created_at,
      reporter:reporter_id (nome),
      donation:reported_donation_id (titulo)
    `
    )
    .eq('resolvido', false)
    .order('created_at', { ascending: false })
    .returns<DenunciaComRelacoes[]>();

  return (
    <div>
      <h1 className="font-display text-2xl font-medium text-casca dark:text-aveia mb-6">
        Denúncias Pendentes
      </h1>

      {(!denuncias || denuncias.length === 0) && (
        <p className="text-casca/50 dark:text-aveia/50 text-center py-12">Nenhuma denúncia pendente 🎉</p>
      )}

      <div className="space-y-3">
        {denuncias?.map((d) => (
          <div
            key={d.id}
            className="bg-white dark:bg-folha/40 border border-folha/10 dark:border-aveia/10 rounded-2xl p-4 flex justify-between items-start gap-3"
          >
            <div>
              <p className="text-sm font-medium text-casca dark:text-aveia">{d.motivo}</p>
              <p className="text-xs text-casca/50 dark:text-aveia/50 mt-1">
                Denunciado por {d.reporter?.nome ?? 'Utilizador removido'}
                {d.donation?.titulo && ` · Doação: "${d.donation.titulo}"`}
              </p>
              <p className="text-xs text-casca/40 dark:text-aveia/40 mt-1">
                {new Date(d.created_at).toLocaleDateString('pt-PT')}
              </p>
            </div>
            <ResolverDenunciaButton denunciaId={d.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
