import Link from 'next/link';
import { login } from './actions';

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;

  return (
    <div className="bg-white/70 dark:bg-white/5 backdrop-blur-sm rounded-3xl shadow-sm border border-folha/10 dark:border-aveia/10 p-7">
      <h2 className="font-display text-xl font-medium text-casca dark:text-aveia mb-5">
        Entrar
      </h2>

      {erro && (
        <p className="text-sm text-papaia-escuro bg-papaia/10 border border-papaia/20 rounded-xl px-3 py-2 mb-4">
          {erro}
        </p>
      )}

      <form action={login} className="space-y-4">
        <div>
          <label className="block text-sm text-casca/70 dark:text-aveia/70 mb-1.5">Email</label>
          <input
            type="email"
            name="email"
            required
            className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 px-4 py-2.5 text-sm text-casca dark:text-aveia focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-casca/70 dark:text-aveia/70 mb-1.5">
            Palavra-passe
          </label>
          <input
            type="password"
            name="password"
            required
            className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 px-4 py-2.5 text-sm text-casca dark:text-aveia focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-folha hover:bg-folha-claro dark:bg-papaia dark:hover:bg-papaia-escuro text-aveia dark:text-folha-escuro font-medium rounded-full py-3 text-sm transition-colors mt-2"
        >
          Entrar
        </button>
      </form>

      <p className="text-sm text-center text-casca/60 dark:text-aveia/60 mt-5">
        Ainda não tens conta?{' '}
        <Link href="/registo" className="text-papaia-escuro dark:text-papaia font-medium hover:underline">
          Regista-te
        </Link>
      </p>
    </div>
  );
}
