-- ============================================================
-- PASSO 9 — Smart Matching Preditivo
-- Corre este script no SQL Editor do Supabase.
-- ============================================================

-- ---------- TABELA: notifications ----------
create table if not exists notifications (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references profiles(id) not null,
  tipo text not null,
  titulo text not null,
  lida boolean default false,
  metadata jsonb,
  created_at timestamptz default now()
);

alter table notifications enable row level security;

do $$ begin
  create policy "Utilizador ve as proprias notificacoes"
  on notifications for select
  using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Utilizador marca as proprias notificacoes como lidas"
  on notifications for update
  using (auth.uid() = user_id);
exception when duplicate_object then null; end $$;

do $$ begin
  alter publication supabase_realtime add table notifications;
exception when duplicate_object then null; end $$;

-- ---------- FUNÇÃO: detetar padrões de doação recorrentes ----------
-- Deteta, por doador+categoria+dia da semana, padrões que se repetiram
-- pelo menos 3 vezes nos últimos 90 dias. É deteção estatística simples
-- (não é um modelo de IA treinado) — mas é honesta e entrega valor real.
create or replace function detetar_padroes_recorrentes()
returns table (
  doador_id uuid,
  categoria food_category,
  dia_semana int,
  ocorrencias bigint,
  media_kg numeric
) as $$
  select
    doador_id,
    categoria,
    extract(dow from created_at)::int as dia_semana,
    count(*) as ocorrencias,
    avg(quantidade_kg) as media_kg
  from donations
  where status = 'entregue'
    and created_at > now() - interval '90 days'
  group by doador_id, categoria, extract(dow from created_at)
  having count(*) >= 3;
$$ language sql stable security definer;

-- ============================================================
-- PASSOS MANUAIS (fora deste script — ver README para detalhe):
--
-- 1. Ativar extensões: Database → Extensions → ativa "pg_cron" e "pg_net"
--
-- 2. Deploy da Edge Function (a partir do teu terminal, na raiz do
--    projeto, com a Supabase CLI instalada):
--      npx supabase login
--      npx supabase link --project-ref <teu-project-ref>
--      npx supabase functions deploy smart-matching
--
-- 3. Agendar a execução diária (substitui os valores marcados):
--
--   select cron.schedule(
--     'smart-matching-diario',
--     '0 18 * * *',  -- todos os dias às 18:00 UTC
--     $$
--     select net.http_post(
--       url := 'https://<TEU_PROJECT_REF>.supabase.co/functions/v1/smart-matching',
--       headers := jsonb_build_object(
--         'Authorization', 'Bearer <A_TUA_SERVICE_ROLE_KEY>',
--         'Content-Type', 'application/json'
--       )
--     );
--     $$
--   );
-- ============================================================
