export interface SparklineGeometry {
  line: string;
  area: string;
  last: { x: number; y: number };
}

export interface SparklineOptions {
  width?: number;
  height?: number;
  padding?: number;
}

const round = (value: number) => Math.round(value * 100) / 100;

// Converte a série em caminho SVG (linha e área fechada) dentro do viewBox.
// Menos de dois pontos não desenham nada (null); série constante vira uma
// linha no meio, nunca NaN por divisão por zero.
export function buildSparkline(
  values: number[],
  { width = 100, height = 34, padding = 3 }: SparklineOptions = {},
): SparklineGeometry | null {
  if (values.length < 2) return null;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min;
  const innerHeight = height - padding * 2;

  const points = values.map((value, index) => ({
    x: round((index / (values.length - 1)) * width),
    y: round(
      range === 0
        ? height / 2
        : padding + innerHeight - ((value - min) / range) * innerHeight,
    ),
  }));

  const line = points
    .map(
      ({ x, y }, index) =>
        `${index === 0 ? "M" : "L"}${String(x)} ${String(y)}`,
    )
    .join(" ");
  const last = points[points.length - 1];

  return {
    line,
    area: `${line} L${String(width)} ${String(height)} L0 ${String(height)}Z`,
    last,
  };
}
