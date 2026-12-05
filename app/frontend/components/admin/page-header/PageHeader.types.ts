import { type LucideIcon } from "lucide-react";
import { type ReactNode } from "react";

export type PageHeaderVariant = "hero" | "list" | "form";

export interface PageHeaderMetric {
  value: ReactNode;
  label: string;
  // Ponto verde pulsando antes do valor (estado saudável).
  live?: boolean;
}

export interface PageHeaderProps {
  title: string;
  description?: string;
  // Hero: dashboard. Lista: listas e detalhes (padrão). Form: novo/editar.
  variant?: PageHeaderVariant;
  // Tile de ícone à esquerda; a variante form usa o botão voltar no lugar.
  icon?: LucideIcon;
  // Seção e, opcionalmente, o contexto (permissão exigida, data) em mono.
  // `context` é o selo de acento (ex. permissão exigida); `meta` é o texto
  // simples em mono, sem selo (ex. a data do dashboard).
  eyebrow?: { section: string; context?: ReactNode; meta?: ReactNode };
  // Ações do canto (ex. botão "Novo admin"); opcional.
  action?: ReactNode;
  // Faixa de métricas da própria tela; só com dado real.
  metrics?: PageHeaderMetric[];
  // Abas da tela, no pé do cabeçalho.
  tabs?: ReactNode;
  // Variante form: destino do botão voltar.
  backHref?: string;
  // Variante form: selo de estado ao lado do título (ex. "Rascunho").
  badge?: ReactNode;
}
