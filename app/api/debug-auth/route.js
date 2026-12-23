import { NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    codeVersion: "hardcoded-admin-v5",
    adminEmail: ADMIN_EMAIL,
  });
}
