import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

// Daily Vercel cron: one database query keeps the free Supabase project from pausing.
export async function GET(request: Request) {
  await connection();

  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret && request.headers.get("authorization") !== `Bearer ${cronSecret}`) {
    return Response.json({ error: "unauthorized" }, { status: 401, headers: { "cache-control": "no-store" } });
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return new Response(null, { status: 204, headers: { "cache-control": "no-store" } });
  } catch {
    return Response.json({ error: "keepalive failed" }, { status: 500, headers: { "cache-control": "no-store" } });
  }
}
