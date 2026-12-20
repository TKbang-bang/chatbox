export const up = async (client) => {
  await client.query(`
    CREATE TABLE users_requests (
      id BIGSERIAL PRIMARY KEY,
      sender_user_id UUID NOT NULL,
      to_user_id UUID NOT NULL,
      sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

      CONSTRAINT no_auto_request
        CHECK (sender_user_id <> to_user_id),
      CONSTRAINT sender_user_fk
        FOREIGN KEY (sender_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,
      CONSTRAINT to_user_fk
        FOREIGN KEY (to_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,
      CONSTRAINT unique_user_request
        UNIQUE (sender_user_id, to_user_id)
    );

    CREATE UNIQUE INDEX unique_reciprocal_user_request
    ON users_requests (
      LEAST(sender_user_id, to_user_id),
      GREATEST(sender_user_id, to_user_id)
    );
  `);
};
