-- ============================================================
-- NUTRISHARE — SCHEMA COMPLETO (Passos 1, 2 e 3)
-- Corre este script inteiro, de uma vez, no SQL Editor do Supabase.
-- É seguro correr mais do que uma vez (não duplica nada).
-- ============================================================

-- ---------- EXTENSÕES ----------
create extension if not exists postgis;

-- ---------- ENUMS ----------
do $$ begin
  create type user_role as enum ('doador', 'receptor', 'voluntario', 'admin');
exception when duplicate_object then null; end $$;

do $$ begin
  create type donation_status as enum ('disponivel', 'reservado', 'em_transito', 'entregue', 'expirado');
exception when duplicate_object then null; end $$;

do $$ begin
  create type food_category as enum ('padaria', 'cozinhado', 'fresco', 'enlatado', 'outro');
exception when duplicate_object then null; end $$;

-- ---------- TABELA: profiles ----------
create table if not exists profiles (
  id uuid references auth.users on delete cascade primary key,
  nome text not null,
  role user_role not null default 'receptor',
  telefone text,
  organizacao text,
  location geometry(Point, 4326),
  avatar_url text,
  aceitou_termo_responsabilidade boolean default false,
  created_at timestamptz default now()
);

alter table profiles enable row level security;

do $$ begin
  create policy "Perfis públicos visíveis a todos"
  on profiles for select
  using (true);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Utilizador edita o próprio perfil"
  on profiles for update
  using (auth.uid() = id);
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Utilizador cria o próprio perfil"
  on profiles for insert
  with check (auth.uid() = id);
exception when duplicate_object then null; end $$;

-- ---------- TABELA: donations ----------
create table if not exists donations (
  id uuid default gen_random_uuid() primary key,
  doador_id uuid references profiles(id) not null,
  titulo text not null,
  descricao text,
  quantidade_kg numeric,
  categoria food_category not null,
  foto_url text,
  location geometry(Point, 4326) not null,
  status donation_status default 'disponivel',
  receptor_id uuid references profiles(id),
  voluntario_id uuid references profiles(id),
  validade timestamptz not null,
  co2_evitado_kg numeric,
  created_at timestamptz default now()
);

create index if not exists donations_location_idx on donations using gist (location);

alter table donations enable row level security;

do $$ begin
  create policy "Doações disponíveis visíveis a todos"
  on donations for select
  using (status = 'disponivel' or auth.uid() in (doador_id, receptor_id, voluntario_id));
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Doador cria doação"
  on donations for insert
  with check (
    auth.uid() = doador_id
    and exists (select 1 from profiles where id = auth.uid() and role = 'doador')
  );
exception when duplicate_object then null; end $$;

-- ---------- FUNÇÃO: buscar doações num raio (metros) ----------
create or replace function donations_nearby(lat float, long float, radius_meters int)
returns table (
  id uuid,
  titulo text,
  categoria food_category,
  validade timestamptz,
  lat float,
  lng float
) as $$
  select
    d.id,
    d.titulo,
    d.categoria,
    d.validade,
    st_y(d.location::geometry) as lat,
    st_x(d.location::geometry) as lng
  from donations d
  where d.status = 'disponivel'
  and st_dwithin(
    d.location::geography,
    st_setsrid(st_makepoint(long, lat), 4326)::geography,
    radius_meters
  );
$$ language sql stable;

-- ---------- FUNÇÃO: criar doação com ponto geográfico ----------
create or replace function criar_doacao_com_localizacao(
  p_doador_id uuid,
  p_titulo text,
  p_descricao text,
  p_quantidade_kg numeric,
  p_categoria food_category,
  p_foto_url text,
  p_lat float,
  p_lng float,
  p_validade timestamptz
)
returns uuid as $$
declare
  nova_doacao_id uuid;
begin
  insert into donations (
    doador_id, titulo, descricao, quantidade_kg, categoria,
    foto_url, location, validade
  )
  values (
    p_doador_id, p_titulo, p_descricao, p_quantidade_kg, p_categoria,
    p_foto_url, st_setsrid(st_makepoint(p_lng, p_lat), 4326), p_validade
  )
  returning id into nova_doacao_id;

  return nova_doacao_id;
end;
$$ language plpgsql security definer;

-- ---------- STORAGE: bucket de fotos ----------
insert into storage.buckets (id, name, public)
values ('doacoes-fotos', 'doacoes-fotos', true)
on conflict (id) do nothing;

do $$ begin
  create policy "Autenticado faz upload de fotos"
  on storage.objects for insert
  with check (bucket_id = 'doacoes-fotos' and auth.role() = 'authenticated');
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Fotos de doações são públicas"
  on storage.objects for select
  using (bucket_id = 'doacoes-fotos');
exception when duplicate_object then null; end $$;

-- ---------- TRIGGER: cria o perfil automaticamente no registo ----------
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, nome, role, organizacao)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'nome', 'Utilizador'),
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'receptor'),
    new.raw_user_meta_data->>'organizacao'
  );
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- TABELA: conversations ----------
create table if not exists conversations (
  id uuid default gen_random_uuid() primary key,
  donation_id uuid references donations(id) not null,
  created_at timestamptz default now()
);

-- ---------- TABELA: messages ----------
create table if not exists messages (
  id uuid default gen_random_uuid() primary key,
  conversation_id uuid references conversations(id) not null,
  sender_id uuid references profiles(id) not null,
  content text not null,
  created_at timestamptz default now()
);

alter table conversations enable row level security;
alter table messages enable row level security;

do $$ begin
  create policy "Envolvidos veem conversa"
  on conversations for select
  using (
    exists (
      select 1 from donations d
      where d.id = donation_id
      and auth.uid() in (d.doador_id, d.receptor_id, d.voluntario_id)
    )
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Envolvidos enviam mensagens"
  on messages for insert
  with check (
    auth.uid() = sender_id
    and exists (
      select 1 from conversations c
      join donations d on d.id = c.donation_id
      where c.id = conversation_id
      and auth.uid() in (d.doador_id, d.receptor_id, d.voluntario_id)
    )
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Envolvidos leem mensagens"
  on messages for select
  using (
    exists (
      select 1 from conversations c
      join donations d on d.id = c.donation_id
      where c.id = conversation_id
      and auth.uid() in (d.doador_id, d.receptor_id, d.voluntario_id)
    )
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "Envolvidos atualizam doação"
  on donations for update
  using (auth.uid() in (doador_id, receptor_id, voluntario_id));
exception when duplicate_object then null; end $$;

-- ---------- FUNÇÃO: reservar doação + criar conversa ----------
create or replace function reservar_doacao(p_donation_id uuid)
returns uuid as $$
declare
  v_conversation_id uuid;
begin
  update donations
  set status = 'reservado', receptor_id = auth.uid()
  where id = p_donation_id and status = 'disponivel';

  if not found then
    raise exception 'Esta doação já não está disponível';
  end if;

  insert into conversations (donation_id) values (p_donation_id)
  returning id into v_conversation_id;

  return v_conversation_id;
end;
$$ language plpgsql security definer;

do $$ begin
  alter publication supabase_realtime add table messages;
exception when duplicate_object then null; end $$;

-- ============================================================
-- FIM DO SCHEMA — confirma no final correndo:
--   select table_name from information_schema.tables where table_schema = 'public';
-- Deves ver: profiles, donations, conversations, messages
-- ============================================================
