# Segurança

Ver [`README.md`](README.md) para o índice completo de convenções, e [`../../SECURITY.md`](../../SECURITY.md) para como reportar uma vulnerabilidade (este arquivo é sobre prática de desenvolvimento, não sobre o processo de disclosure).

Segurança é baseline obrigatório, não aspiração, guiado pelo [OWASP Top 10](https://owasp.org/Top10/) (ver `docs/adr/0010-security-practices-as-baseline.md` para o racional completo):

- **Validação sempre no servidor.** Validação de formulário no frontend (Zod) é UX — a autoridade final é o backend (validações do ActiveRecord + strong parameters). Nunca confie só na validação do cliente.
- **Dado que cruza fronteira de confiança é validado em runtime, não só tipado em compile-time.** Resposta de API externa, payload de formulário, webhook — valide com Zod e infira o tipo TypeScript do schema (`z.infer`), nunca deixe tipo e validação divergirem.
- **Query sempre parametrizada** — nunca interpolar valor vindo de usuário em SQL cru; use os métodos do ActiveRecord.
- **Strong parameters sempre explícito** — nunca `permit!`; liste os campos esperados.
- **Autorização não é autenticação.** Toda ação que acessa um recurso verifica que o usuário atual tem permissão sobre *aquele* recurso específico — nunca confie em `params[:id]` sozinho.
- **CSRF e escaping automático (Rails/React) nunca são desligados** sem um ADR justificando o porquê.
- **Dado sensível é criptografado em repouso** — `encrypts` (Active Record Encryption nativo do Rails) para PII sensível, não só senha.
- **Senha nunca em texto puro nem criptografia reversível** — sempre hash (`has_secure_password`/bcrypt).
- **Qualquer geração de valor aleatório sensível (senha, token) usa uma fonte criptograficamente segura — nunca `Math.random()` no frontend** (`crypto.getRandomValues`) **nem `rand`/`Random` puro no backend** (`SecureRandom`). `Math.random()`/`Random` não são adequados pra nada sensível — são previsíveis o suficiente pra um atacante reconstruir a sequência. Ver `app/frontend/lib/generatePassword.ts` (gerador de senha do painel) como referência.
- **Dado de pagamento nunca é armazenado pelo nosso banco** — sempre via token de um gateway de pagamento (nunca número de cartão, CVV, etc. tocando nosso banco).
- **Segredo nunca commitado** — Rails credentials (`master.key` fora do git) ou variável de ambiente, nunca hardcoded.
- **Log nunca expõe dado sensível** — estenda `config.filter_parameters` sempre que um novo campo sensível entrar no domínio (já cobre senha/e-mail/token/etc. por padrão).

- **`dangerouslySetInnerHTML` só é aceitável pra conteúdo gerado inteiramente no servidor, nunca alcançável por dado de usuário** (ex. o SVG do QR code do 2FA, gerado por `RQRCode::QRCode#as_svg` a partir de `provisioning_uri`, nunca texto digitado por ninguém). Antes de usar, confirme que a fonte do HTML é exatamente essa — nunca um campo de formulário, nome de arquivo, ou qualquer valor que um usuário influencie, direta ou indiretamente.

`brakeman` e `bundler-audit` (CI) pegam sintomas automaticamente (SQLi, XSS, dependência vulnerável) — essas regras evitam a causa, não substituem a ferramenta.

- **Busca que cruza tipos de registro (a da paleta de comandos, `CommandPalette::Search`) verifica a permissão de cada tipo no servidor e devolve vazio para o tipo sem permissão, nunca esconde só no frontend.** Devolver lista vazia (e não um erro) não revela se existe registro que a pessoa não pode ver; a resposta traz só os campos que a lista do tipo já mostra (nunca celular, segredo de 2FA ou hash de senha), no máximo 5 por tipo, com busca mínima de 2 caracteres, texto cortado em 100 e `LIKE` com `sanitize_sql_like`. O endpoint tem limite de requisições por IP (`config/initializers/rack_attack.rb`), e o frontend nem consulta o servidor sem alguma das permissões.

- **Dado digitado e guardado antes de existir (rascunho de admin, `docs/adr/0060`) segue as mesmas regras do dado final:** o celular é criptografado (`encrypts :phone`), a senha e a confirmação nunca são guardadas, o acesso exige `manage_admins`, e o evento de auditoria do rascunho leva só o id e o tipo, nunca o conteúdo.
