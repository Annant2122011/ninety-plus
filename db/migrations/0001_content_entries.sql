CREATE TABLE IF NOT EXISTS public.content_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  collection text NOT NULL CHECK (
    collection IN ('site', 'news', 'players', 'events', 'codes', 'lineups')
  ),
  slug text NOT NULL,
  title text NOT NULL,
  data jsonb NOT NULL DEFAULT '{}'::jsonb,
  body text,
  published boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT content_entries_collection_slug_key UNIQUE (collection, slug)
);

CREATE INDEX IF NOT EXISTS content_entries_published_collection_idx
  ON public.content_entries (collection, published, sort_order, updated_at DESC);

CREATE INDEX IF NOT EXISTS content_entries_data_gin_idx
  ON public.content_entries USING gin (data jsonb_path_ops);
