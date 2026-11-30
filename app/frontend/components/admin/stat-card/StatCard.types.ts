import { type LucideIcon } from "lucide-react";

import { type SparklineTone } from "@/components/motion/Sparkline";

export interface StatCardDelta {
  label: string;
  tone: "positive" | "negative" | "neutral";
}

export interface StatCardTrend {
  values: number[];
  label: string;
  tone?: SparklineTone;
}

export interface StatCardProps {
  icon: LucideIcon;
  label: string;
  // null = sem dado (mostra "—"); 0 é um valor real e aparece como 0.
  value: number | null;
  emptyLabel?: string;
  loading?: boolean;
  // Mensagem quando o valor não pôde ser carregado; no lugar do valor.
  error?: string;
  // Variação e tendência só aparecem quando a tela tem o dado real: sem
  // série temporal ou comparação no backend, ficam de fora (pendências do
  // redesenho).
  delta?: StatCardDelta;
  trend?: StatCardTrend;
}
