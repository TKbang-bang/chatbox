export const up = async (client) => {
  await client.query(`
    CREATE TABLE messages (
      id BIGSERIAL PRIMARY KEY,
      chat_id UUID NOT NULL,
      message_type VARCHAR(20) NOT NULL DEFAULT 'user',
      sender_id UUID,
      content TEXT,
      media_type VARCHAR(10),
      media_url TEXT,
      media_public_id TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      deleted_at TIMESTAMPTZ,

      CONSTRAINT message_chat_fk
        FOREIGN KEY (chat_id)
        REFERENCES chats(id)
        ON DELETE CASCADE,
      CONSTRAINT message_sender_fk
        FOREIGN KEY (sender_id)
        REFERENCES users(id)
        ON DELETE CASCADE,
      CONSTRAINT messages_type_check
        CHECK (message_type IN ('user', 'system')),
      CONSTRAINT messages_media_type_check
        CHECK (
          media_type IS NULL
          OR media_type IN ('image', 'video')
        ),
      CONSTRAINT messages_deleted_at_check
        CHECK (
          deleted_at IS NULL
          OR deleted_at >= created_at
        )
    );

    CREATE INDEX messages_chat_created_idx
    ON messages(chat_id, created_at DESC, id DESC);
  `);
};
