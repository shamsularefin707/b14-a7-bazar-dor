import { betterAuth } from "better-auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { options } from "./options.mjs";
let instance;
export function auth() {
  return (instance ??= betterAuth(options()));
}
export async function requireUser() {
  const session = await auth().api.getSession({ headers: await headers() });
  if (!session) redirect("/signin?notice=required");
  return session.user;
}
