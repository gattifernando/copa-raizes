# 🧩 Task 010 — Domínio na Cloudflare e saída da Locaweb

- Status: in-progress
- Type: chore
- Assignee: fernando-gatti
- Group: fase-3-implantacao
- Difficulty: 1

## Description
Hoje o `coparaizes.com.br` usa os nameservers da Locaweb (`ns1..3.locaweb.com.br`), o A aponta para `191.252.83.248` e há MX da Locaweb (`mx.core.locaweb.com.br`, `mx.a`, `mx.b`, `mx.jk`). Para ligar o domínio ao Worker, a zona passa para a Cloudflare. O e-mail do domínio não é usado e fica para trás; depois da troca, a Locaweb é cancelada inteira.

## Tasks
- [x] Anotar todos os registros atuais na Locaweb (A, CNAME `www`, MX, TXT, verificação do Google), para referência
- [x] Adicionar a zona `coparaizes.com.br` na Cloudflare; **não** levar os MX nem registros de e-mail da Locaweb (SPF/DKIM/autodiscover) e apagar o que a importação trouxer deles
- [x] Manter TXT de verificação do Google, se houver
- [x] Opcional: TXT `v=spf1 -all` e `_dmarc` com `p=reject`, para ninguém mandar e-mail falso em nome do domínio
- [x] Trocar os nameservers no Registro.br para os da Cloudflare
- [x] Custom domain do Worker: `coparaizes.com.br` e `www.coparaizes.com.br` (www → apex com redirecionamento 301)
- [x] SSL "Full (strict)" e "Always Use HTTPS"
- [x] Testar: `http://`, `https://`, `www`, os três endereços das copas e um endereço inexistente (404)
- [ ] Search Console: confirmar que a verificação continua e reenviar o sitemap
- [x] Depois de alguns dias estável: cancelar a hospedagem da Locaweb (site e e-mail)

## Notes
- Depende de: task-009
- Decisão (14/12/2026): o e-mail `@coparaizes.com.br` não é usado e é descartado.
- A propagação dos nameservers do `.com.br` costuma ser rápida, mas pode levar horas; fazer fora de data de evento.
- Critério de aceite: `coparaizes.com.br` servido pela Cloudflare (cabeçalho `server: cloudflare`), HTTPS em todos os endereços, nenhum MX na zona e a Locaweb cancelada.
- Registros na Locaweb em 15/12/2026 (consulta pública por `dig`; não há transferência de zona, então algum registro sem nome conhecido pode ter ficado de fora):

  | Nome | Tipo | Valor | Vai para a Cloudflare? |
  | --- | --- | --- | --- |
  | `@` | NS | `ns1`, `ns2`, `ns3.locaweb.com.br` | não (viram os da Cloudflare) |
  | `@` | A | `191.252.83.248` (hospedagem Locaweb) | só até ligar o Worker |
  | `@` | MX | `mx.core` (10), `mx.a`, `mx.b`, `mx.jk` (20) `.locaweb.com.br` | não |
  | `@` | TXT | `v=spf1 include:_spf.locaweb.com.br -all` | não (vira `v=spf1 -all`) |
  | `_dmarc` | TXT | `v=DMARC1; p=none;` | não (vira `p=reject`) |
  | `www` | CNAME | `coparaizes.com.br` | não (vira redirecionamento para o apex) |
  | `ftp` | CNAME | `coparaizes.com.br` | não |
  | `mail`, `smtp`, `imap` | CNAME | `pop.coparaizes.com.br` | não |
  | `pop` | CNAME | `mail.ita.locamail.com.br` | não |
  | `webmail` | CNAME | `webmail.ita.locamail.com.br` | não |
  | `autodiscover` | CNAME | `autodiscover.email.locaweb.com.br` | não |

  Sem AAAA, sem CAA e sem TXT de verificação do Google (a verificação é pela meta tag e pelo arquivo, que vieram para o site novo).
- Registro.br: titular Fernando Gatti (contato `FEGAT11`), domínio direto no Registro.br (não pela Locaweb), vence em 18/10/2028. **Sem DNSSEC** (nenhum DS publicado): a troca de nameservers não precisa desligar nada antes. Cancelar a Locaweb não afeta o registro do domínio.
- 15/12/2026: zona criada na Cloudflare (conta Copa Raízes). A importação trouxe também `mobile`, `pda`, `pop3` e dois `_acme-challenge` (validação do certificado da Locaweb), que a consulta pública não tinha mostrado. Decisão: em vez de manter o `A` da Locaweb durante a troca (com proxy, o `.htaccess` antigo arriscava laço de redirecionamento), a zona foi esvaziada e o Worker ligado antes da troca de nameservers. Durante a propagação, quem ainda consulta a Locaweb vê o site antigo e quem já consulta a Cloudflare vê o novo.
- Zona final (5 registros): TXT `@` `v=spf1 -all`; TXT `_dmarc` `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s;`; TXT `*._domainkey` `v=DKIM1; p=` (nenhuma chave DKIM válida); e os domínios personalizados do Worker para `coparaizes.com.br` e `www.coparaizes.com.br` (a Cloudflare aceitou com a zona ainda pendente).
- `www`: serve o mesmo site (não redireciona); o `canonical` de cada página aponta para o endereço sem `www`. Redirecionamento 301 fica opcional, por regra, se o Fernando quiser.
- Nameservers trocados no Registro.br para `sierra.ns.cloudflare.com` e `weston.ns.cloudflare.com`. Em 15/12/2026, 1.1.1.1 e 8.8.8.8 já respondiam com os IPs da Cloudflare; o resolvedor local ainda tinha o `191.252.83.248` em cache.
- Teste direto nos IPs da Cloudflare: `https://` em `/`, `/copa-canelada`, `/taca-buscape` e `/desafio-de-natal` dão 200, `/nao-existe` dá 404, `www` dá 200, `server: cloudflare`, nenhum MX, SPF e DMARC corretos. **Falta**: `http://` respondia 200 sem redirecionar (ligar "Sempre usar HTTPS").
- "Sempre usar HTTPS" ligado. Teste (15/12/2026, nos IPs da Cloudflare): `http://` do apex e do `www` dá 301 para o mesmo caminho em `https://`; `https://` em `/`, nas três copas, `robots.txt` e `sitemap-index.xml` dá 200; `/copa-canelada.html` dá 307 para `/copa-canelada`; `/nao-existe` dá 404; `server: cloudflare`. Certificado `CN=coparaizes.com.br` emitido pela Google Trust Services (renovação automática da Cloudflare). Canonical, sitemap e meta de verificação do Google apontam para `https://coparaizes.com.br`.
- SSL "Full (strict)": não se aplica (o domínio é servido pelo Worker, sem servidor de origem); "Sempre usar HTTPS" é o que importa.
- 15/12/2026: no mesmo dia da troca, o resolvedor da operadora do Fernando ainda devolvia o IP da Locaweb (`191.252.83.248`), onde o HTTPS já falhava (certificado `*.websiteseguro.com`) e o Chrome avisava "não dá suporte a uma conexão segura". É cache de DNS e passa sozinho. Locaweb cancelada no mesmo dia, por decisão do Fernando: quem ainda tiver o IP antigo em cache fica sem site por algumas horas, o que foi aceito.
- Falta: Search Console (verificação e reenvio do sitemap).

