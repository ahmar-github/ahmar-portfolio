import { cookies } from "next/headers";

export const ADMIN_EMAIL = "admin@ahmar.dev";
export const ADMIN_PASSWORD = "Ahmar@2026!";
export const ADMIN_COOKIE_NAME = "admin_auth";
export const ADMIN_COOKIE_VALUE = "ahmar_admin_session_ok_v5";

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === ADMIN_COOKIE_VALUE;
}
