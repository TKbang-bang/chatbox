export const up = async (client) => {
  await client.query(`
    CREATE TABLE groups (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      chat_id UUID NOT NULL,
      admin_user_id UUID NOT NULL,
      name VARCHAR(50) NOT NULL,
      description TEXT,
      avatar TEXT,
      avatar_public_id TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

      CONSTRAINT unique_group_chat_id
        UNIQUE(chat_id),
      CONSTRAINT groups_chat_fk
        FOREIGN KEY (chat_id)
        REFERENCES chats(id)
        ON DELETE CASCADE,
      CONSTRAINT admin_user_fk
        FOREIGN KEY (admin_user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
    );
  `);
};
