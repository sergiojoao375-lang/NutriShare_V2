import Link from 'next/link';
import { registar } from './actions';

const PAPEIS = [
  { value: 'doador', icone: '🏪', label: 'Doador', desc: 'Restaurante ou padaria' },
  { value: 'receptor', icone: '🤝', label: 'Recetor', desc: 'ONG ou família' },
  { value: 'voluntario', icone: '🚴', label: 'Voluntário', desc: 'Ajudo no transporte' },
];

export default async function RegistoPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;

  return (
    <div className="bg-white/70 dark:bg-white/5 backdrop-blur-sm rounded-3xl shadow-sm border border-folha/10 dark:border-aveia/10 p-7">
      <h2 className="font-display text-xl font-medium text-casca dark:text-aveia mb-5">
        Criar conta
      </h2>

      {erro && (
        <p className="text-sm text-papaia-escuro bg-papaia/10 border border-papaia/20 rounded-xl px-3 py-2 mb-4">
          {erro}
        </p>
      )}

      <form action={registar} className="space-y-4">
        <div>
          <label className="block text-sm text-casca/70 dark:text-aveia/70 mb-1.5">Nome</label>
          <input
            type="text"
            name="nome"
            required
            className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 px-4 py-2.5 text-sm text-casca dark:text-aveia focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          />
        </div>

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
            minLength={6}
            className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 px-4 py-2.5 text-sm text-casca dark:text-aveia focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-casca/70 dark:text-aveia/70 mb-2">Sou...</label>
          <div className="grid gap-2">
            {PAPEIS.map((p) => (
              <label
                key={p.value}
                className="flex items-center gap-3 rounded-xl border border-folha/15 dark:border-aveia/15 px-4 py-3 cursor-pointer has-[:checked]:border-papaia has-[:checked]:bg-papaia/[0.06] transition-colors"
              >
                <input type="radio" name="role" value={p.value} required className="accent-papaia" />
                <span className="text-xl leading-none">{p.icone}</span>
                <span>
                  <span className="block text-sm font-medium text-casca dark:text-aveia">
                    {p.label}
                  </span>
                  <span className="block text-xs text-casca/50 dark:text-aveia/50">{p.desc}</span>
                </span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm text-casca/70 dark:text-aveia/70 mb-1.5">
            Organização <span className="text-casca/40 dark:text-aveia/40">(opcional)</span>
          </label>
          <input
            type="text"
            name="organizacao"
            placeholder="Nome do restaurante ou da ONG"
            className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 px-4 py-2.5 text-sm text-casca dark:text-aveia placeholder:text-casca/30 dark:placeholder:text-aveia/30 focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-folha hover:bg-folha-claro dark:bg-papaia dark:hover:bg-papaia-escuro text-aveia dark:text-folha-escuro font-medium rounded-full py-3 text-sm transition-colors mt-2"
        >
          Criar conta
        </button>
      </form>

      <p className="text-sm text-center text-casca/60 dark:text-aveia/60 mt-5">
        Já tens conta?{' '}
        <Link href="/login" className="text-papaia-escuro dark:text-papaia font-medium hover:underline">
          Entra
        </Link>
      </p>
    </div>
  );
}
