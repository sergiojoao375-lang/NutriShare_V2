type Coordenada = { lat: number; lng: number };

export type RotaOtimizada = {
  distanciaTotalKm: number;
  duracaoTotalMin: number;
  ordemParagens: number[];
  geometria: [number, number][];
};

/**
 * Usa o serviço "Trip" do OSRM (demonstração pública, gratuita) para
 * resolver a ordem ótima de paragens a partir de um ponto de origem.
 *
 * Nota: o servidor público do OSRM serve só para demonstração/testes —
 * tem limites de utilização. Para produção real, seria necessário alojar
 * uma instância própria (Docker) ou usar a Mapbox Directions API.
 */
export async function calcularRotaOtimizada(
  origem: Coordenada,
  paragens: Coordenada[]
): Promise<RotaOtimizada> {
  const pontos = [origem, ...paragens].map((p) => `${p.lng},${p.lat}`).join(';');

  const url = `https://router.project-osrm.org/trip/v1/driving/${pontos}?source=first&roundtrip=false&geometries=geojson`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Falha ao calcular rota');

  const data = await res.json();
  const trip = data.trips[0];

  return {
    distanciaTotalKm: trip.distance / 1000,
    duracaoTotalMin: trip.duration / 60,
    ordemParagens: data.waypoints
      .map((w: { waypoint_index: number }, i: number) => ({ i, order: w.waypoint_index }))
      .sort((a: { order: number }, b: { order: number }) => a.order - b.order)
      .map((w: { i: number }) => w.i),
    geometria: trip.geometry.coordinates.map(([lng, lat]: number[]) => [lat, lng]),
  };
}
