const groups = [
  {
    chat_id: "c329814a-b1f9-41fe-b381-2ca839b1fe28",
    admin_user_id: "c65d9608-8b22-4a9c-b419-83e36ecef228",
    name: "The Dev Corner",
    description:
      "A place for developers to share ideas, discuss technologies and help each other grow.",
  },
  {
    chat_id: "338f9dff-69c9-46f6-8bd3-9562c47e0ea7",
    admin_user_id: "968223c3-5c1a-4fe2-abb4-2d2b194b6922",
    name: "Weekend Plans",
    description:
      "Making plans, sharing ideas and organizing things to do together.",
  },
  {
    chat_id: "deab6169-658a-4a50-9688-b15f4241daf7",
    admin_user_id: "e739af14-9ecd-4ec9-8f97-6c46f9d7577a",
    name: "Gaming Squad",
    description:
      "Gaming discussions, multiplayer sessions and sharing our favorite games.",
  },
  {
    chat_id: "c46dbc0b-da30-46b9-a467-a1665a4a7faf",
    admin_user_id: "cfd0a636-8bcc-41af-92fc-8b28f87f0d3e",
    name: "Music Lovers",
    description:
      "Discovering new music, sharing playlists and talking about our favorite artists.",
  },
  {
    chat_id: "b0944433-e672-42f0-9f7e-49155d597550",
    admin_user_id: "bfa78dc8-e88d-453e-9f88-8b966e1ca1bc",
    name: "Photography Club",
    description:
      "Sharing photography, discussing techniques and exchanging creative inspiration.",
  },
  {
    chat_id: "b9287390-df0f-4118-bee0-6eb6fb75fa7a",
    admin_user_id: "50eeba35-4668-4b3d-bc78-03ac563fc3e4",
    name: "Study Group",
    description:
      "A collaborative space for studying, sharing resources and helping each other learn.",
  },
  {
    chat_id: "f465b6be-3319-428f-a86a-85adc2e6619e",
    admin_user_id: "b2a9d4fd-28ab-4a0e-9ca5-74d18e030d55",
    name: "Tech Talk",
    description:
      "Discussing technology, new releases, programming and interesting projects.",
  },
  {
    chat_id: "b02523ac-18bb-44e4-9e6d-0276942381d5",
    admin_user_id: "72732979-7ad2-4650-8e16-1395f5c92c35",
    name: "Daily Conversations",
    description:
      "A casual group to talk about everyday life and share interesting moments.",
  },
];

export const seed = async (client) => {
  for (const group of groups) {
    await client.query(
      `INSERT INTO groups (
        chat_id,
        admin_user_id,
        name,
        description
      )
      VALUES ($1, $2, $3, $4)
      ON CONFLICT DO NOTHING`,
      [group.chat_id, group.admin_user_id, group.name, group.description],
    );
  }
};
