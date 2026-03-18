-- Media Table
CREATE TABLE IF NOT EXISTS media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tmdb_id INTEGER UNIQUE NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('movie', 'tv', 'person')),
  title TEXT NOT NULL,
  overview TEXT,
  release_date TEXT,
  rating DECIMAL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Images Table
CREATE TABLE IF NOT EXISTS images (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  media_id UUID REFERENCES media(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('backdrop', 'poster', 'logo')),
  url TEXT NOT NULL,
  width INTEGER,
  height INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Enable RLS
ALTER TABLE media ENABLE ROW LEVEL SECURITY;
ALTER TABLE images ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "Public Read Access" ON media FOR SELECT USING (true);
CREATE POLICY "Public Read Access" ON images FOR SELECT USING (true);

-- Admin Write Access (Simplified for demo, usually tied to auth.uid)
CREATE POLICY "Admin All Access" ON media FOR ALL USING (true);
CREATE POLICY "Admin All Access" ON images FOR ALL USING (true);
