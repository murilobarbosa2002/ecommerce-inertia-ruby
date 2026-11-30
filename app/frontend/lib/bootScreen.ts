const BOOT_SCREEN_ID = "boot-screen";
const FALLBACK_REMOVE_MS = 600;

// A tela de carregamento inicial é HTML e CSS puros no layout do Rails
// (app/views/layouts/_boot_screen.html.erb), exibida antes do bundle de
// JavaScript. Quando o app monta, ela some com um fundido e sai do DOM.
export function dismissBootScreen(): void {
  const screen = document.getElementById(BOOT_SCREEN_ID);
  if (!screen) return;

  screen.setAttribute("data-state", "done");

  const remove = () => {
    screen.remove();
  };
  screen.addEventListener("transitionend", remove, { once: true });
  window.setTimeout(remove, FALLBACK_REMOVE_MS);
}
