import { type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";

export interface TimelineItem {
  id: string | number;
  icon: LucideIcon;
  // Classes de fundo e texto do círculo do ícone (ex. "bg-success-soft text-success-text").
  tone: string;
  content: ReactNode;
  // Marca do tipo do evento, em mono (ex. um Badge).
  badge?: ReactNode;
  // ISO 8601.
  happenedAt: string;
}

export interface TimelineProps {
  items: TimelineItem[];
  emptyTitle: string;
  emptyDescription?: string;
  // Nível do título de cada dia: 3 por padrão (sob um h2 da tela); 4 quando
  // a linha do tempo fica dentro de um bloco que já tem um h3.
  headingLevel?: 3 | 4;
  // Com isso, cada evento vira um botão que abre o detalhe (docs/adr/0063);
  // sem, é só leitura (dashboard, galeria).
  onSelect?: (id: string | number) => void;
  selectedId?: string | number | null;
  // Só para teste: "agora" que define Hoje e Ontem.
  now?: Date;
}
