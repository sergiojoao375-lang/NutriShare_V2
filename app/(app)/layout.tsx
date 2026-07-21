import { createClient } from '@/lib/supabase/server';
import { logout } from '@/lib/supabase/actions';
import { ThemeToggle } from '@/components/theme-toggle';
import { NotificationBell } from '@/components/NotificationBell';
import Link from 'next/link';

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let nome: string | null = null;
  let role: string | null = null;
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('nome, role')
      .eq('id', user.id)
      .single();
    nome = profile?.nome ?? null;
    role = profile?.role ?? null;
  }

  return (
    <div className="min-h-screen bg-aveia dark:bg-folha-escuro">
      <nav className="h-16 border-b border-folha/10 dark:border-aveia/10 bg-white/70 dark:bg-white/5 backdrop-blur-sm flex items-center justify-between px-4">
        <div className="flex items-center gap-5">
          <Link href="/mapa" className="flex items-center gap-2">
            <span className="selo-carimbo w-7 h-7 flex items-center justify-center bg-folha dark:bg-papaia text-aveia dark:text-folha-escuro font-display font-semibold text-sm">
              N
            </span>
            <span className="font-display font-medium text-casca dark:text-aveia hidden sm:inline">
              NutriShare
            </span>
          </Link>
          <Link
            href="/chat"
            className="text-sm text-casca/60 dark:text-aveia/60 hover:text-papaia-escuro dark:hover:text-papaia transition-colors"
          >
            💬 Conversas
          </Link>
          {role === 'voluntario' && (
            <Link
              href="/dashboard/voluntario"
              className="text-sm text-casca/60 dark:text-aveia/60 hover:text-papaia-escuro dark:hover:text-papaia transition-colors"
            >
              🚴 As minhas rotas
            </Link>
          )}
          {role === 'doador' && (
            <Link
              href="/dashboard/doador"
              className="text-sm text-casca/60 dark:text-aveia/60 hover:text-papaia-escuro dark:hover:text-papaia transition-colors"
            >
              🌍 O meu impacto
            </Link>
          )}
          {role === 'admin' && (
            <Link
              href="/admin/metricas"
              className="text-sm text-casca/60 dark:text-aveia/60 hover:text-papaia-escuro dark:hover:text-papaia transition-colors"
            >
              🛡️ Admin
            </Link>
          )}
        </div>

        <div className="flex items-center gap-3">
          {nome && (
            <span className="text-sm text-casca/60 dark:text-aveia/60 hidden sm:inline">
              Olá, {nome}
            </span>
          )}
          <NotificationBell />
          <ThemeToggle />
          <form action={logout}>
            <button
              type="submit"
              className="text-sm text-casca/50 dark:text-aveia/50 hover:text-papaia-escuro dark:hover:text-papaia transition-colors"
            >
              Sair
            </button>
          </form>
        </div>
      </nav>

      {children}
    </div>
  );
}
