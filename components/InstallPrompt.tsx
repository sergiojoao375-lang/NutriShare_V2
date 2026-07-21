'use client';

import { useState, useEffect } from 'react';

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<Event | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setVisible(true);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    // @ts-expect-error — a API BeforeInstallPromptEvent não está nos tipos padrão do DOM
    deferredPrompt.prompt();
    // @ts-expect-error — idem
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[2000] bg-folha dark:bg-papaia text-aveia dark:text-folha-escuro rounded-2xl p-4 flex items-center justify-between shadow-lg sm:max-w-sm sm:left-auto sm:right-4">
      <div>
        <p className="font-display font-medium text-sm">Instalar NutriShare</p>
        <p className="text-xs opacity-70">Acesso rápido, como uma app nativa</p>
      </div>
      <div className="flex gap-2">
        <button onClick={() => setVisible(false)} className="text-xs opacity-70 px-2">
          Agora não
        </button>
        <button
          onClick={handleInstall}
          className="bg-aveia dark:bg-folha-escuro text-folha dark:text-aveia text-xs font-medium rounded-full px-3 py-1.5"
        >
          Instalar
        </button>
      </div>
    </div>
  );
}
