import { DatabaseSync } from "node:sqlite";
import pg from "pg";
export function options() {
  const e = process.env;
  if (!e.BETTER_AUTH_SECRET || !e.BETTER_AUTH_URL)
    throw Error("Set Better Auth environment variables or run npm run setup");
  if (e.VERCEL && !e.DATABASE_URL)
    throw Error("PostgreSQL is required on Vercel");
  const socialProviders = {};
  for (const name of ["google", "github"]) {
    const prefix = name.toUpperCase();
    const clientId = e[prefix + "_CLIENT_ID"],
      clientSecret = e[prefix + "_CLIENT_SECRET"];
    if (clientId && clientSecret)
      socialProviders[name] = { clientId, clientSecret };
  }
  return {
    baseURL: e.BETTER_AUTH_URL,
    secret: e.BETTER_AUTH_SECRET,
    database: e.DATABASE_URL
      ? new pg.Pool({ connectionString: e.DATABASE_URL, max: 3 })
      : new DatabaseSync("local.sqlite"),
    emailAndPassword: {
      enabled: true,
      autoSignIn: false,
      minPasswordLength: 8,
    },
    socialProviders,
  };
}
