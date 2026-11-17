export const up = async (client) => {
  await client.query(`
    CREATE TABLE groups_requests (
      id BIGSERIAL PRIMARY KEY,
      sender_user_id UUID NOT NULL,
      to_group_id UUID NOT NULL,
      sent_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

      CONSTRAINT sender_user_fk
        FOREIGN KEY (sender_user_id)
        REFERENCES users(id),
      CONSTRAINT to_group_fk
        FOREIGN KEY (to_group_id)
        REFERENCES groups(id),
      CONSTRAINT unique_group_request
        UNIQUE(sender_user_id, to_group_id)
    );
  `);
};
