// Tipo usado por mais de uma página deste segmento (New e Edit, pro dropdown
// de papel) — docs/adr/0025. Tipo usado só por uma página fica no
// <Página>.types.ts dela, não aqui.
export interface RoleOption {
  id: number;
  name: string;
}

// Rascunho de admin salvo no servidor (docs/adr/0060). "new" vem do formulário
// de novo admin; "edit" é de um admin existente (admin_id). Sem a senha, que
// nunca é guardada.
export interface AdminDraft {
  id: number;
  kind: "new" | "edit";
  admin_id: number | null;
  first_name: string | null;
  last_name: string | null;
  email_address: string | null;
  phone: string | null;
  role_id: number | null;
  change_reason: string | null;
  author_name: string | null;
  // Instante ISO da última gravação.
  updated_at: string;
}
