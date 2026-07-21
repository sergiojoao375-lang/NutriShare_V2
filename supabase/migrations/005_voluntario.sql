-- ============================================================
-- PASSO 5 — Voluntário Estafeta
-- Corre este script no SQL Editor do Supabase.
-- ============================================================

-- ---------- FUNÇÃO: doações reservadas (à espera de voluntário) por perto ----------
create or replace function donations_reservadas_nearby(lat float, long float, radius_meters int)
returns table (
  id uuid,
  titulo text,
  categoria food_category,
  lat float,
  lng float
) as $$
  select
    d.id,
    d.titulo,
    d.categoria,
    st_y(d.location::geometry) as lat,
    st_x(d.location::geometry) as lng
  from donations d
  where d.status = 'reservado' and d.voluntario_id is null
  and st_dwithin(
    d.location::geography,
    st_setsrid(st_makepoint(long, lat), 4326)::geography,
    radius_meters
  );
$$ language sql stable security definer;

-- ---------- FUNÇÃO: voluntário aceita transportar uma doação ----------
create or replace function atribuir_voluntario(p_donation_id uuid)
returns boolean as $$
begin
  update donations
  set voluntario_id = auth.uid(), status = 'em_transito'
  where id = p_donation_id and status = 'reservado' and voluntario_id is null;

  return found;
end;
$$ language plpgsql security definer;

-- ---------- REALTIME: garantir que donations está publicada ----------
do $$ begin
  alter publication supabase_realtime add table donations;
exception when duplicate_object then null; end $$;
