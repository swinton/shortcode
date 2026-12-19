CREATE TABLE observations (
  component text PRIMARY KEY,
  revision text NOT NULL,
  observed_at timestamptz NOT NULL
);
