CREATE TABLE IF NOT EXISTS hits (
  ts INTEGER NOT NULL,      -- mil·lisegons UTC
  day TEXT NOT NULL,        -- AAAA-MM-DD (hora de Madrid)
  hour INTEGER NOT NULL,    -- 0-23 (hora de Madrid)
  path TEXT NOT NULL,       -- /, /fit/, /kasafit, play…
  src TEXT NOT NULL,        -- Instagram, Google, Directe…
  country TEXT,             -- ES, FR…
  region TEXT,              -- Catalonia, Galicia…
  city TEXT,
  device TEXT,              -- mobil | ordinador
  vid TEXT NOT NULL         -- empremta anònima del dia (no es guarda la IP)
);
CREATE INDEX IF NOT EXISTS hits_day ON hits(day);
CREATE INDEX IF NOT EXISTS hits_ts ON hits(ts);
