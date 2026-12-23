"use client";
import { useState } from "react";

const ADMIN_EMAIL = "admin@ahmar.dev";
const ADMIN_PASSWORD = "Ahmar@2026!";
const ADMIN_COOKIE_NAME = "admin_auth";
const ADMIN_COOKIE_VALUE = "ahmar_admin_session_ok_v5";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const emailOk = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
    const passOk = password === ADMIN_PASSWORD;

    if (emailOk && passOk) {
      document.cookie =
        ADMIN_COOKIE_NAME +
        "=" +
        ADMIN_COOKIE_VALUE +
        "; path=/; max-age=2592000; SameSite=Lax";
      window.location.href = "/admin";
    } else {
      setError("Invalid email or password");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-950 px-4 text-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-sky-400/20 bg-navy-900/80 p-6 sm:p-8"
      >
        <h1 className="text-2xl font-bold text-white">Admin Login</h1>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          className="w-full rounded-lg border border-sky-400/20 bg-navy-950 px-3 py-2 text-sm text-slate-100"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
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
