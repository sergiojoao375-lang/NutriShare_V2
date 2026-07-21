'use client';

import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useReservedDonations } from '@/hooks/useReservedDonations';
import { useVoluntarioRotas } from '@/hooks/useVoluntarioRotas';
import { StopMarker } from './StopMarker';
import { RouteLine } from '@/components/map/RouteLine';

const CENTRO_FALLBACK: [number, number] = [-8.8368, 13.2343]; // Luanda

export function VoluntarioDashboard() {
  const { position, error: geoError } = useGeolocation();
  const { donations, loading } = useReservedDonations({
    lat: position?.lat,
    lng: position?.lng,
    radiusMeters: 10000,
  });
  const { selecionadas, toggleParagem, rota, otimizarRota, calculando, confirmarRecolhas, confirmando } =
    useVoluntarioRotas();

  const center: [number, number] = position ? [position.lat, position.lng] : CENTRO_FALLBACK;

  const handleOtimizar = () => {
    if (!position) return;
    otimizarRota(position);
  };

  if (!position) {
    return (
      <div className="h-[calc(100vh-4rem)] flex items-center justify-center text-sm text-casca/60 dark:text-aveia/60">
        {geoError ? `⚠️ ${geoError}` : 'A obter a tua localização...'}
      </div>
    );
  }

  return (
    <div className="relative h-[calc(100vh-4rem)]">
      <MapContainer center={center} zoom={13} className="h-full w-full">
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {donations.map((d) => (
          <StopMarker
            key={d.id}
            donation={d}
            selecionada={selecionadas.some((s) => s.id === d.id)}
            onToggle={() =>
              toggleParagem({ id: d.id, titulo: d.titulo, lat: d.lat, lng: d.lng })
            }
          />
        ))}

        {rota && <RouteLine pontos={rota.geometria} />}
      </MapContainer>

      {!loading && donations.length === 0 && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] bg-white dark:bg-folha shadow-md rounded-full px-4 py-2 text-sm text-casca/60 dark:text-aveia/60">
          Sem doações reservadas à espera de recolha, num raio de 10km.
        </div>
      )}

      <div className="absolute bottom-4 left-4 right-4 z-[1000] bg-white dark:bg-folha rounded-2xl shadow-lg p-4">
        <p className="text-sm text-casca/70 dark:text-aveia/70 mb-2">
          {selecionadas.length} paragem{selecionadas.length !== 1 ? 's' : ''} selecionada
          {selecionadas.length !== 1 ? 's' : ''}
        </p>

        {rota && (
          <p className="text-xs text-casca/40 dark:text-aveia/40 mb-3">
            ~{rota.distanciaTotalKm.toFixed(1)} km · {Math.round(rota.duracaoTotalMin)} min
          </p>
        )}

        <div className="flex gap-2">
          <button
            onClick={handleOtimizar}
            disabled={selecionadas.length === 0 || calculando}
            className="flex-1 bg-folha hover:bg-folha-claro disabled:bg-casca/20 text-aveia rounded-full py-2 text-sm font-medium transition-colors"
          >
            {calculando ? 'A calcular...' : 'Otimizar rota'}
          </button>

          <button
            onClick={confirmarRecolhas}
            disabled={selecionadas.length === 0 || confirmando}
            className="flex-1 bg-papaia hover:bg-papaia-escuro disabled:bg-casca/20 text-white rounded-full py-2 text-sm font-medium transition-colors"
          >
            {confirmando ? 'A confirmar...' : 'Confirmar recolhas'}
          </button>
        </div>
      </div>
    </div>
  );
}
