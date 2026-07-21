'use client';

import { useState, useRef } from 'react';
import { criarDoacao } from './actions';
import { useGeolocation } from '@/hooks/useGeolocation';

const CATEGORIAS = [
  { value: 'padaria', label: '🥖 Padaria' },
  { value: 'cozinhado', label: '🍲 Cozinhado' },
  { value: 'fresco', label: '🥦 Fresco' },
  { value: 'enlatado', label: '🥫 Enlatado' },
  { value: 'outro', label: '📦 Outro' },
];

export function NovaDoacaoForm({ erroInicial }: { erroInicial?: string }) {
  const { position, error: geoError } = useGeolocation();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async (formData: FormData) => {
    if (!position) {
      alert('Precisamos da tua localização para publicar a doação.');
      return;
    }
    formData.set('lat', position.lat.toString());
    formData.set('lng', position.lng.toString());

    setSubmitting(true);
    try {
      await criarDoacao(formData);
    } catch {
      // O redirect da Server Action lança um erro interno esperado do
      // Next.js — não é um erro real, por isso não tratamos aqui.
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <h1 className="font-display text-2xl font-medium text-casca dark:text-aveia mb-6">Nova Doação</h1>

      {erroInicial && (
        <p className="text-sm text-papaia-escuro bg-papaia/10 border border-papaia/20 rounded-xl px-3 py-2 mb-4">
          {erroInicial}
        </p>
      )}

      <form action={handleSubmit} className="space-y-4">
        <label
          htmlFor="foto"
          className="block border-2 border-dashed border-folha/20 dark:border-aveia/20 rounded-2xl p-6 text-center cursor-pointer hover:border-papaia transition-colors"
        >
          {previewUrl ? (
            <img src={previewUrl} alt="Pré-visualização" className="mx-auto h-40 object-cover rounded-lg" />
          ) : (
            <span className="text-casca/50 dark:text-aveia/50">📷 Toca para adicionar uma foto</span>
          )}
          <input
            ref={fileInputRef}
            type="file"
            id="foto"
            name="foto"
            accept="image/*"
            onChange={handleFotoChange}
            className="hidden"
          />
        </label>

        <input
          name="titulo"
          required
          placeholder="Título (ex: Pão do dia)"
          className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 text-casca dark:text-aveia px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
        />

        <textarea
          name="descricao"
          placeholder="Descrição (opcional)"
          className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 text-casca dark:text-aveia px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
        />

        <div className="grid grid-cols-2 gap-3">
          <input
            name="quantidade_kg"
            type="number"
            step="0.1"
            required
            placeholder="Quantidade (kg)"
            className="rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 text-casca dark:text-aveia px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          />

          <select
            name="categoria"
            required
            defaultValue=""
            className="rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 text-casca dark:text-aveia px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          >
            <option value="" disabled>
              Categoria
            </option>
            {CATEGORIAS.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <label className="block text-sm text-casca/60 dark:text-aveia/60">
          Válido até
          <input
            name="validade"
            type="datetime-local"
            required
            className="w-full rounded-xl border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 text-casca dark:text-aveia px-4 py-2.5 mt-1 focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
          />
        </label>

        {geoError && (
          <p className="text-sm text-red-500">⚠️ {geoError} — ativa a localização para continuar.</p>
        )}

        <button
          type="submit"
          disabled={submitting || !position}
          className="w-full bg-folha hover:bg-folha-claro dark:bg-papaia dark:hover:bg-papaia-escuro disabled:bg-casca/20 text-aveia dark:text-folha-escuro font-medium rounded-full py-3 transition-colors"
        >
          {submitting ? 'A publicar...' : 'Publicar Doação'}
        </button>
      </form>
    </div>
  );
}
