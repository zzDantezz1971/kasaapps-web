CREATE TABLE IF NOT EXISTS dispositius (
  app TEXT NOT NULL,          -- fotos…
  dispositiu TEXT NOT NULL,   -- empremta anònima del dispositiu (SHA-256)
  primer INTEGER NOT NULL,    -- quan va començar la prova (mil·lisegons UTC); no canvia mai
  ultim INTEGER NOT NULL,     -- última connexió
  PRIMARY KEY (app, dispositiu)
);
CREATE TABLE IF NOT EXISTS llicencies (
  codi TEXT PRIMARY KEY,      -- KASA-XXXX-XXXX-XXXX
  app TEXT NOT NULL,          -- fotos… o * per a totes
  correu TEXT,
  nota TEXT,                  -- d'on ve: venda, regal…
  creada INTEGER NOT NULL,
  max INTEGER NOT NULL,       -- dispositius permesos
  anullada INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS activacions (
  codi TEXT NOT NULL,
  dispositiu TEXT NOT NULL,
  data INTEGER NOT NULL,
  PRIMARY KEY (codi, dispositiu)
);
CREATE INDEX IF NOT EXISTS activacions_dispositiu ON activacions(dispositiu);
CREATE TABLE IF NOT EXISTS intents (
  clau TEXT NOT NULL,         -- empremta de la IP, s'esborra al cap d'un dia
  hora INTEGER NOT NULL,
  n INTEGER NOT NULL,
  PRIMARY KEY (clau, hora)
);
CREATE TABLE IF NOT EXISTS compres (
  sessio TEXT PRIMARY KEY,    -- identificador del pagament a Stripe
  codi TEXT NOT NULL,         -- codi que valdrà quan s'hagi pagat
  app TEXT NOT NULL,
  dispositiu TEXT NOT NULL,   -- buit si es compra des d'un altre aparell
  creada INTEGER NOT NULL,
  estat TEXT NOT NULL,        -- pendent | pagada | caducada | retornada
  revisada INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS compres_dispositiu ON compres(dispositiu);
CREATE INDEX IF NOT EXISTS compres_codi ON compres(codi);
