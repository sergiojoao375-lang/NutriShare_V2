'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

export type Notification = {
  id: string;
  tipo: string;
  titulo: string;
  lida: boolean;
  created_at: string;
};

export function useNotifications(userId: string | null) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const supabase = createClient();

  useEffect(() => {
    if (!userId) return;

    supabase
      .from('notifications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(20)
      .then(({ data }) => data && setNotifications(data));

    const channel = supabase
      .channel(`notifications-${userId}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'notifications', filter: `user_id=eq.${userId}` },
        (payload) => {
          setNotifications((prev) => [payload.new as Notification, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [userId]);

  const marcarComoLida = async (id: string) => {
    await supabase.from('notifications').update({ lida: true }).eq('id', id);
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, lida: true } : n)));
  };

  const naoLidas = notifications.filter((n) => !n.lida).length;

  return { notifications, marcarComoLida, naoLidas };
}
