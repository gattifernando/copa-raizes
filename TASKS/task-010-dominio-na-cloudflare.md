# 🧩 Task 010 — Domínio na Cloudflare e saída da Locaweb

- Status: pending
- Type: chore
- Assignee: fernando-gatti
- Group: fase-3-implantacao
- Difficulty: 1

## Description
Hoje o `coparaizes.com.br` usa os nameservers da Locaweb (`ns1..3.locaweb.com.br`), o A aponta para `191.252.83.248` e há MX da Locaweb (`mx.core.locaweb.com.br`, `mx.a`, `mx.b`, `mx.jk`). Para ligar o domínio ao Worker, a zona passa para a Cloudflare. O e-mail do domínio não é usado e fica para trás; depois da troca, a Locaweb é cancelada inteira.

## Tasks
- [ ] Anotar todos os registros atuais na Locaweb (A, CNAME `www`, MX, TXT, verificação do Google), para referência
- [ ] Adicionar a zona `coparaizes.com.br` na Cloudflare; **não** levar os MX nem registros de e-mail da Locaweb (SPF/DKIM/autodiscover) e apagar o que a importação trouxer deles
- [ ] Manter TXT de verificação do Google, se houver
- [ ] Opcional: TXT `v=spf1 -all` e `_dmarc` com `p=reject`, para ninguém mandar e-mail falso em nome do domínio
- [ ] Trocar os nameservers no Registro.br para os da Cloudflare
- [ ] Custom domain do Worker: `coparaizes.com.br` e `www.coparaizes.com.br` (www → apex com redirecionamento 301)
- [ ] SSL "Full (strict)" e "Always Use HTTPS"
- [ ] Testar: `http://`, `https://`, `www`, os três endereços das copas e um endereço inexistente (404)
- [ ] Search Console: confirmar que a verificação continua e reenviar o sitemap
- [ ] Depois de alguns dias estável: cancelar a hospedagem da Locaweb (site e e-mail)

## Notes
- Depende de: task-009
- Decisão (14/12/2026): o e-mail `@coparaizes.com.br` não é usado e é descartado.
- A propagação dos nameservers do `.com.br` costuma ser rápida, mas pode levar horas; fazer fora de data de evento.
- Critério de aceite: `coparaizes.com.br` servido pela Cloudflare (cabeçalho `server: cloudflare`), HTTPS em todos os endereços, nenhum MX na zona e a Locaweb cancelada.
