'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export function ResolverDenunciaButton({ denunciaId }: { denunciaId: string }) {
  const [loading, setLoading] = useState(false);
  const supabase = createClient();
  const router = useRouter();

  const resolver = async () => {
    setLoading(true);
    await supabase.from('reports').update({ resolvido: true }).eq('id', denunciaId);
    router.refresh();
  };

  return (
    <button
      onClick={resolver}
      disabled={loading}
      className="text-xs bg-papaia hover:bg-papaia-escuro disabled:bg-casca/20 text-white rounded-full px-3 py-1.5 whitespace-nowrap"
    >
      {loading ? '...' : 'Marcar resolvida'}
    </button>
  );
}
