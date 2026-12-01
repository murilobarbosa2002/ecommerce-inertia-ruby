import {
  type NavCountKey,
  type NavSection,
} from "@/lib/navigation/navigation.types";

export interface SidebarNavProps {
  // Seções já filtradas pelas permissões do admin.
  sections: NavSection[];
  activeItemKey: string | null;
  collapsed?: boolean;
  // Contadores reais por chave; item sem contador (ou sem permissão) não mostra.
  counts?: Partial<Record<NavCountKey, number>>;
  onNavigate?: () => void;
}
