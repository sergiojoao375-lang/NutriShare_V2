'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [montado, setMontado] = useState(false);

  // Evita mismatch de hidratação: só sabemos o tema real depois de montar no cliente
  useEffect(() => setMontado(true), []);
  if (!montado) return <div className="w-8 h-8" />;

  const proximoTema = theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark';
  const icone = theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🖥️';

  return (
    <button
      onClick={() => setTheme(proximoTema)}
      title={`Tema: ${theme}`}
      className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-folha/10 dark:hover:bg-aveia/10 transition-colors text-sm"
    >
      {icone}
    </button>
  );
}
