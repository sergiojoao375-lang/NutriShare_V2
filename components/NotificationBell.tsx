'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useNotifications } from '@/hooks/useNotifications';

export function NotificationBell() {
  const [userId, setUserId] = useState<string | null>(null);
  const [aberto, setAberto] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const supabase = createClient();
  const { notifications, marcarComoLida, naoLidas } = useNotifications(userId);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUserId(data.user?.id ?? null));
  }, []);

  useEffect(() => {
    const handleClickFora = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setAberto(false);
    };
    document.addEventListener('mousedown', handleClickFora);
    return () => document.removeEventListener('mousedown', handleClickFora);
  }, []);

  if (!userId) return null;

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setAberto((v) => !v)}
        className="relative w-8 h-8 flex items-center justify-center rounded-full hover:bg-folha/10 dark:hover:bg-aveia/10 transition-colors"
      >
        🔔
        {naoLidas > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-papaia text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
            {naoLidas > 9 ? '9+' : naoLidas}
          </span>
        )}
      </button>

      {aberto && (
        <div className="absolute right-0 mt-2 w-80 max-h-96 overflow-y-auto bg-white dark:bg-folha rounded-2xl shadow-lg border border-folha/10 dark:border-aveia/10 z-[2000]">
          <div className="px-4 py-3 border-b border-folha/10 dark:border-aveia/10">
            <p className="font-display text-sm font-medium text-casca dark:text-aveia">Notificações</p>
          </div>

          {notifications.length === 0 && (
            <p className="text-sm text-casca/40 dark:text-aveia/40 text-center py-8">Sem notificações por agora.</p>
          )}

          {notifications.map((n) => (
            <button
              key={n.id}
              onClick={() => marcarComoLida(n.id)}
              className={`block w-full text-left px-4 py-3 text-sm border-b border-folha/5 dark:border-aveia/5 last:border-0 hover:bg-folha/5 dark:hover:bg-aveia/5 transition-colors ${
                n.lida ? 'text-casca/40 dark:text-aveia/40' : 'text-casca dark:text-aveia font-medium'
              }`}
            >
              {n.titulo}
              <span className="block text-xs text-casca/40 dark:text-aveia/40 font-normal mt-1">
                {new Date(n.created_at).toLocaleDateString('pt-PT')}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
