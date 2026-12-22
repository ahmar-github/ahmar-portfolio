import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

function cleanHash(s) {
  if (!s) return "";
  return s
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .replace(/[\\/]+(\$)/g, "$1")
    .replace(/^[\\/]+/, "");
}

function getAdminHash() {
  const b64 = process.env.ADMIN_PASSWORD_HASH_B64;
  if (b64) {
    try {
      return cleanHash(Buffer.from(b64, "base64").toString("utf8"));
    } catch {}
  }
  return cleanHash(process.env.ADMIN_PASSWORD_HASH);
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
        const adminEmail = (process.env.ADMIN_EMAIL || "").trim();
        const adminHash = getAdminHash();

        if (!credentials?.email || !credentials?.password) return null;
        if (!adminEmail || credentials.email.trim() !== adminEmail) return null;
        if (!adminHash) return null;

        const ok = await bcrypt.compare(credentials.password, adminHash);
        if (!ok) return null;

        return { id: "admin", email: adminEmail, name: "Ahmar" };
      },
    }),
  ],
  pages: { signIn: "/login" },
  session: { strategy: "jwt" },
  secret: process.env.NEXTAUTH_SECRET,
};
