import { type LucideIcon } from "lucide-react";

export interface ActivityListItem {
  id: number;
  icon: LucideIcon;
  tone: string;
  description: string;
  happenedAt: string;
}

export interface ActivityListProps {
  items: ActivityListItem[];
  // Só para teste: "agora" que define Hoje e Ontem.
  now?: Date;
}
