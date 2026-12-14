import { z } from "zod";

// Shared API contracts. Agree on these before building; change only with both teammates.
export const Health = z.object({ ok: z.boolean(), ai: z.boolean() });
export type Health = z.infer<typeof Health>;
