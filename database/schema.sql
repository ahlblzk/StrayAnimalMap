create table admins (
  id bigserial primary key,
  username varchar(64) not null unique,
  display_name varchar(64) not null,
  password_hash varchar(255) not null,
  role varchar(32) not null default 'operator',
  status varchar(32) not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table users (
  id bigserial primary key,
  openid varchar(128) not null unique,
  unionid varchar(128),
  nickname varchar(64) not null,
  avatar_url text,
  phone varchar(32),
  city varchar(64),
  verified boolean not null default false,
  status varchar(32) not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table animals (
  id bigserial primary key,
  code varchar(64) not null unique,
  name varchar(64) not null,
  species varchar(32) not null,
  trait varchar(128),
  status varchar(32) not null default 'pending',
  urgency varchar(32) not null default 'normal',
  description text,
  location_name varchar(128),
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  cover_url text,
  sightings_count int not null default 0,
  followers_count int not null default 0,
  tasks_count int not null default 0,
  verified_by bigint references admins(id),
  verified_at timestamptz,
  created_by bigint references users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table animal_sightings (
  id bigserial primary key,
  animal_id bigint not null references animals(id) on delete cascade,
  reporter_user_id bigint references users(id),
  note text not null,
  location_name varchar(128),
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  image_url text,
  created_at timestamptz not null default now()
);

create table reports (
  id bigserial primary key,
  code varchar(64) not null unique,
  reporter_user_id bigint references users(id),
  reporter_name varchar(64),
  title varchar(128) not null,
  species varchar(32),
  trait varchar(128),
  detail text,
  location_name varchar(128) not null,
  latitude numeric(10, 7),
  longitude numeric(10, 7),
  status varchar(32) not null default 'pending',
  review_note text,
  reviewed_by bigint references admins(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table animal_followers (
  id bigserial primary key,
  animal_id bigint not null references animals(id) on delete cascade,
  user_id bigint not null references users(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (animal_id, user_id)
);

create table rescue_tasks (
  id bigserial primary key,
  animal_id bigint not null references animals(id) on delete cascade,
  title varchar(128) not null,
  priority varchar(32) not null default 'normal',
  status varchar(32) not null default 'open',
  assignee_user_id bigint references users(id),
  receipt_text text,
  receipt_image_url text,
  due_at timestamptz,
  closed_at timestamptz,
  created_by bigint references admins(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table task_members (
  id bigserial primary key,
  task_id bigint not null references rescue_tasks(id) on delete cascade,
  user_id bigint not null references users(id) on delete cascade,
  role varchar(32) not null default 'member',
  joined_at timestamptz not null default now(),
  unique (task_id, user_id)
);

create table community_posts (
  id bigserial primary key,
  animal_id bigint references animals(id) on delete set null,
  task_id bigint references rescue_tasks(id) on delete set null,
  author_user_id bigint references users(id),
  kind varchar(32) not null,
  title varchar(128) not null,
  body text not null,
  image_url text,
  status varchar(32) not null default 'published',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table attachments (
  id bigserial primary key,
  owner_type varchar(32) not null,
  owner_id bigint not null,
  file_name varchar(255) not null,
  file_url text not null,
  mime_type varchar(128),
  file_size bigint,
  created_at timestamptz not null default now()
);

create table audit_logs (
  id bigserial primary key,
  actor_type varchar(32) not null,
  actor_id bigint not null,
  action varchar(64) not null,
  entity_type varchar(64) not null,
  entity_id bigint,
  payload jsonb,
  created_at timestamptz not null default now()
);

create index idx_animals_status on animals(status);
create index idx_animals_urgency on animals(urgency);
create index idx_sightings_animal on animal_sightings(animal_id);
create index idx_reports_status on reports(status);
create index idx_tasks_status on rescue_tasks(status);
create index idx_posts_status on community_posts(status);

alter table animals add constraint chk_animals_status check (status in ('pending', 'verified', 'urgent', 'stable', 'adopted'));
alter table animals add constraint chk_animals_urgency check (urgency in ('normal', 'urgent', 'stable'));
alter table reports add constraint chk_reports_status check (status in ('pending', 'approved', 'rejected'));
alter table rescue_tasks add constraint chk_tasks_status check (status in ('open', 'assigned', 'doing', 'done', 'closed'));
alter table community_posts add constraint chk_posts_status check (status in ('draft', 'published', 'hidden', 'deleted'));

create or replace function touch_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_animals_updated_at before update on animals
for each row execute function touch_updated_at();

create trigger trg_reports_updated_at before update on reports
for each row execute function touch_updated_at();

create trigger trg_tasks_updated_at before update on rescue_tasks
for each row execute function touch_updated_at();

create trigger trg_posts_updated_at before update on community_posts
for each row execute function touch_updated_at();
