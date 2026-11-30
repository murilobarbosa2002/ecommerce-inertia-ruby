export interface ThemeTransitionOrigin {
  x: number;
  y: number;
}

const DURATION_MS = 720;
const EASING = "cubic-bezier(0.2, 0.8, 0.2, 1)";

let running = false;

export function isThemeTransitionRunning(): boolean {
  return running;
}

export function supportsViewTransitions(): boolean {
  return typeof document.startViewTransition === "function";
}

// Raio do círculo que, partindo da origem, cobre a tela inteira: a distância
// até o canto mais distante.
export function farthestCornerRadius(
  origin: ThemeTransitionOrigin,
  viewport: { width: number; height: number },
): number {
  return Math.hypot(
    Math.max(origin.x, viewport.width - origin.x),
    Math.max(origin.y, viewport.height - origin.y),
  );
}

export function centerOf(element: Element): ThemeTransitionOrigin {
  const rect = element.getBoundingClientRect();

  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

// Origem padrão quando a troca não vem de um clique (teclado, paleta de
// comandos): o centro do botão de tema, ou o centro da tela se não houver.
export function defaultOrigin(): ThemeTransitionOrigin {
  const toggle = document.querySelector("[data-theme-toggle]");

  return toggle
    ? centerOf(toggle)
    : { x: window.innerWidth / 2, y: window.innerHeight / 2 };
}

// O anel é um elemento de tela inteira cujo desenho (styles/theme-transition.css)
// depende de --theme-ring-r. Animar essa variável roda na mesma thread que o
// clip-path do círculo, então os dois andam juntos; animar `transform` rodaria
// no compositor e o anel dispararia à frente do círculo numa página pesada.
function createRing(origin: ThemeTransitionOrigin): HTMLDivElement {
  const ring = document.createElement("div");
  ring.className = "theme-ring";
  ring.setAttribute("aria-hidden", "true");
  ring.setAttribute("data-theme-ring", "");
  ring.style.setProperty("--theme-ring-x", `${String(origin.x)}px`);
  ring.style.setProperty("--theme-ring-y", `${String(origin.y)}px`);
  document.body.append(ring);

  return ring;
}

// A troca de tema é uma revelação circular a partir da origem (DESIGN.md,
// seção 9): o tema novo cresce como um círculo até o canto mais distante e um
// anel de luz do acento acompanha a borda e se dissolve ao chegar. `apply`
// roda de forma síncrona dentro da transição, para nenhum quadro mostrar a
// página no tema errado.
export function runThemeTransition(
  apply: () => void,
  origin: ThemeTransitionOrigin,
): void {
  running = true;

  const radius = farthestCornerRadius(origin, {
    width: window.innerWidth,
    height: window.innerHeight,
  });
  const ring = createRing(origin);
  const transition = document.startViewTransition(apply);

  void transition.ready
    .then(() => {
      const options = {
        duration: DURATION_MS,
        easing: EASING,
        fill: "forwards" as const,
      };
      const at = `${String(origin.x)}px ${String(origin.y)}px`;

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${at})`,
            `circle(${String(radius)}px at ${at})`,
          ],
        },
        { ...options, pseudoElement: "::view-transition-new(root)" },
      );
      ring.animate(
        {
          "--theme-ring-r": ["0px", `${String(radius)}px`],
          opacity: [1, 1, 0],
        },
        options,
      );
    })
    .catch(() => undefined);

  void transition.finished
    .catch(() => undefined)
    .finally(() => {
      ring.remove();
      running = false;
    });
}
