export interface UserMenuProps {
  name: string;
  email: string;
  roleName: string;
  profileHref: string;
  onSignOut: () => void;
  // "sidebar": gatilho largo com nome e papel, no rodapé do menu lateral
  // (o menu abre para cima); "topbar": só o avatar, na barra superior do celular.
  variant?: "topbar" | "sidebar";
  collapsed?: boolean;
}
