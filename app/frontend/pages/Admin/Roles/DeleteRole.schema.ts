import { z } from "zod";

export const deleteRoleSchema = z.object({
  change_reason: z.string().trim().min(1).max(500),
});

export type DeleteRoleFormValues = z.infer<typeof deleteRoleSchema>;
