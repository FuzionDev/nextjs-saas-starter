import { connection } from "next/server";
import { pool } from "@/lib/db";

// Used by Docker and load balancer health checks. Returns 503 if the database is unreachable.
export async function GET() {
  await connection();
  try {
    await pool.query("select 1");
    return Response.json({ status: "ok" });
  } catch {
    return Response.json({ status: "error", database: "unreachable" }, { status: 503 });
  }
}
