'use client';

import { useEffect, useRef, useState } from 'react';
import { useRealtimeMessages } from '@/hooks/useRealtimeMessages';
import { createClient } from '@/lib/supabase/client';
import { MessageBubble } from './MessageBubble';
import { MarcarEntregueButton } from './MarcarEntregueButton';
import { DenunciarButton } from './DenunciarButton';

export function ChatWindow({ conversationId }: { conversationId: string }) {
  const { messages, sendMessage } = useRealtimeMessages(conversationId);
  const [input, setInput] = useState('');
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setCurrentUserId(data.user?.id ?? null);
    });
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const texto = input;
    setInput('');
    await sendMessage(texto);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] bg-aveia dark:bg-folha-escuro">
      <div className="px-4 py-3 border-b border-folha/10 dark:border-aveia/10 flex items-center justify-between">
        <div>
          <h2 className="font-display font-medium text-casca dark:text-aveia">Combinar recolha</h2>
          <p className="text-xs text-casca/50 dark:text-aveia/50">
            Os teus dados pessoais não são partilhados nesta conversa
          </p>
        </div>
        <div className="flex items-center gap-3">
          <DenunciarButton conversationId={conversationId} />
          <MarcarEntregueButton conversationId={conversationId} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-2">
        {messages.length === 0 && (
          <p className="text-center text-sm text-casca/40 dark:text-aveia/40 mt-8">
            Envia a primeira mensagem para combinar os detalhes da recolha.
          </p>
        )}

        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} isOwn={msg.sender_id === currentUserId} />
        ))}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSend}
        className="p-3 border-t border-folha/10 dark:border-aveia/10 flex gap-2"
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escreve uma mensagem..."
          className="flex-1 rounded-full border border-folha/15 dark:border-aveia/15 bg-white dark:bg-folha/40 text-casca dark:text-aveia px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-papaia/50 focus:border-papaia transition-colors"
        />
        <button
          type="submit"
          disabled={!input.trim()}
          className="bg-papaia hover:bg-papaia-escuro disabled:bg-casca/20 text-white rounded-full px-4 py-2 text-sm font-medium transition-colors"
        >
          Enviar
        </button>
      </form>
    </div>
  );
}
