import Link from 'next/link';

const PILARES = [
  {
    icone: '🗺️',
    titulo: 'Mapa em tempo real',
    texto: 'Vê doações disponíveis perto de ti, assim que são publicadas.',
  },
  {
    icone: '💬',
    titulo: 'Combina em privado',
    texto: 'Um chat próprio para acertar a recolha, sem trocar contactos.',
  },
  {
    icone: '🚴',
    titulo: 'Voluntários em rota',
    texto: 'Estafetas apanham várias entregas na mesma volta, otimizada.',
  },
];

export default function HomePage() {
  return (
    <main className="grao relative min-h-screen overflow-hidden bg-aveia dark:bg-folha-escuro">
      {/* Formas orgânicas decorativas de fundo */}
      <svg
        className="pointer-events-none absolute -top-24 -right-32 w-[36rem] h-[36rem] text-folha/[0.07] dark:text-aveia/[0.05]"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M45.3,-58.5C57.9,-49.9,66.4,-34.6,70.2,-18.1C74,-1.6,73,16.1,65.3,30.2C57.6,44.3,43.2,54.8,27.5,62.1C11.8,69.4,-5.2,73.5,-21.6,70.4C-38,67.3,-53.8,57,-63.1,42.4C-72.4,27.8,-75.2,8.9,-71.8,-8.2C-68.4,-25.3,-58.8,-40.6,-45.6,-49.4C-32.4,-58.2,-16.2,-60.5,0.9,-61.7C18,-62.9,36,-67.1,45.3,-58.5Z" transform="translate(100 100)" />
      </svg>
      <svg
        className="pointer-events-none absolute bottom-0 -left-24 w-96 h-96 text-papaia/[0.10] dark:text-papaia/[0.12]"
        viewBox="0 0 200 200"
        fill="currentColor"
      >
        <path d="M39.6,-51.2C50.4,-43.2,57.3,-29.6,60.7,-14.9C64.1,-0.2,64,15.6,57.6,28.6C51.2,41.6,38.5,51.8,24.2,58.1C9.9,64.4,-6,66.8,-21.1,63.2C-36.2,59.6,-50.5,50,-58.8,36.6C-67.1,23.2,-69.4,6,-66.4,-10.1C-63.4,-26.2,-55.1,-41.2,-42.9,-49.3C-30.7,-57.4,-15.35,-58.6,0.4,-59.1C16.1,-59.6,28.8,-59.2,39.6,-51.2Z" transform="translate(100 100)" />
      </svg>

      <div className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 sm:pt-28">
        {/* Selo / logótipo */}
        <div className="flex items-center gap-3 mb-14">
          <div className="selo-carimbo w-11 h-11 flex items-center justify-center bg-folha dark:bg-papaia text-aveia dark:text-folha-escuro font-display font-semibold text-lg">
            N
          </div>
          <span className="font-display text-lg font-medium tracking-tight text-casca dark:text-aveia">
            NutriShare
          </span>
        </div>

        {/* Hero */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-papaia-escuro dark:text-papaia mb-4">
            Contra o desperdício alimentar
          </p>
          <h1 className="font-display text-5xl sm:text-6xl leading-[1.05] text-casca dark:text-aveia mb-6">
            A comida a mais de{' '}
            <span className="italic text-folha dark:text-papaia">um lado</span> é a
            refeição que falta{' '}
            <span className="italic text-folha dark:text-papaia">do outro</span>.
          </h1>
          <p className="text-lg text-casca/70 dark:text-aveia/70 mb-10 max-w-lg">
            O NutriShare liga restaurantes e padarias com excedentes a ONGs,
            famílias e voluntários prontos a levar essa comida a quem
            precisa — antes que se perca.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/registo"
              className="bg-papaia hover:bg-papaia-escuro text-white font-medium rounded-full px-7 py-3.5 text-sm transition-colors shadow-lg shadow-papaia/20"
            >
              Criar conta grátis
            </Link>
            <Link
              href="/login"
              className="border-2 border-folha/20 dark:border-aveia/20 hover:border-folha dark:hover:border-aveia text-casca dark:text-aveia font-medium rounded-full px-7 py-3.5 text-sm transition-colors"
            >
              Já tenho conta
            </Link>
          </div>
        </div>

        {/* Pilares */}
        <div className="grid sm:grid-cols-3 gap-5 mt-24">
          {PILARES.map((p) => (
            <div
              key={p.titulo}
              className="bg-white/60 dark:bg-white/5 backdrop-blur-sm border border-folha/10 dark:border-aveia/10 rounded-2xl p-6"
            >
              <div className="text-2xl mb-3">{p.icone}</div>
              <h3 className="font-display text-base font-semibold text-casca dark:text-aveia mb-1.5">
                {p.titulo}
              </h3>
              <p className="text-sm text-casca/60 dark:text-aveia/60 leading-relaxed">
                {p.texto}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
