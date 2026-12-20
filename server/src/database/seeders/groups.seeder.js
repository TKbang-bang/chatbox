const groups = [
  {
    name: "The Dev Corner",
    description:
      "A place for developers to share ideas, discuss technologies and help each other grow.",
  },
  {
    name: "Weekend Plans",
    description:
      "Making plans, sharing ideas and organizing things to do together.",
  },
  {
    name: "Gaming Squad",
    description:
      "Gaming discussions, multiplayer sessions and sharing our favorite games.",
  },
  {
    name: "Music Lovers",
    description:
      "Discovering new music, sharing playlists and talking about our favorite artists.",
  },
  {
    name: "Photography Club",
    description:
      "Sharing photography, discussing techniques and exchanging creative inspiration.",
  },
  {
    name: "Study Group",
    description:
      "A collaborative space for studying, sharing resources and helping each other learn.",
  },
  {
    name: "Tech Talk",
    description:
      "Discussing technology, new releases, programming and interesting projects.",
  },
  {
    name: "Daily Conversations",
    description:
      "A casual group to talk about everyday life and share interesting moments.",
  },
];

export const seed = async (client) => {
  // Getting 8 users
  const { rows: users } = await client.query(
    `SELECT id FROM users ORDER BY RANDOM() LIMIT 8`,
  );

  // Getting 8 group chats
  const { rows: groupChats } = await client.query(
    `SELECT id FROM chats
     WHERE chat_type = 'group'
     ORDER BY RANDOM()
     LIMIT 8`,
  );

  if (users.length < groups.length || groupChats.length < groups.length) {
    throw new Error("Not enough users or group chats to seed groups.");
  }

  for (let i = 0; i < groups.length; i++) {
    const group = groups[i];

    await client.query(
      `INSERT INTO groups (
        chat_id,
        admin_user_id,
        name,
        description
      )
      VALUES ($1, $2, $3, $4)
      ON CONFLICT DO NOTHING`,
      [groupChats[i].id, users[i].id, group.name, group.description],
    );
  }
};
