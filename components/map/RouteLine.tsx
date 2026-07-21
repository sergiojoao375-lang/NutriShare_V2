'use client';

import { Polyline } from 'react-leaflet';

export function RouteLine({ pontos }: { pontos: [number, number][] }) {
  if (!pontos.length) return null;

  return (
    <Polyline positions={pontos} pathOptions={{ color: '#1E3A2B', weight: 4, opacity: 0.7 }} />
  );
}
