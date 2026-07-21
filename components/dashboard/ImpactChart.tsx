'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

type DadosMes = { mes: string; kg: number; doacoes: number };

export function ImpactChart({ dados }: { dados: DadosMes[] }) {
  if (dados.length === 0) {
    return (
      <div className="bg-white dark:bg-folha/40 rounded-2xl p-5 shadow-sm border border-folha/10 dark:border-aveia/10 text-center text-sm text-casca/40 dark:text-aveia/40 py-12">
        Ainda não há doações entregues para mostrar no gráfico.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-folha/40 rounded-2xl p-5 shadow-sm border border-folha/10 dark:border-aveia/10">
      <h3 className="font-display text-sm font-medium text-casca/80 dark:text-aveia/80 mb-4">
        Kg salvos por mês
      </h3>
      <ResponsiveContainer width="100%" height={240}>
        <AreaChart data={dados}>
          <defs>
            <linearGradient id="corKg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#E8721C" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#E8721C" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-folha/10 dark:text-aveia/10" />
          <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
          />
          <Area type="monotone" dataKey="kg" stroke="#E8721C" fill="url(#corKg)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
