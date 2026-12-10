-- Sprint 1: accounts and roles
CREATE TABLE IF NOT EXISTS users (
  id            SERIAL PRIMARY KEY,
  name          VARCHAR(60)  NOT NULL,
  email         VARCHAR(100) NOT NULL UNIQUE,
  password_hash TEXT         NOT NULL,
  room_no       VARCHAR(10),
  phone         VARCHAR(15),
  role          VARCHAR(12)  NOT NULL DEFAULT 'hosteller'
                CHECK (role IN ('hosteller', 'warden', 'reception')),
  points        INT          NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
