create table if not exists ideas (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  field text not null,
  difficulty text not null,
  technology text not null default 'No preference',
  result jsonb not null
);

alter table ideas enable row level security;

create policy "anon insert" on ideas
  for insert to anon with check (true);

create policy "anon read" on ideas
  for select to anon using (true);
