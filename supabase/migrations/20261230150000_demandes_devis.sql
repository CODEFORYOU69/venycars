-- Seuls les comptes expressément habilités peuvent voir les coordonnées.
create table public.demandes_devis (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nom text not null check (length(btrim(nom)) between 1 and 200),
  telephone text not null check (length(btrim(telephone)) between 1 and 50),
  email text check (length(email) between 3 and 254),
  message text not null check (length(btrim(message)) between 1 and 8000),
  statut text not null default 'nouveau' check (statut in ('nouveau', 'en_cours', 'traite'))
);
create index demandes_devis_date on public.demandes_devis (created_at desc);
alter table public.demandes_devis enable row level security;
revoke all on public.demandes_devis from public, anon, authenticated;
grant select, update(statut) on public.demandes_devis to authenticated;

-- Le compte de l’atelier doit avoir confirmé son adresse auprès de Supabase Auth.
create function public.peut_gerer_devis() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from auth.users u
    where u.id = auth.uid() and u.email_confirmed_at is not null
      and lower(u.email) = 'venycar69@gmail.com'
  );
$$;
revoke all on function public.peut_gerer_devis() from public, anon;
grant execute on function public.peut_gerer_devis() to authenticated;
create policy devis_lecture on public.demandes_devis for select to authenticated
  using ((select public.peut_gerer_devis()));
create policy devis_suivi on public.demandes_devis for update to authenticated
  using ((select public.peut_gerer_devis())) with check ((select public.peut_gerer_devis()));

-- Dépôt sans accès en lecture, sans clé de service et sans retour de données client.
create function public.deposer_devis(p_nom text, p_telephone text, p_email text, p_message text)
returns void language plpgsql security definer set search_path = '' as $$
begin
  insert into public.demandes_devis (nom, telephone, email, message)
  values (btrim(p_nom), btrim(p_telephone), nullif(btrim(p_email), ''), btrim(p_message));
end;
$$;
revoke all on function public.deposer_devis(text,text,text,text) from public, authenticated;
grant execute on function public.deposer_devis(text,text,text,text) to anon;
