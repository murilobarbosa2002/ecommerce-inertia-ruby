export type Rgb = readonly [number, number, number];

export interface RibbonSpec {
  y: number;
  amp: number;
  f: number;
  sp: number;
  w: number;
  dark: Rgb;
  light: Rgb;
  alpha: number;
}

export const RIBBONS: readonly RibbonSpec[] = [
  {
    y: 0.62,
    amp: 0.2,
    f: 1.1,
    sp: 0.32,
    w: 2,
    dark: [150, 135, 255],
    light: [84, 70, 210],
    alpha: 0.85,
  },
  {
    y: 0.55,
    amp: 0.26,
    f: 0.8,
    sp: -0.24,
    w: 1.4,
    dark: [90, 200, 255],
    light: [40, 130, 190],
    alpha: 0.65,
  },
  {
    y: 0.7,
    amp: 0.16,
    f: 1.6,
    sp: 0.4,
    w: 1.2,
    dark: [236, 120, 180],
    light: [200, 70, 140],
    alpha: 0.5,
  },
  {
    y: 0.5,
    amp: 0.3,
    f: 0.6,
    sp: -0.16,
    w: 1,
    dark: [180, 170, 255],
    light: [110, 100, 230],
    alpha: 0.45,
  },
  {
    y: 0.66,
    amp: 0.12,
    f: 2.2,
    sp: 0.55,
    w: 0.8,
    dark: [120, 220, 255],
    light: [60, 150, 200],
    alpha: 0.4,
  },
];

export const POINTER_MEMORY_MS = 1800;
const STEP_PX = 6;

export interface RibbonPointer {
  x: number;
  y: number;
}

export function ribbonY(
  spec: RibbonSpec,
  index: number,
  u: number,
  height: number,
  seconds: number,
  pointer: RibbonPointer | null,
): number {
  const mouse = pointer
    ? Math.exp(-Math.pow((u - pointer.x) * 3.2, 2)) *
      (pointer.y - 0.5) *
      height *
      0.5
    : 0;

  return (
    height * spec.y +
    Math.sin(u * Math.PI * 2 * spec.f + seconds * spec.sp + index) *
      height *
      spec.amp *
      (0.6 + 0.4 * Math.sin(seconds * 0.3 + index)) +
    Math.sin(u * Math.PI * 5.5 - seconds * spec.sp * 1.7) * height * 0.03 +
    mouse
  );
}

export function drawRibbons(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  seconds: number,
  dark: boolean,
  pointer: RibbonPointer | null,
): void {
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = dark ? "lighter" : "multiply";

  RIBBONS.forEach((spec, index) => {
    const color = (dark ? spec.dark : spec.light).join(",");
    const gradient = ctx.createLinearGradient(0, 0, width, 0);
    gradient.addColorStop(0, `rgba(${color},0)`);
    gradient.addColorStop(
      0.35,
      `rgba(${color},${String(spec.alpha * (dark ? 0.55 : 0.5))})`,
    );
    gradient.addColorStop(
      0.75,
      `rgba(${color},${String(spec.alpha * (dark ? 0.9 : 0.7))})`,
    );
    gradient.addColorStop(1, `rgba(${color},0)`);

    ctx.strokeStyle = gradient;
    ctx.lineWidth = spec.w;
    ctx.lineCap = "round";
    ctx.shadowColor = `rgba(${color},.9)`;
    ctx.shadowBlur = dark ? 14 : 6;
    ctx.beginPath();
    for (let x = 0; x <= width; x += STEP_PX) {
      const y = ribbonY(spec, index, x / width, height, seconds, pointer);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });

  ctx.shadowBlur = 0;
}
