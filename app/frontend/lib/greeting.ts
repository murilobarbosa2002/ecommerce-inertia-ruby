export type GreetingPeriod = "morning" | "afternoon" | "evening";

// Manhã até 11h59, tarde até 17h59, noite no resto. A hora vem do navegador
// de quem usa o painel: o servidor não tem fuso configurado e a saudação
// precisa bater com o relógio da pessoa.
export function greetingPeriod(date: Date): GreetingPeriod {
  const hour = date.getHours();
  if (hour >= 5 && hour < 12) return "morning";
  if (hour >= 12 && hour < 18) return "afternoon";

  return "evening";
}

// "segunda-feira, 30 de novembro", no pt-BR do painel.
export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
}
