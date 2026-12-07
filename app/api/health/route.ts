import { NextResponse } from "next/server";

export async function GET(): Promise<Response> {
  return NextResponse.json(
    {
      ok: true,
      status: "healthy",
      service: "karthikeyan-s-portfolio",
      databaseConfigured: Boolean(process.env.DATABASE_URL),
      timestamp: new Date().toISOString(),
    },
    { status: 200 },
  );
}
