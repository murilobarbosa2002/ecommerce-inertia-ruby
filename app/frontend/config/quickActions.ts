import {
  History,
  LayoutDashboard,
  ShieldCheck,
  ShieldPlus,
  Store,
  UserPlus,
  UserRound,
  Users,
} from "lucide-react";

import { type QuickAction } from "@/lib/quick-actions/quickActions.types";
import {
  admin_admins_path,
  admin_audit_events_path,
  admin_profile_path,
  admin_roles_path,
  edit_admin_store_setting_path,
  new_admin_admin_path,
  root_path,
} from "@/routes";

// Catálogo de páginas que a pessoa pode fixar no card "Atalhos" do dashboard,
// cada uma com a tecla padrão do atalho de teclado (docs/adr/0055). Item novo
// entra aqui, sem tocar em QuickActions nem no diálogo de configurar. O
// backend não conhece este catálogo (AdminPanel::QuickActionsController só
// guarda a lista de chaves escolhidas e as teclas); ele é a única fonte de
// verdade do que cada chave significa. As chaves já salvas nunca mudam de nome.
const quickActions: QuickAction[] = [
  {
    key: "new_admin",
    labelKey: "admin.dashboard.show.quickActions.newAdmin",
    icon: UserPlus,
    href: new_admin_admin_path,
    permission: "manage_admins",
    kind: "new",
    defaultKey: "a",
    defaultPinned: true,
  },
  {
    key: "new_role",
    labelKey: "admin.dashboard.show.quickActions.newRole",
    icon: ShieldPlus,
    href: () => admin_roles_path({ roles_open: "new" }),
    permission: "manage_roles",
    kind: "new",
    defaultKey: "p",
    defaultPinned: true,
  },
  {
    key: "store_settings",
    labelKey: "admin.dashboard.show.quickActions.storeSettings",
    icon: Store,
    href: edit_admin_store_setting_path,
    permission: "manage_store_settings",
    kind: "go",
    defaultKey: "c",
    defaultPinned: true,
  },
  {
    key: "dashboard",
    labelKey: "shared.panelLayout.nav.dashboard",
    icon: LayoutDashboard,
    href: root_path,
    kind: "go",
    defaultKey: "d",
  },
  {
    key: "admins",
    labelKey: "shared.panelLayout.nav.admins",
    icon: Users,
    href: admin_admins_path,
    permission: "manage_admins",
    kind: "go",
    defaultKey: "a",
  },
  {
    key: "roles",
    labelKey: "shared.panelLayout.nav.roles",
    icon: ShieldCheck,
    href: admin_roles_path,
    permission: "manage_roles",
    kind: "go",
    defaultKey: "p",
  },
  {
    key: "audit_events",
    labelKey: "shared.panelLayout.nav.auditEvents",
    icon: History,
    href: admin_audit_events_path,
    permission: "view_audit_log",
    kind: "go",
    defaultKey: "u",
  },
  {
    key: "profile",
    labelKey: "admin.dashboard.show.quickActions.profile",
    icon: UserRound,
    href: admin_profile_path,
    kind: "go",
    defaultKey: "m",
  },
];

export default quickActions;
