const fs = require("fs");
const bcrypt = require("bcryptjs");

let env = fs.readFileSync(".env", "utf8");
const m = env.match(/^ADMIN_PASSWORD_HASH=(.*)$/m);
if (!m) { console.error("No ADMIN_PASSWORD_HASH in .env"); process.exit(1); }

const rawHash = m[1]
  .trim()
  .replace(/^['"]|['"]$/g, "")
  .replace(/[\\/]+(\$)/g, "$1")
  .replace(/^[\\/]+/, "");

const b64 = Buffer.from(rawHash, "utf8").toString("base64");

console.log("\n==================================================");
console.log("COPY THIS INTO VERCEL as ADMIN_PASSWORD_HASH_B64:");
console.log(b64);
console.log("==================================================\n");
console.log("Local test (Ahmar@7890):", bcrypt.compareSync("Ahmar@7890", rawHash));

const authCode = `import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";

function cleanHash(s) {
  if (!s) return "";
  return s
    .trim()
    .replace(/^['"]|['"]$/g, "")
    .replace(/[\\\\/]+(\\$)/g, "$1")
    .replace(/^[\\\\/]+/, "");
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
`;

fs.writeFileSync("lib/auth.js", authCode, "utf8");
console.log("Updated lib/auth.js");

for (const f of [".env", ".env.local"]) {
  if (!fs.existsSync(f)) continue;
  let t = fs.readFileSync(f, "utf8");
  t = t.replace(/^ADMIN_PASSWORD_HASH_B64=.*$/m, "");
  t += `\nADMIN_PASSWORD_HASH_B64="${b64}"\n`;
  fs.writeFileSync(f, t, "utf8");
}
console.log("Updated .env and .env.local with ADMIN_PASSWORD_HASH_B64");
