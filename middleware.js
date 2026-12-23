import { withAuth } from "next-auth/middleware";

const secret = (process.env.NEXTAUTH_SECRET || "ahmar_portfolio_secret_key_2026_super_secure")
  .trim()
  .replace(/^['"]|['"]$/g, "");

export default withAuth({
  secret,
  pages: { signIn: "/login" },
});

export const config = {
  matcher: ["/admin/:path*"],
};
