import { type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";

export interface AuthLayoutProps {
  title: string;
  description?: string;
  // Ícone do tile acima do título; cada tela escolhe o seu.
  icon?: LucideIcon;
  children: ReactNode;
}
