export const up = async (client) => {
  await client.query(`
    CREATE TABLE groups (
      id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
      chat_id UUID NOT NULL,
      chat_type VARCHAR(10) NOT NULL DEFAULT 'group',
      admin_user_id UUID NOT NULL,
      name VARCHAR(50) NOT NULL,
      description TEXT,
      avatar TEXT,
      avatar_public_id TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

      CONSTRAINT unique_group_chat_id
        UNIQUE(chat_id),
      CONSTRAINT groups_chat_type_check
        CHECK (chat_type = 'group'),
      CONSTRAINT groups_chat_fk
        FOREIGN KEY (chat_id, chat_type)
        REFERENCES chats(id, chat_type)
        ON DELETE CASCADE,
      CONSTRAINT groups_admin_participant_fk
        FOREIGN KEY (chat_id, admin_user_id)
        REFERENCES chats_participants(chat_id, user_id)
        DEFERRABLE INITIALLY DEFERRED
    );
  `);
};
