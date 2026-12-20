import "dotenv/config";

import pool from "./pool.js";
import { seed as seedUsers } from "./seeders/users.seeder.js";
import { seed as seedChats } from "./seeders/chats.seeder.js";
import { seed as seedGroups } from "./seeders/groups.seeder.js";
import { seed as seedChatsPaticipants } from "./seeders/chats_participants.seeder.js";
import { seed as seedMessages } from "./seeders/messages.seeder.js";
import { seed as seedBlockedUsers } from "./seeders/blocked_users.seeder.js";
// import { seed as seedUsersRequests } from "./seeders/users_requests.seeder.js";
// import { seed as seedGroupsRequests } from "./seeders/groups_requests.seeder.js";

const seed = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await seedUsers(client);
    await seedChats(client);
    await seedGroups(client);
    await seedChatsPaticipants(client);
    await seedMessages(client);
    await seedBlockedUsers(client);

    // await seedUsersRequests(client);
    // await seedGroupsRequests(client);

    await client.query("COMMIT");

    console.log("Seed completed.");
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

seed()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });

// seeds
