'use client';

import dynamic from 'next/dynamic';

const VoluntarioDashboard = dynamic(
  () => import('./VoluntarioDashboard').then((m) => m.VoluntarioDashboard),
  {
    ssr: false,
    loading: () => (
      <div className="h-[calc(100vh-4rem)] w-full flex items-center justify-center">
        <span className="text-sm text-casca/60 dark:text-aveia/60">A carregar...</span>
      </div>
    ),
  }
);

export function VoluntarioDashboardLoader() {
  return <VoluntarioDashboard />;
}
