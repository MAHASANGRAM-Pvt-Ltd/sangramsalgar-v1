create type public.app_role as enum ('admin', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  role public.app_role not null,
  unique (user_id, role)
);

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

alter table public.user_roles enable row level security;

create policy "Users can read own roles"
  on public.user_roles for select to authenticated
  using (auth.uid() = user_id);

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.user_roles
    where user_id = _user_id
      and role = _role
  )
$$;

grant execute on function public.has_role(uuid, public.app_role) to authenticated;

create table public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  excerpt text not null default '',
  content_md text not null default '',
  category text not null default 'article',
  tags text[] not null default '{}',
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  reading_minutes integer not null default 3,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

grant select on public.blog_posts to anon;
grant select, insert, update, delete on public.blog_posts to authenticated;
grant all on public.blog_posts to service_role;

alter table public.blog_posts enable row level security;

create policy "Public can read published posts"
  on public.blog_posts for select to anon, authenticated
  using (status = 'published');

create policy "Admins manage all posts"
  on public.blog_posts for all to authenticated
  using (public.has_role(auth.uid(), 'admin'))
  with check (public.has_role(auth.uid(), 'admin'));

create index blog_posts_published_idx
  on public.blog_posts (published_at desc)
  where status = 'published';

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end
$$;

create trigger blog_posts_set_updated_at
  before update on public.blog_posts
  for each row execute function public.set_updated_at();

create or replace function public.grant_owner_admin()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.email is not null and lower(new.email) = 'mahasangramprivatelimited@gmail.com'
     and not public.has_role(new.id, 'admin') then
    insert into public.user_roles (user_id, role) values (new.id, 'admin') on conflict do nothing;
  end if;
  return new;
end
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.grant_owner_admin();

insert into public.blog_posts (slug, title, excerpt, content_md, category, tags, status, published_at, reading_minutes) values
('building-agrismart-ai-crop-advisory-smallholder-farmers',
 'Building AgriSmart: AI Crop Advisory for Smallholder Farmers',
 $q$How MAHASANGRAM PRIVATE LIMITED built an AI-powered crop advisory ecosystem for smallholder farms in India - the five-layer pipeline, multilingual delivery, and the cloud programmes scaling it.$q$,
 $md$## Why smallholder farms need a different kind of advisory

A smallholder farmer makes dozens of season-defining decisions - what to plant, when to irrigate, how to read a week of unusual weather - often without timely, localised guidance in their own language. Enterprise agritech rarely reaches these plots. AgriSmart, built by MAHASANGRAM PRIVATE LIMITED, the technology venture I founded in Pune, India, is designed around exactly that gap.

## Five connected layers

The advisory works as a pipeline:

1. **Field question.** The farmer starts with their crop, plot and language.
2. **Unified data layer.** Soil analysis, weather intelligence, crop data, IoT field sensing and remote sensing come together in one place.
3. **AI/ML analysis.** Models read yield potential, risk and crop disease signals for the specific plot.
4. **Contextual advisory.** The output is a plot-specific recommendation - what to do, when, and why.
5. **Action.** The farmer receives an actionable recommendation, not a dashboard.

## What that means in practice

AgriSmart brings smart farming and precision agriculture capabilities to plots that enterprise agritech usually skips: AI crop advisory, soil health analysis, weather intelligence, IoT field monitoring, crop disease detection, irrigation recommendations and expert consultation - with multilingual support designed for India's regional languages, and an agricultural marketplace connecting farmers to inputs and buyers.

## Scaling infrastructure

The venture was selected for BIRAC's National Bio-Entrepreneurship Programme and onboarded to the IBM Cloud Startup Programme and Google Cloud for Startups - cloud infrastructure that lets the advisory scale across crops, seasons and regions of India.

Read the full breakdown on the [AgriSmart project page](/projects/agrismart).$md$,
 'agriculture',
 array['AgriSmart','AI','Smart Farming','Precision Agriculture'],
 'published',
 '2026-10-01 06:00+00',
 5),
('ai-content-moderation-research-indiaai',
 'AI-Powered Content Moderation: Research on IndiaAI',
 $q$My research on multilingual AI-powered content moderation for responsible digital ecosystems, published on IndiaAI - the Government of India national AI platform.$q$,
 $md$## Moderation that works across India's languages

My research on **AI-powered content moderation for responsible digital ecosystems** is published on IndiaAI, the Government of India's national AI platform. The work starts from a simple observation: harmful content does not respect language boundaries, but most moderation tooling does.

## What the research covers

- Multilingual harmful-content detection across India's regional languages
- The gap between moderation systems trained on English data and the linguistic reality of Indian platforms
- Responsible deployment: fairness, transparency and evidence-driven evaluation of moderation models

## Why it matters for responsible AI

Responsible AI is not a policy paragraph; it is an engineering discipline. For India - a country with hundreds of languages - multilingual fairness is a prerequisite for any moderation or advisory system that claims to serve the public. The same principle carries into my work at MAHASANGRAM PRIVATE LIMITED, where every system we build is designed for the language of the person it serves.

The full paper is listed on the [speaking & writing page](/speaking), alongside my contributions to the OpenAI Developer Forum.$md$,
 'research',
 array['Responsible AI','IndiaAI','Content Moderation'],
 'published',
 '2026-10-08 06:00+00',
 4),
('speaking-responsible-ai-youth-forums',
 'Speaking About Responsible AI: Notes from Youth Forums and National Platforms',
 $q$Lessons from speaking on AI for agriculture, climate resilience and digital governance at the Global Youth Parliament, World Food India and IMUN - and what responsible AI demands of a speaker.$q$,
 $md$## Talks grounded in deployed systems

I speak about AI for agriculture, climate resilience, responsible AI and digital governance in India - always from work actually built and deployed with MAHASANGRAM PRIVATE LIMITED, not slideware. Every talk maps to a system that shipped: an AI crop advisory for smallholder farms, civic technology running inside public systems, or moderation research published on IndiaAI.

## Where the forums have taken the work

- **Global Youth Parliament (2021, 2023, 2024)** - three editions of youth leadership dialogue, recognised with the Global Youth Leadership Award for youth-led social impact work.
- **World Food India 2024** - presented FoodBank, our hyperlocal surplus food redistribution initiative, recognised at the national event by the Ministry of Food Processing Industries.
- **India International Model United Nations (2025)** - multilateral policy dialogues that sharpen how I argue for evidence-driven technology policy.
- **MyGov India & Tryst, IIT Delhi campus ambassadorships** - carrying national civic campaigns and technology outreach to campus.

## Three things I keep learning about speaking

1. **Lead with the decision, not the model.** Farmers, officials and students respond to what changes for them, not to architecture diagrams.
2. **Language is the product.** If the audience cannot hear their own language in the demo, the system is not finished.
3. **Evidence over enthusiasm.** Youth forums reward honest numbers and honest limits; responsible AI demands both.

New talks and workshops will be announced on the [speaking page](/speaking).$md$,
 'speaking',
 array['Speaking','Climate Resilience','Digital Governance','Youth Leadership'],
 'published',
 '2026-10-15 06:00+00',
 4);