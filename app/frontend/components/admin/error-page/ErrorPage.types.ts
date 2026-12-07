import { type LucideIcon } from "lucide-react";

export type ErrorPageAction = { label: string } & (
  { href: string } | { onClick: () => void }
);

export interface ErrorPageSuggestion {
  label: string;
  href: string;
}

export interface ErrorPageMeta {
  label: string;
  value: string;
  copy?: { label: string; copiedLabel: string };
}

export interface ErrorPageProps {
  // Numeral grande (404, 403...), decorativo: o título é quem diz o que houve.
  code: string;
  icon: LucideIcon;
  title: string;
  text: string;
  // Linha de apoio com um código (a permissão exigida, o código do erro).
  meta?: ErrorPageMeta;
  suggestionsLabel?: string;
  suggestions?: ErrorPageSuggestion[];
  primary: ErrorPageAction;
  secondary?: ErrorPageAction;
}
