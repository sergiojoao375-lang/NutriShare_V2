import Link from 'next/link';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-5xl mx-auto p-4">
      <div className="flex gap-1 mb-6 border-b border-folha/10 dark:border-aveia/10">
        <Link
          href="/admin/metricas"
          className="px-4 py-2 text-sm text-casca/60 dark:text-aveia/60 hover:text-papaia-escuro dark:hover:text-papaia border-b-2 border-transparent hover:border-papaia transition-colors"
        >
          📊 Métricas
        </Link>
        <Link
          href="/admin/denuncias"
          className="px-4 py-2 text-sm text-casca/60 dark:text-aveia/60 hover:text-papaia-escuro dark:hover:text-papaia border-b-2 border-transparent hover:border-papaia transition-colors"
        >
          ⚠️ Denúncias
        </Link>
        <Link
          href="/admin/utilizadores"
          className="px-4 py-2 text-sm text-casca/60 dark:text-aveia/60 hover:text-papaia-escuro dark:hover:text-papaia border-b-2 border-transparent hover:border-papaia transition-colors"
        >
          👥 Utilizadores
        </Link>
      </div>
      {children}
    </div>
  );
}
