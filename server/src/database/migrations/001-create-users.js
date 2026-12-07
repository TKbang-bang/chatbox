export const up = async (client) => {
  await client.query(`
    CREATE EXTENSION IF NOT EXISTS pgcrypto;

    CREATE TABLE IF NOT EXISTS users (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      firstname VARCHAR(50) NOT NULL,
      lastname VARCHAR(50) NOT NULL,
      username VARCHAR(50) NOT NULL,
      email VARCHAR(254) NOT NULL,
      password TEXT NOT NULL,
      avatar TEXT,
      avatar_public_id TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      deleted_at TIMESTAMPTZ,

      CONSTRAINT unique_username UNIQUE(username),
      CONSTRAINT unique_email UNIQUE(email),

      CONSTRAINT users_deleted_at_check
        CHECK (
          deleted_at IS NULL
          OR deleted_at >= created_at
        )
    );
  `);
};
