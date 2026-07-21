'use client';

import { useState, useMemo } from 'react';
import { MapContainer, TileLayer, Circle } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';
import { DonationMarker } from './DonationMarker';
import { RadiusFilter } from './RadiusFilter';
import { useGeolocation } from '@/hooks/useGeolocation';
import { useRealtimeDonations } from '@/hooks/useRealtimeDonations';

const CENTRO_FALLBACK: [number, number] = [-8.8368, 13.2343]; // Luanda

export function MapView({ erroInicial }: { erroInicial?: string }) {
  const { position, error: geoError } = useGeolocation();
  const [radiusKm, setRadiusKm] = useState(5);

  const { donations, loading } = useRealtimeDonations({
    lat: position?.lat,
    lng: position?.lng,
    radiusMeters: radiusKm * 1000,
  });

  const center: [number, number] = useMemo(
    () => (position ? [position.lat, position.lng] : CENTRO_FALLBACK),
    [position]
  );

  return (
    <div className="relative h-[calc(100vh-4rem)] w-full">
      <div className="absolute top-4 left-4 z-[1000]">
        <RadiusFilter value={radiusKm} onChange={setRadiusKm} />
      </div>

      {geoError && (
        <div className="absolute top-4 right-4 z-[1000] bg-yellow-50 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 text-xs rounded-lg px-3 py-2 max-w-[200px]">
          ⚠️ Ativa a localização para veres doações perto de ti.
        </div>
      )}

      {erroInicial && (
        <div className="absolute top-4 right-4 z-[1000] bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs rounded-lg px-3 py-2 max-w-[220px]">
          ⚠️ {erroInicial}
        </div>
      )}

      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom
        className="h-full w-full dark:brightness-90 dark:contrast-125"
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {position && (
          <Circle
            center={center}
            radius={radiusKm * 1000}
            pathOptions={{ color: '#E8721C', fillOpacity: 0.06 }}
          />
        )}

        <MarkerClusterGroup chunkedLoading>
          {donations.map((donation) => (
            <DonationMarker key={donation.id} donation={donation} />
          ))}
        </MarkerClusterGroup>
      </MapContainer>

      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-aveia/50 dark:bg-folha-escuro/60 z-[999] pointer-events-none">
          <span className="text-sm text-casca/70 dark:text-aveia/70">A carregar doações...</span>
        </div>
      )}
    </div>
  );
}
