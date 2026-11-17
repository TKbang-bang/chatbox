import "dotenv/config";
import pool from "./pool.js";
import { seed as seedUsers } from "./seeders/users.seeder.js";

const seed = async () => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    await seedUsers(client);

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
