import {
  type NavCountKey,
  type NavSection,
} from "@/lib/navigation/navigation.types";

export interface SidebarAccount {
  name: string;
  email: string;
  roleName: string;
  profileHref: string;
  onSignOut: () => void;
}

export interface SidebarProps {
  sections: NavSection[];
  activeItemKey: string | null;
  counts?: Partial<Record<NavCountKey, number>>;
  account: SidebarAccount;
  brandName: string;
  logoUrl: string | null;
  collapsed: boolean;
  onToggleCollapsed: () => void;
}
