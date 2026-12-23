import CredentialsProvider from "next-auth/providers/credentials";

const DEFAULT_EMAIL = "ahmarmalik195@gmail.com";
const DEFAULT_PASSWORD = "Ahmar@7890";
const DEFAULT_SECRET = "ahmar_portfolio_secret_key_2026_super_secure";

function clean(val, fallback = "") {
  const raw = val && String(val).trim() ? String(val) : fallback;
  return raw.trim().replace(/^['"]|['"]$/g, "").trim();
}

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Admin",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const adminEmail = clean(process.env.ADMIN_EMAIL, DEFAULT_EMAIL).toLowerCase();
        const adminPassword = clean(process.env.ADMIN_PASSWORD, DEFAULT_PASSWORD);
        const inputEmail = clean(credentials?.email).toLowerCase();
        const inputPassword = String(credentials?.password || "");

        if (!inputEmail || !inputPassword) return null;
        if (inputEmail !== adminEmail) return null;
        if (inputPassword !== adminPassword) return null;

        return { id: "admin", email: adminEmail, name: "Ahmar" };
      },
    }),
  ],
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  secret: clean(process.env.NEXTAUTH_SECRET, DEFAULT_SECRET),
};
