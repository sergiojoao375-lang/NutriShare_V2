import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

type ConversaLinha = {
  id: string;
  created_at: string;
  donation: {
    titulo: string;
    status: string;
    doador: { nome: string } | null;
  } | null;
};

export default async function ChatInboxPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect('/login');

  const { data: conversas } = await supabase
    .from('conversations')
    .select(
      `
      id, created_at,
      donation:donation_id ( titulo, status, doador:doador_id ( nome ) )
    `
    )
    .order('created_at', { ascending: false })
    .returns<ConversaLinha[]>();

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="font-display text-2xl font-medium text-casca dark:text-aveia mb-6">
        Conversas
      </h1>

      {(!conversas || conversas.length === 0) && (
        <p className="text-casca/50 dark:text-aveia/50 text-center py-16">
          Ainda não tens nenhuma conversa. Reserva uma doação no mapa para
          começares uma.
        </p>
      )}

      <div className="space-y-2">
        {conversas?.map((c) => (
          <Link
            key={c.id}
            href={`/chat/${c.id}`}
            className="block bg-white dark:bg-folha/40 border border-folha/10 dark:border-aveia/10 rounded-2xl p-4 hover:border-papaia transition-colors"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="font-display font-medium text-casca dark:text-aveia">
                {c.donation?.titulo ?? 'Doação removida'}
              </p>
              {c.donation?.status === 'entregue' && (
                <span className="text-xs text-folha dark:text-papaia font-medium shrink-0">
                  ✅ Entregue
                </span>
              )}
            </div>
            <p className="text-xs text-casca/50 dark:text-aveia/50 mt-1">
              {c.donation?.doador?.nome && `Doador: ${c.donation.doador.nome} · `}
              {new Date(c.created_at).toLocaleDateString('pt-PT')}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
