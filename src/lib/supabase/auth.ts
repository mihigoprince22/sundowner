import "server-only";
import { redirect } from "next/navigation";
import { getSessionUser } from "./server";

/**
 * Guard for admin server actions and pages. Redirects to the login page when
 * no staff user is signed in. Returns the user otherwise.
 */
export async function requireAdmin() {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  return user;
}
