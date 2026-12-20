const groupMessages = [
  [
    "Welcome everyone! Let's use this group to share ideas and help each other with development.",
    "Sounds good! What technologies is everyone working with?",
    "Mostly JavaScript, Node.js and PostgreSQL for me.",
  ],
  [
    "Hey everyone! Any ideas for this weekend?",
    "We could go somewhere outdoors if the weather is nice.",
    "I like that idea. Let's decide on a place tomorrow.",
  ],
  [
    "Who's up for a gaming session tonight?",
    "I'm in! We should try the new game mode.",
    "Let me know what time you guys are thinking.",
  ],
  [
    "Welcome to Music Lovers! Share whatever you've been listening to lately.",
    "I've been listening to a lot of indie music recently.",
    "We should make a shared playlist!",
  ],
  [
    "Welcome! Feel free to share your photography tips and ideas here.",
    "I've been experimenting with natural lighting lately.",
    "Golden hour is still my favorite time to take pictures.",
  ],
  [
    "Let's share what we're studying this week.",
    "I'm focusing on databases and backend development.",
    "I'm reviewing algorithms. Maybe we can help each other.",
  ],
  [
    "What new technologies have caught your attention lately?",
    "I've been exploring TypeScript and its type system.",
    "I've been looking into performance improvements in Node.js.",
  ],
  [
    "Hey everyone! How's your day going?",
    "Pretty good so far. Just taking a break.",
    "Same here! It's been a busy day.",
  ],
];

const privateMessages = [
  ["Hey! How have you been?", "Pretty good! Just been busy with work lately."],
  [
    "Did you check out that new movie?",
    "Not yet! I was thinking about watching it this weekend.",
  ],
  [
    "Hey, did you get the playlist?",
    "Yes, thanks! There are some really good songs in there.",
  ],
  [
    "Are you still working on that photography project?",
    "Yes! Almost finished with the first collection.",
  ],
];

export const seed = async (client) => {
  // Getting groups
  const { rows: groups } = await client.query(
    `SELECT * FROM groups ORDER BY name`,
  );

  for (let i = 0; i < groups.length; i++) {
    const group = groups[i];

    // Getting users in group
    const { rows: usersInGroup } = await client.query(
      `SELECT u.id
     FROM users u
     JOIN chats_participants cp ON u.id = cp.user_id
     WHERE cp.chat_id = $1`,
      [group.chat_id],
    );

    const contents = groupMessages[i];

    for (let j = 0; j < contents.length; j++) {
      const randomUser =
        usersInGroup[Math.floor(Math.random() * usersInGroup.length)];

      await client.query(
        `
        INSERT INTO messages (
          chat_id,
          sender_id,
          content
        )
        VALUES ($1, $2, $3)
      `,
        [group.chat_id, randomUser.id, contents[j]],
      );
    }
  }

  // Getting private chats
  const { rows: privateChats } = await client.query(
    `SELECT id
   FROM chats
   WHERE chat_type = 'users'
   ORDER BY id`,
  );

  for (let i = 0; i < privateChats.length; i++) {
    const chat = privateChats[i];

    // Getting chat participants
    const { rows: participants } = await client.query(
      `
      SELECT user_id
      FROM chats_participants
      WHERE chat_id = $1
      `,
      [chat.id],
    );

    if (participants.length !== 2) {
      throw new Error(
        `Private chat ${chat.id} must have exactly 2 participants.`,
      );
    }

    const contents = privateMessages[i % privateMessages.length];

    for (let j = 0; j < contents.length; j++) {
      await client.query(
        `
        INSERT INTO messages (
          chat_id,
          sender_id,
          content
        )
        VALUES ($1, $2, $3)
        `,
        [chat.id, participants[j].user_id, contents[j]],
      );
    }
  }
};
