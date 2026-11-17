import "dotenv/config";
import fs from "fs/promises";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

import pool from "./pool.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.join(__dirname, "./migrations");

const migrate = async () => {
  const client = await pool.connect();

  try {
    await client.query(`SELECT pg_advisory_lock(123456789)`);

    await client.query(`
        CREATE TABLE IF NOT EXISTS schema_migrations (
            id BIGSERIAL PRIMARY KEY,
            filename VARCHAR(255) NOT NULL,
            executed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

            CONSTRAINT unique_schema_migration
                UNIQUE(filename)
        )
    `);

    const files = (await fs.readdir(migrationsDir))
      .filter((file) => /^\d+-.+\.js$/.test(file))
      .sort();

    const { rows: executedList } = await client.query(
      `SELECT filename FROM schema_migrations`,
    );

    const executed = new Set(executedList.map((el) => el.filename));

    for (const file of files) {
      if (executed.has(file)) {
        console.log(`SKIPPED: ${file}`);
        continue;
      }

      const migrationPath = path.join(migrationsDir, file);
      const migration = await import(pathToFileURL(migrationPath).href);

      if (typeof migration.up !== "function") {
        throw new Error(`Migration ${file} has no up() function`);
      }

      console.log(`RUNNING: ${file}`);

      await client.query("BEGIN");

      try {
        await migration.up(client);

        await client.query(
          `INSERT INTO schema_migrations (filename)
           VALUES ($1)`,
          [file],
        );

        await client.query("COMMIT");

        console.log(`COMPLETED: ${file}`);
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }

    console.log("Migrations completed.");
  } finally {
    try {
      await client.query("SELECT pg_advisory_unlock(123456789)");
    } finally {
      client.release();
    }
  }
};

migrate()
  .catch((error) => {
    console.error("Migration failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
