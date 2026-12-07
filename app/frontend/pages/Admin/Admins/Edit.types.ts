import { type AdminDraft, type RoleOption } from "./types";

export interface AdminToEdit {
  id: number;
  email_address: string;
  first_name: string;
  last_name: string;
  // null: celular é opcional (docs/adr/0010, criptografado em repouso).
  phone: string | null;
  role_id: number;
  // Vêm do backend (mesmas guardas de reset_two_factor e destroy) para a seção
  // Segurança desabilitar cada ação com o motivo certo.
  two_factor_enabled: boolean;
  is_self: boolean;
  last_owner: boolean;
}

// Props completas da página — reusadas também por components/AdminsEditForm
// e components/AdminSecurity, que recebem exatamente o mesmo formato
// (docs/adr/0025).
export interface AdminsEditProps {
  admin: AdminToEdit;
  roles: RoleOption[];
  // Rascunho de edição deste admin; nulo sem rascunho.
  draft: AdminDraft | null;
}
