create table images (
  id uuid primary key default gen_random_uuid(),
  filename text not null,
  width_km numeric,
  height_km numeric,
  created_at timestamptz default now()
);

create table related_images (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references images(id) on delete cascade,
  image_url text not null,
  created_at timestamptz default now()
);
