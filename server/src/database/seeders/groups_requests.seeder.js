const groupsRequests = [
  // The Dev Corner
  {
    sender_user_id: "968223c3-5c1a-4fe2-abb4-2d2b194b6922", // sophia_taylor
    to_group_id: "747f0916-0fab-4628-a043-3b5b6cbc802b",
  },
  {
    sender_user_id: "5924deb2-d60f-481b-a547-56fe8a453659", // aria_turner
    to_group_id: "747f0916-0fab-4628-a043-3b5b6cbc802b",
  },

  // Weekend Plans
  {
    sender_user_id: "e739af14-9ecd-4ec9-8f97-6c46f9d7577a", // michael_wilson
    to_group_id: "df86eb9f-bca7-42bd-b82f-4fbc95f1c6c4",
  },
  {
    sender_user_id: "b2a9d4fd-28ab-4a0e-9ca5-74d18e030d55", // noah_lewis
    to_group_id: "df86eb9f-bca7-42bd-b82f-4fbc95f1c6c4",
  },

  // Gaming Squad
  {
    sender_user_id: "c65d9608-8b22-4a9c-b419-83e36ecef228", // alex_morgan
    to_group_id: "009bdbde-d5af-4bc9-9f56-07b9df0dff8c",
  },
  {
    sender_user_id: "5b33202a-8483-4f58-b246-400c7f8af8e0", // daniel_anderson
    to_group_id: "009bdbde-d5af-4bc9-9f56-07b9df0dff8c",
  },

  // Music Lovers
  {
    sender_user_id: "bfa78dc8-e88d-453e-9f88-8b966e1ca1bc", // lucas_miller
    to_group_id: "fa5e0914-f3e4-4066-a9ad-c9b78e17c022",
  },
  {
    sender_user_id: "3e0cf9d7-9862-44e8-b577-dcb4f02573e9", // sebastian_baker
    to_group_id: "fa5e0914-f3e4-4066-a9ad-c9b78e17c022",
  },

  // Photography Club
  {
    sender_user_id: "cfd0a636-8bcc-41af-92fc-8b28f87f0d3e", // emma_brown
    to_group_id: "c8c285f7-12eb-42d8-a16a-c326eaa00232",
  },
  {
    sender_user_id: "23a3ac18-cbfb-4a63-bd75-de93ceb58db6", // oliver_davis
    to_group_id: "c8c285f7-12eb-42d8-a16a-c326eaa00232",
  },

  // Study Group
  {
    sender_user_id: "968223c3-5c1a-4fe2-abb4-2d2b194b6922", // sophia_taylor
    to_group_id: "35f1e313-64d8-416b-a860-c6943f2e525e",
  },
  {
    sender_user_id: "e739af14-9ecd-4ec9-8f97-6c46f9d7577a", // michael_wilson
    to_group_id: "35f1e313-64d8-416b-a860-c6943f2e525e",
  },

  // Tech Talk
  {
    sender_user_id: "67c626ac-6048-4ca5-ac47-21cb7de30271", // william_walker
    to_group_id: "2c18c696-9609-4508-bc05-5edd7e3436bf",
  },
  {
    sender_user_id: "c4527252-ff27-4bb7-8447-42ebc5ce3e3c", // ava_hall
    to_group_id: "2c18c696-9609-4508-bc05-5edd7e3436bf",
  },

  // Daily Conversations
  {
    sender_user_id: "5b33202a-8483-4f58-b246-400c7f8af8e0", // daniel_anderson
    to_group_id: "a503bacf-f28f-4aa3-8844-0bdd3d8cfb07",
  },
  {
    sender_user_id: "bfa78dc8-e88d-453e-9f88-8b966e1ca1bc", // lucas_miller
    to_group_id: "a503bacf-f28f-4aa3-8844-0bdd3d8cfb07",
  },
];

export const seed = async (client) => {
  for (const request of groupsRequests) {
    await client.query(
      `INSERT INTO groups_requests (
        sender_user_id,
        to_group_id
      )
      VALUES ($1, $2)
      ON CONFLICT DO NOTHING`,
      [request.sender_user_id, request.to_group_id],
    );
  }
};
