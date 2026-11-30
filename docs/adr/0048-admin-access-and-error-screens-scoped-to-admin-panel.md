# 0048 - Telas de acesso e de erro do painel são exclusivas do admin

## Status

Aceito

## Contexto

A autenticação existente é a do painel: conta de admin login-only, com 2FA obrigatório, recuperação de senha por link assinado e expiração de sessão (`docs/adr/0013`, `docs/adr/0023`, `docs/adr/0039`, `docs/adr/0040`). A parte de produto da loja (catálogo, carrinho, checkout, pedidos) ainda não começou, mas o cliente da loja terá um fluxo de acesso próprio, com regras e identidade diferentes das do admin. A reformulação visual do painel (`docs/adr/0046`) redesenha as telas de acesso e cria as de erro; é preciso fixar até onde elas valem.

## Decisão

- As telas de login, verificação em duas etapas, esqueci minha senha e nova senha, e as de configurar 2FA, códigos de recuperação e perfil, são **exclusivas do painel administrativo** (`/admin/...`). O `AuthLayout` e as páginas em `pages/Admin/` não são reaproveitados para o cliente da loja.
- As páginas de erro do painel (404, 403, 500 e sessão expirada) também são do painel. A loja terá as suas, com a identidade dela.
- O cliente da loja ganha layout, páginas, rotas (fora de `/admin`) e regras próprios quando a parte de produto começar, num ADR próprio. Só os primitivos de `components/shared/` e os tokens são compartilhados.
- As telas de acesso do painel se identificam como acesso administrativo (etiqueta "Painel administrativo" e aviso de acesso restrito) e mantêm as regras já fixadas: mensagem de erro de autenticação sempre genérica, nunca revelando se a conta existe ou está bloqueada; nenhum dado de cliente da loja aparece no painel por causa dessa separação.

## Consequências

- O visual do acesso do painel pode evoluir (fundo 3D, vidro, efeitos) sem arrastar o fluxo do cliente, que terá requisitos próprios (cadastro público, recuperação por e-mail do cliente, possivelmente login social).
- Quando o fluxo do cliente existir, evita-se acoplar dois públicos num componente de acesso só; o custo é algum componente parecido em dois lugares, aceito para manter cada contexto simples.
- As páginas de erro do backend (`rescue_from`, página de erro do Inertia) são escopadas ao namespace do painel; erros fora dele continuam com o tratamento da loja quando ela existir.
- Revisitar esta decisão se, na prática, os dois públicos convergirem para o mesmo fluxo de acesso.
