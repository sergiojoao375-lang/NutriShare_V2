-- ============================================================
-- PASSO 8 — Painel Admin
-- Corre este script no SQL Editor do Supabase.
-- ============================================================

-- ---------- TABELA: reports (denúncias) ----------
create table if not exists reports (
  id uuid default gen_random_uuid() primary key,
  reporter_id uuid references profiles(id) not null,
  reported_donation_id uuid references donations(id),
  reported_user_id uuid references profiles(id),
  motivo text not null,
  resolvido boolean default false,
  created_at timestamptz default now()
);

alter table reports enable row level security;

-- Quem denunciou vê a própria denúncia; admins veem todas
do $$ begin
  create policy "Reporter e admin veem denuncia"
  on reports for select
  using (
    auth.uid() = reporter_id
    or exists (select 1 from profiles where id = auth.uid() and role = 'admin')
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Autenticado cria denuncia"
  on reports for insert
  with check (auth.uid() = reporter_id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Admin resolve denuncia"
  on reports for update
  using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));
exception when duplicate_object then null; end $$;

-- ---------- ACESSO ADMIN: visibilidade total para moderação ----------
do $$ begin
  create policy "Admin ve todas as doacoes"
  on donations for select
  using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Admin ve todas as mensagens"
  on messages for select
  using (exists (select 1 from profiles where id = auth.uid() and role = 'admin'));
exception when duplicate_object then null; end $$;

-- ---------- FUNÇÃO: métricas globais (só admin) ----------
create or replace function metricas_globais()
returns table (
  total_utilizadores bigint,
  total_doadores bigint,
  total_receptores bigint,
  total_voluntarios bigint,
  total_doacoes_entregues bigint,
  total_kg_salvos numeric,
  total_co2_evitado numeric,
  denuncias_pendentes bigint
) as $$
begin
  if not exists (select 1 from profiles where id = auth.uid() and role = 'admin') then
    raise exception 'Acesso negado: só administradores podem ver métricas globais';
  end if;

  return query
  select
    (select count(*) from profiles),
    (select count(*) from profiles where role = 'doador'),
    (select count(*) from profiles where role = 'receptor'),
    (select count(*) from profiles where role = 'voluntario'),
    (select count(*) from donations where status = 'entregue'),
    (select coalesce(sum(quantidade_kg), 0) from donations where status = 'entregue'),
    (select coalesce(sum(co2_evitado_kg), 0) from donations where status = 'entregue'),
    (select count(*) from reports where resolvido = false);
end;
$$ language plpgsql security definer;

-- ============================================================
-- IMPORTANTE: como tornar um utilizador Admin
-- O registo público nunca oferece o papel "admin" (por segurança).
-- Para testares o painel, atribui manualmente no Supabase:
--
--   update profiles set role = 'admin' where id = '<uuid-do-utilizador>';
--
-- (o uuid encontra-se em Authentication → Users, ou em Table Editor → profiles)
-- ============================================================
