import type { Message } from '@/hooks/useRealtimeMessages';

export function MessageBubble({ message, isOwn }: { message: Message; isOwn: boolean }) {
  const hora = new Date(message.created_at).toLocaleTimeString('pt-PT', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${
          isOwn
            ? 'bg-folha dark:bg-papaia text-aveia dark:text-folha-escuro rounded-br-sm'
            : 'bg-white dark:bg-folha/40 text-casca dark:text-aveia rounded-bl-sm'
        }`}
      >
        <p>{message.content}</p>
        <span
          className={`text-[10px] block mt-1 ${
            isOwn ? 'text-aveia/60 dark:text-folha-escuro/60' : 'text-casca/40 dark:text-aveia/40'
          }`}
        >
          {hora}
        </span>
      </div>
    </div>
  );
}
