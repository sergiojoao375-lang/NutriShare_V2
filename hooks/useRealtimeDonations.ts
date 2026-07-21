'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export type DonationMapItem = {
  id: string;
  titulo: string;
  categoria: string;
  validade: string;
  lat: number;
  lng: number;
};

export function useRealtimeDonations({
  lat,
  lng,
  radiusMeters,
}: {
  lat?: number;
  lng?: number;
  radiusMeters: number;
}) {
  const [donations, setDonations] = useState<DonationMapItem[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    if (!lat || !lng) return;

    setLoading(true);
    supabase
      .rpc('donations_nearby', { lat, long: lng, radius_meters: radiusMeters })
      .then(({ data, error }) => {
        if (!error && data) setDonations(data);
        setLoading(false);
      });
  }, [lat, lng, radiusMeters]);

  useEffect(() => {
    const channel = supabase
      .channel('donations-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donations' }, () => {
        if (lat && lng) {
          supabase
            .rpc('donations_nearby', { lat, long: lng, radius_meters: radiusMeters })
            .then(({ data, error }) => {
              if (!error && data) setDonations(data);
            });
        }
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [lat, lng, radiusMeters]);

  return { donations, loading };
}
