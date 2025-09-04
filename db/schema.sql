CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  category    VARCHAR(120),
  price       NUMERIC(10,2) DEFAULT 0,
  image_url   TEXT,
  model_url   TEXT,
  description TEXT,
  created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
