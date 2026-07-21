export function EsgStatsCard({
  label,
  value,
  unidade,
  icone,
}: {
  label: string;
  value: number;
  unidade: string;
  icone: string;
}) {
  return (
    <div className="bg-white dark:bg-folha/40 rounded-2xl p-5 shadow-sm border border-folha/10 dark:border-aveia/10">
      <div className="text-2xl mb-2">{icone}</div>
      <p className="font-display text-3xl font-semibold text-casca dark:text-aveia">
        {value.toLocaleString('pt-PT', { maximumFractionDigits: 1 })}
        <span className="text-base font-sans font-normal text-casca/40 dark:text-aveia/40 ml-1">{unidade}</span>
      </p>
      <p className="text-sm text-casca/60 dark:text-aveia/60 mt-1">{label}</p>
    </div>
  );
}
