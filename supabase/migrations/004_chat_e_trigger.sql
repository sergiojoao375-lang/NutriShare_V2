-- ============================================================
-- PASSO 4 — Trigger de perfil (correção) + Chat em tempo real
-- Corre este script inteiro no SQL Editor do Supabase.
-- ============================================================

-- ---------- TRIGGER: cria o perfil automaticamente no registo ----------
-- (Substitui o insert manual que era feito no frontend — resolve o erro
-- de RLS que acontecia antes da confirmação de email.)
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

-- Só quem está envolvido na doação (doador, receptor ou voluntário) vê a conversa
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

-- ---------- POLICY: permitir update da doação a quem está envolvido ----------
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

-- ---------- REALTIME: garantir que a tabela messages está publicada ----------
do $$ begin
  alter publication supabase_realtime add table messages;
exception when duplicate_object then null; end $$;
