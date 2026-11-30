export type OdometerToken =
  { kind: "digit"; digit: number } | { kind: "char"; char: string };

export const ODOMETER_DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9] as const;

// Cada dígito vira uma coluna que rola até o algarismo certo; qualquer outro
// caractere (ponto, vírgula, %, +, sinal) fica fixo.
export function tokenizeOdometer(value: string): OdometerToken[] {
  return Array.from(value, (char) =>
    /^[0-9]$/.test(char)
      ? { kind: "digit", digit: Number(char) }
      : { kind: "char", char },
  );
}
