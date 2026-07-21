'use client';

import dynamic from 'next/dynamic';

const MapView = dynamic(() => import('./MapView').then((m) => m.MapView), {
  ssr: false,
  loading: () => (
    <div className="h-[calc(100vh-4rem)] w-full flex items-center justify-center">
      <span className="text-sm text-casca/60 dark:text-aveia/60">A carregar mapa...</span>
    </div>
  ),
});

export function MapViewLoader({ erroInicial }: { erroInicial?: string }) {
  return <MapView erroInicial={erroInicial} />;
}
