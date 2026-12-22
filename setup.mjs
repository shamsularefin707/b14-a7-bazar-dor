import { existsSync, writeFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { getMigrations } from "better-auth/db/migration";
import { options } from "./lib/options.mjs";
if (!existsSync(".env.local") && !process.env.BETTER_AUTH_SECRET) {
  writeFileSync(
    ".env.local",
    "BETTER_AUTH_URL=http://localhost:3000\nBETTER_AUTH_SECRET=" +
      randomBytes(32).toString("hex") +
      "\n",
    { mode: 0o600, flag: "wx" },
  );
}
if (existsSync(".env.local")) process.loadEnvFile(".env.local");
const config = options();
try {
  const { runMigrations } = await getMigrations(config);
  await runMigrations();
  console.log(
    process.env.DATABASE_URL ? "PostgreSQL ready" : "Local SQLite ready",
  );
} finally {
  if (config.database.end) await config.database.end();
  else config.database.close();
}
