export const seed = async (client) => {
  // insertting participants into group chats
  // getting group chats
  const { rows: goups } = await client.query(`SELECT * FROM groups`); // 8
  // adding admin to each group chat
  for (const group of goups) {
    await client.query(
      `INSERT INTO chats_participants (
        chat_id,
        user_id
      )
      VALUES ($1, $2)
      ON CONFLICT DO NOTHING`,
      [group.chat_id, group.admin_user_id],
    );

    // adding random participants to each group chat
    const { rows: participants } = await client.query(
      `SELECT * FROM users WHERE id != $1 ORDER BY RANDOM() LIMIT 8`,
      [group.admin_user_id],
    );

    for (const participant of participants) {
      await client.query(
        `INSERT INTO chats_participants (
          chat_id,
          user_id
        )
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING`,
        [group.chat_id, participant.id],
      );
    }
  }

  // getting private chats
  const { rows: privateChats } = await client.query(`
    SELECT c.id
    FROM chats c
    WHERE c.chat_type = 'users'
    AND NOT EXISTS (
      SELECT 1
      FROM chats_participants cp
      WHERE cp.chat_id = c.id
    )
  `);
  // getting users
  const { rows: users } = await client.query(
    `SELECT id FROM users ORDER BY RANDOM() LIMIT $1`,
    [privateChats.length * 2],
  );
  // inserting participants into private chats
  for (let i = 0; i < privateChats.length; i++) {
    const chatId = privateChats[i].id;
    const user1 = users[i * 2];
    const user2 = users[i * 2 + 1];

    await client.query(
      `
      INSERT INTO chats_participants (chat_id, user_id)
      VALUES ($1, $2), ($1, $3)
      ON CONFLICT DO NOTHING
      `,
      [chatId, user1.id, user2.id],
    );
  }
};
