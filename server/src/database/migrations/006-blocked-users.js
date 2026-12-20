export const up = async (client) => {
  await client.query(`
    CREATE TABLE blocked_users (
      id BIGSERIAL PRIMARY KEY,
      blocker_user_id UUID NOT NULL,
      blocked_user_id UUID NOT NULL,
      blocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

      CONSTRAINT user_cant_block_himself
        CHECK (blocker_user_id <> blocked_user_id),
      CONSTRAINT unique_blocker_blocked
        UNIQUE(blocker_user_id, blocked_user_id),
      CONSTRAINT blocker_user_fk
        FOREIGN KEY (blocker_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,
      CONSTRAINT blocked_user_fk
        FOREIGN KEY (blocked_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
    );
  `);
};
