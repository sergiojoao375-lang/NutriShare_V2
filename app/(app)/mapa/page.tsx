import { MapViewLoader } from '@/components/map/MapViewLoader';
import { createClient } from '@/lib/supabase/server';
import Link from 'next/link';

export default async function MapaPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let role: string | null = null;
  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .single();
    role = profile?.role ?? null;
  }

  return (
    <div className="relative">
      <MapViewLoader erroInicial={erro} />

      {role === 'doador' && (
        <Link
          href="/doacoes/nova"
          className="fixed bottom-6 right-6 z-[1500] bg-papaia hover:bg-papaia-escuro text-white font-medium rounded-full pl-5 pr-6 py-3.5 shadow-lg shadow-papaia/30 flex items-center gap-2 text-sm transition-colors"
        >
          <span className="text-lg leading-none">+</span> Nova Doação
        </Link>
      )}
    </div>
  );
}
