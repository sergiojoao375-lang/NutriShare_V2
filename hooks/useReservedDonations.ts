'use client';

import { useState, useEffect, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';

export type ReservedDonationItem = {
  id: string;
  titulo: string;
  categoria: string;
  lat: number;
  lng: number;
};

export function useReservedDonations({
  lat,
  lng,
  radiusMeters,
}: {
  lat?: number;
  lng?: number;
  radiusMeters: number;
}) {
  const [donations, setDonations] = useState<ReservedDonationItem[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const fetchDonations = useCallback(() => {
    if (!lat || !lng) return;
    setLoading(true);
    supabase
      .rpc('donations_reservadas_nearby', { lat, long: lng, radius_meters: radiusMeters })
      .then(({ data, error }) => {
        if (!error && data) setDonations(data);
        setLoading(false);
      });
  }, [lat, lng, radiusMeters]);

  useEffect(() => {
    fetchDonations();
  }, [fetchDonations]);

  useEffect(() => {
    const channel = supabase
      .channel('reserved-donations-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'donations' }, () => {
        fetchDonations();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchDonations]);

  return { donations, loading, refetch: fetchDonations };
}
