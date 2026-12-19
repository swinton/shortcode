CREATE TABLE namespaces (
  id serial PRIMARY KEY,
  name text UNIQUE NOT NULL,
  alphabet text NOT NULL CHECK (length(alphabet) BETWEEN 2 AND 128),
  size integer NOT NULL CHECK (size BETWEEN 1 AND 64),
  low integer NOT NULL CHECK (low > 0),
  high integer NOT NULL CHECK (high BETWEEN low AND 10000),
  requested boolean NOT NULL DEFAULT true
);
CREATE TABLE codes (
  namespace_id integer REFERENCES namespaces NOT NULL,
  code text NOT NULL,
  issued_at timestamptz,
  PRIMARY KEY (namespace_id, code)
);
CREATE INDEX available ON codes(namespace_id) WHERE issued_at IS NULL;
INSERT INTO namespaces(name,alphabet,size,low,high) VALUES
 ('demo','ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',11,100,500),
 ('ticket','ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789',8,100,500);
