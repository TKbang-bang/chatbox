export const up = async (client) => {
  await client.query(`
    CREATE TABLE chats_participants (
      chat_id UUID NOT NULL,
      user_id UUID NOT NULL,
      joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

      CONSTRAINT chats_participants_pk
        PRIMARY KEY (chat_id, user_id),

      CONSTRAINT participants_chat_fk
        FOREIGN KEY (chat_id)
        REFERENCES chats(id)
        ON DELETE CASCADE,

      CONSTRAINT participants_user_fk
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
    );

    CREATE INDEX chats_participants_user_idx
    ON chats_participants(user_id);
  `);
};
