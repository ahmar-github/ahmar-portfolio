"use client";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) setError("Invalid email or password");
    else router.push("/admin");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-950 text-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-sky-400/20 bg-navy-900/80 p-8"
      >
        <h1 className="text-2xl font-bold text-white">Admin Login</h1>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-sky-400/20 bg-navy-950 px-3 py-2 text-sm text-slate-100"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-sky-400/20 bg-navy-950 px-3 py-2 text-sm text-slate-100"
          required
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 py-2 font-semibold text-white"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
