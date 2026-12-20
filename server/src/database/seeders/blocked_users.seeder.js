// const blockedUsers = [
//   {
//     blocker_user_id: "c65d9608-8b22-4a9c-b419-83e36ecef228", // alex_morgan
//     blocked_user_id: "5b33202a-8483-4f58-b246-400c7f8af8e0", // daniel_anderson
//     blocked_at: "2026-12-02T18:35:00-06:00",
//   },
//   {
//     blocker_user_id: "cfd0a636-8bcc-41af-92fc-8b28f87f0d3e", // emma_brown
//     blocked_user_id: "23a3ac18-cbfb-4a63-bd75-de93ceb58db6", // oliver_davis
//     blocked_at: "2026-12-02T18:48:00-06:00",
//   },
//   {
//     blocker_user_id: "2372d32e-22b2-4234-98ca-da4a135fa99c", // james_martinez
//     blocked_user_id: "d684b4bd-fa8e-4327-9fa2-0fa8fec3a5a6", // charlotte_robinson
//     blocked_at: "2026-12-02T19:05:00-06:00",
//   },
//   {
//     blocker_user_id: "80d9fea4-7f57-43a3-8c28-242e5d7498aa", // ethan_clark
//     blocked_user_id: "d4ea3ccc-137e-46ee-b346-ad19eca698d6", // amelia_rodriguez
//     blocked_at: "2026-12-02T19:18:00-06:00",
//   },
//   {
//     blocker_user_id: "67c626ac-6048-4ca5-ac47-21cb7de30271", // william_walker
//     blocked_user_id: "c4527252-ff27-4bb7-8447-42ebc5ce3e3c", // ava_hall
//     blocked_at: "2026-12-02T19:32:00-06:00",
//   },
//   {
//     blocker_user_id: "220103a8-5fec-4d85-a97b-95307762f7dd", // alexander_scott
//     blocked_user_id: "a4c888ee-0ec3-41b7-ad16-8cbc870f6cf6", // grace_green
//     blocked_at: "2026-12-02T19:45:00-06:00",
//   },
// ];

export const seed = async (client) => {
  // Getting 18 random users
  const { rows: users } = await client.query(`
    SELECT id
    FROM users
    ORDER BY RANDOM()
    LIMIT 18
  `);

  for (let i = 0; i < users.length; i += 2) {
    await client.query(
      `INSERT INTO blocked_users (
        blocker_user_id,
        blocked_user_id
      )
      VALUES ($1, $2)`,
      [users[i].id, users[i + 1].id],
    );
  }
};
