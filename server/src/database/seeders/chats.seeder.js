const chats = [
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },
  { chat_type: "users" },

  { chat_type: "group" },
  { chat_type: "group" },
  { chat_type: "group" },
  { chat_type: "group" },
  { chat_type: "group" },
  { chat_type: "group" },
  { chat_type: "group" },
  { chat_type: "group" },
];

export const seed = async (client) => {
  for (const chat of chats) {
    const { rows } = await client.query(
      `INSERT INTO chats (
        chat_type
      )
      VALUES ($1)
      RETURNING id, chat_type`,
      [chat.chat_type],
    );
  }
};
