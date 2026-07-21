-- ============================================================
-- PASSO 7 — Dashboard ESG do Doador
-- Corre este script no SQL Editor do Supabase.
-- ============================================================

-- ---------- TRIGGER: calcular CO2 evitado automaticamente ----------
-- Estimativa: cada kg de comida desperdiçada evita ~2.5kg de CO2
-- equivalente (referência usada em estudos de desperdício alimentar).
create or replace function calcular_co2_ao_entregar()
returns trigger as $$
begin
  if new.status = 'entregue' and old.status is distinct from 'entregue' then
    new.co2_evitado_kg := coalesce(new.quantidade_kg, 0) * 2.5;
  end if;
  return new;
end;
$$ language plpgsql;

drop trigger if exists trigger_calcular_co2 on donations;
create trigger trigger_calcular_co2
before update on donations
for each row execute function calcular_co2_ao_entregar();

-- ---------- FUNÇÃO: marcar doação como entregue ----------
-- Qualquer um dos envolvidos (doador, receptor ou voluntário) pode
-- confirmar a entrega, a partir do chat.
create or replace function marcar_entregue(p_conversation_id uuid)
returns boolean as $$
declare
  v_donation_id uuid;
begin
  select donation_id into v_donation_id from conversations where id = p_conversation_id;

  update donations
  set status = 'entregue'
  where id = v_donation_id
  and auth.uid() in (doador_id, receptor_id, voluntario_id)
  and status in ('reservado', 'em_transito');

  return found;
end;
$$ language plpgsql security definer;

-- ---------- FUNÇÃO: estatísticas ESG do doador ----------
create or replace function estatisticas_esg_doador(p_doador_id uuid)
returns table (
  total_doacoes bigint,
  total_kg_salvos numeric,
  total_co2_evitado numeric,
  doacoes_por_mes json
) as $$
begin
  return query
  select
    count(*) filter (where status = 'entregue'),
    coalesce(sum(quantidade_kg) filter (where status = 'entregue'), 0),
    coalesce(sum(co2_evitado_kg) filter (where status = 'entregue'), 0),
    (
      select json_agg(row_to_json(t))
      from (
        select
          to_char(created_at, 'YYYY-MM') as mes,
          sum(quantidade_kg) as kg,
          count(*) as doacoes
        from donations
        where doador_id = p_doador_id and status = 'entregue'
        group by to_char(created_at, 'YYYY-MM')
        order by mes
      ) t
    )
  from donations
  where doador_id = p_doador_id;
end;
$$ language plpgsql security definer;

-- ---------- FUNÇÃO AUXILIAR: status + participantes de uma conversa ----------
-- Usada no chat para saber se pode mostrar o botão "Marcar como entregue"
create or replace function conversa_donation_status(p_conversation_id uuid)
returns table (
  donation_id uuid,
  status donation_status,
  is_participante boolean
) as $$
  select
    d.id,
    d.status,
    auth.uid() in (d.doador_id, d.receptor_id, d.voluntario_id)
  from conversations c
  join donations d on d.id = c.donation_id
  where c.id = p_conversation_id;
$$ language sql stable security definer;
