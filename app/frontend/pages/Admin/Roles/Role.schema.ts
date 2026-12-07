import { z } from "zod";

export const roleSchema = z.object({
  name: z.string().trim().min(1).max(100),
  permission_ids: z.array(z.number()),
  change_reason: z.string().trim().min(1).max(500),
});

export type RoleFormValues = z.infer<typeof roleSchema>;
