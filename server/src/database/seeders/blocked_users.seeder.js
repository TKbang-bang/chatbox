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
