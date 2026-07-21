import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

type UtilizadorLinha = {
  id: string;
  nome: string;
  role: string;
  organizacao: string | null;
  created_at: string;
};

const CORES_BADGE: Record<string, string> = {
  doador: 'bg-papaia/15 text-papaia-escuro dark:bg-papaia/20 dark:text-papaia',
  receptor: 'bg-musgo/40 text-folha dark:bg-musgo/15 dark:text-musgo',
  voluntario: 'bg-ouro/20 text-casca dark:bg-ouro/20 dark:text-ouro',
  admin: 'bg-folha text-aveia dark:bg-aveia dark:text-folha-escuro',
};

export default async function AdminUtilizadoresPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: utilizadores } = await supabase
    .from('profiles')
    .select('id, nome, role, organizacao, created_at')
    .order('created_at', { ascending: false })
    .returns<UtilizadorLinha[]>();

  return (
    <div>
      <h1 className="font-display text-2xl font-medium text-casca dark:text-aveia mb-6">Utilizadores</h1>

      <div className="overflow-x-auto bg-white dark:bg-folha/40 rounded-2xl border border-folha/10 dark:border-aveia/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-casca/50 dark:text-aveia/50 border-b border-folha/10 dark:border-aveia/10">
              <th className="py-3 px-4">Nome</th>
              <th className="py-3 px-4">Papel</th>
              <th className="py-3 px-4">Organização</th>
              <th className="py-3 px-4">Desde</th>
            </tr>
          </thead>
          <tbody>
            {utilizadores?.map((u) => (
              <tr key={u.id} className="border-b border-folha/5 dark:border-aveia/5 last:border-0">
                <td className="py-3 px-4 text-casca dark:text-aveia">{u.nome}</td>
                <td className="py-3 px-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${CORES_BADGE[u.role] ?? ''}`}>
                    {u.role}
                  </span>
                </td>
                <td className="py-3 px-4 text-casca/50 dark:text-aveia/50">{u.organizacao ?? '—'}</td>
                <td className="py-3 px-4 text-casca/40 dark:text-aveia/40">
                  {new Date(u.created_at).toLocaleDateString('pt-PT')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
