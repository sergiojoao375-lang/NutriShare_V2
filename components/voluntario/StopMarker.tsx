'use client';

import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import type { ReservedDonationItem } from '@/hooks/useReservedDonations';

const EMOJI_POR_CATEGORIA: Record<string, string> = {
  padaria: '🥖',
  cozinhado: '🍲',
  fresco: '🥦',
  enlatado: '🥫',
  outro: '📦',
};

function criarIcone(categoria: string, selecionada: boolean) {
  const emoji = EMOJI_POR_CATEGORIA[categoria] ?? '📦';
  const fundo = selecionada ? '#E8721C' : '#F2ECD9';
  const borda = selecionada ? '#E8721C' : '#1E3A2B';
  return L.divIcon({
    html: `<div style="font-size: 17px; line-height: 1; background: ${fundo}; border: 2px solid ${borda}; border-radius: 999px; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; box-shadow: 0 1px 4px rgba(30,58,43,0.25);">${emoji}</div>`,
    className: 'nutrishare-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

export function StopMarker({
  donation,
  selecionada,
  onToggle,
}: {
  donation: ReservedDonationItem;
  selecionada: boolean;
  onToggle: () => void;
}) {
  return (
    <Marker
      position={[donation.lat, donation.lng]}
      icon={criarIcone(donation.categoria, selecionada)}
      eventHandlers={{ click: onToggle }}
    >
      <Popup>
        <div className="text-sm font-sans">
          <p className="font-display font-medium text-casca">{donation.titulo}</p>
          <p className="text-xs text-casca/50">
            {selecionada ? '✅ Adicionado à rota' : 'Toca para adicionar à rota'}
          </p>
        </div>
      </Popup>
    </Marker>
  );
}
