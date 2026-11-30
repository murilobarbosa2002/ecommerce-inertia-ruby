---
name: browser-verification
description: Use esta skill pra confirmar uma mudança de UI ou de comportamento no navegador real (Chromium via Capybara/Cuprite) antes de dar como pronta — capturas nos temas claro e escuro e em várias larguras, ordem de foco/teclado, preferências do sistema (prefers-reduced-motion, prefers-color-scheme), ou um diagnóstico que teste de unidade com dependência simulada não prova. Também antes de implementar uma correção, pra confirmar que o problema existe de verdade.
---

# Verificação no navegador real (skill: browser-verification)

Teste de unidade com Inertia/Motion/Radix simulados codifica uma suposição sobre essas bibliotecas — se a suposição estiver errada, o teste passa e o app não funciona (`docs/contributing/testing.md`, gotcha do ciclo de vida do Inertia). Mudança visível também precisa ser **vista**, nos dois temas. Esta skill é o caminho pra isso, sem tocar no banco de dev: tudo roda no banco de teste, que é descartado.

## Quando usar

- Antes de implementar uma correção: confirme que o problema existe (o F2 da Fase F partiu de um diagnóstico errado que só o navegador desfez).
- Toda mudança visível de UI: captura nos temas claro e escuro antes de reportar.
- Comportamento que depende do ciclo de vida real (troca de página do Inertia, foco, animação, preferência do sistema).

## Dois caminhos

- **App de dev rodando, com os dados reais do banco de dev → Playwright MCP** (`docs/adr/0045`). Rode `bin/rails dev:verification_admin` (senha nova + código 2FA), entre em `http://localhost:3000/admin/login` com `verificacao@example.com` pelo MCP; código 2FA expirado (30s): `bin/rails dev:verification_otp`. Capturas do MCP só podem ser gravadas dentro do projeto, em `.playwright-mcp/` (ignorada pelo git).
- **Dados controlados (nomes longos, estados específicos, admin sem 2FA), sem tocar no banco de dev → spec descartável com os helpers do Capybara**, nos passos abaixo. Foi o caminho que achou os bugs de layout com dado longo no F4.

## Passo 1 — spec descartável, fora do repositório

Escreva o spec na pasta temporária da sessão (nunca em `spec/`), usando os helpers de `spec/support/browser_helpers.rb`:

```ruby
require "rails_helper"

RSpec.describe "verificação", type: :system do
  it "mostra a tela" do
    sign_in_as_admin(permissions: %w[manage_admins])  # admin com 2FA, login real
    visit admin_admins_path
    capture_screens("admins", dir: "<pasta temporária>/shots", widths: [375, 1440])
    puts describe_focused_element
  end
end
```

Rode com `bundle exec rspec <caminho do spec descartável>`. Helpers disponíveis: `sign_in_as_admin(permissions:)`, `use_theme`, `resize_viewport`, `capture_screens(name, dir:, themes:, widths:)` (larguras padrão do projeto em `BrowserHelpers::WIDTHS`), `emulate_media(reduced_motion:, color_scheme:)`, `press_key`, `focused_element_id`, `describe_focused_element`.

Botão só de ícone (fechar, menu da conta, tema) tem o nome no `aria-label`, que o `click_button` do Capybara não enxerga por padrão — use `find('button[aria-label="..."]').click`.

## Passo 2 — olhar de verdade

- Abra cada captura com a ferramenta de leitura de imagem e compare os dois temas: contraste, elemento sobreposto, espaçamento quebrado, texto cortado.
- Pra animação, amostre o estado quadro a quadro com `requestAnimationFrame` via `execute_script`, em vez de confiar num único instante.
- Pra comparar antes/depois, rode o mesmo spec com o arquivo antigo de volta (`git show HEAD:<arquivo> > <arquivo>`) e restaure depois.

## Passo 3 — o que vira teste permanente

Se o que você verificou é comportamento que pode regredir (foco, navegação, fluxo), transforme em system spec permanente em `spec/system/`, usando os mesmos helpers, e confirme que ele fica vermelho com a implementação quebrada. Captura de tela em si não vira teste permanente — é verificação visual.

O spec descartável e as capturas ficam fora do repositório; cite no PR o que foi verificado e o que foi visto.
