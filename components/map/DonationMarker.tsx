'use client';

import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import type { DonationMapItem } from '@/hooks/useRealtimeDonations';
import { ReservarButton } from './ReservarButton';

const EMOJI_POR_CATEGORIA: Record<string, string> = {
  padaria: '🥖',
  cozinhado: '🍲',
  fresco: '🥦',
  enlatado: '🥫',
  outro: '📦',
};

function criarIcone(categoria: string) {
  const emoji = EMOJI_POR_CATEGORIA[categoria] ?? '📦';
  return L.divIcon({
    html: `<div style="font-size: 17px; line-height: 1; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; background: #F2ECD9; border: 2px solid #1E3A2B; border-radius: 999px; box-shadow: 0 1px 4px rgba(30,58,43,0.25);">${emoji}</div>`,
    className: 'nutrishare-marker',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

export function DonationMarker({ donation }: { donation: DonationMapItem }) {
  const validade = new Date(donation.validade).toLocaleString('pt-PT', {
    day: '2-digit',
    month: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <Marker position={[donation.lat, donation.lng]} icon={criarIcone(donation.categoria)}>
      <Popup>
        <div className="text-sm font-sans">
          <p className="font-display font-medium text-casca">{donation.titulo}</p>
          <p className="text-casca/50 text-xs mb-2">Válido até {validade}</p>
          <ReservarButton donationId={donation.id} />
        </div>
      </Popup>
    </Marker>
  );
}
