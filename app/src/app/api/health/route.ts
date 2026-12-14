import { connection } from "next/server";
import { Health } from "@/lib/contracts";

// Deploy check: confirms the app runs and the AI key is set at runtime.
export async function GET() {
  await connection();
  return Response.json(Health.parse({ ok: true, ai: Boolean(process.env.ANTHROPIC_API_KEY) }));
}
