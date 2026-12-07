import { type AdminDraft, type RoleOption } from "./types";

// Reusada também por components/AdminsNewForm, que recebe exatamente o
// mesmo formato (docs/adr/0025).
export interface AdminsNewProps {
  roles: RoleOption[];
  // Rascunho do próprio admin (ou o aberto por ?draft=ID); nulo sem rascunho.
  draft: AdminDraft | null;
}
