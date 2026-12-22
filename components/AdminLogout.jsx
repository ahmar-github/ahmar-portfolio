"use client";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export default function AdminLogout() {
  return (
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/25 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-300 transition hover:border-red-400/60"
    >
      <LogOut size={15} /> Logout
    </button>
  );
}
