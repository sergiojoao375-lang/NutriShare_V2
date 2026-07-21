import { NovaDoacaoForm } from './NovaDoacaoForm';

export default async function NovaDoacaoPage({
  searchParams,
}: {
  searchParams: Promise<{ erro?: string }>;
}) {
  const { erro } = await searchParams;
  return <NovaDoacaoForm erroInicial={erro} />;
}
