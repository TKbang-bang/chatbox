export const up = async (client) => {
  await client.query(`
    CREATE TABLE chats (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      chat_type VARCHAR(10) NOT NULL DEFAULT 'users',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

      CONSTRAINT chats_type_check
        CHECK (chat_type IN ('users', 'group')),
      CONSTRAINT unique_chat_id_type
        UNIQUE (id, chat_type)
    );
  `);
};
