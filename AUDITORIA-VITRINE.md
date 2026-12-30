# Auditoria da vitrine — registro datado

Nota de trabalho da frente **Site Builder** para a homologação READ-ONLY do Helianto Validator.
Não é superfície pública: o Pages deste repositório é `legacy` e serve `master/docs` (medido na API),
e `README.md` / `GUARDRAILS.md` respondem **404** no domínio — este arquivo fica fora do ar pelo mesmo motivo.

## 30/12/2026 — retificações do lote `951df39` + `fef06b5`

### 1. Cifra do vendor removido

A mensagem de `951df39` grafa **705.889 B**. Medido nos blobs do pai `f145903` (`git cat-file -s`), o total é **705.884 B** — deriva de 5 B, a mensagem fica como foi e esta linha é a régua que vale:

| caminho removido | bytes |
| --- | --- |
| `docs/assets/vendor/bootstrap/css/bootstrap.min.css` | 232.803 |
| `docs/assets/vendor/bootstrap/js/bootstrap.bundle.min.js` | 80.721 |
| `docs/assets/vendor/bootstrap-icons/bootstrap-icons.min.css` | 85.932 |
| `docs/assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff` | 176.032 |
| `docs/assets/vendor/bootstrap-icons/fonts/bootstrap-icons.woff2` | 130.396 |
| **vendor órfão** | **705.884** |
| `docs/assets/images/favicon.ico` (duplicado, 0 referências) | 2.840 |
| **total removido no commit** | **708.724** |

### 2. Escopo da frase «0 alteração em binário»

A frase das duas mensagens escopa **binário de produto/release e canal de distribuição**: nenhum `.exe`, `.zip`, `.jar`, asset de release, sidecar ou `latest.json` foi tocado (0 caminhos desses tipos nos dois commits). Os commits acrescentam sim **2 ativos binários em `docs/`**:

- `docs/assets/img/og-helianto-1200x630.png` — 44.248 B
- `docs/assets/vendor/fontawesome/webfonts/fa-solid-900.woff2` — 1.304 B

### 3. Premissa retificada: `docs/assets/css/styles.css`

O despacho de registro dizia que o arquivo «permanece por referência de `docs/manual/index.html`». **Não se confirma.** Varredura no repositório inteiro:

- `styles.css` tem **22.551 B / 1.092 linhas** e **0 carregadores** — nenhuma página do repo o lista em `href`/`src` (as 4 da vitrine carregam `caracore-tokens.css`, `caracore-core-typography.css`, `fontawesome/all.min.css`, `portal-style.css`, `evolution-status.css`, `tailwind.css` e `helianto-theme.css`; `docs/manual/index.html` carrega `docsify/vue.css`, `caracore-tokens.css`, `caracore-core-typography.css` e `caracore-institutional-components.css`).
- A única ocorrência da string `styles.css` no repo é **comentário**: `docs/assets/caracore-tokens.css:69` — «Aliases legados (styles.css existente)». O instrumento antigo contou esse comentário como carga; a régua hoje só conta `href`/`src`.
- Ficam também sem carregador `docs/wiki/assets/css/wiki.css` (23.432 B) e `docs/wiki/assets/css/wiki-unified.css` (1.706 B), superfície fora deste lote.

Decisão **R3 do laudo READ-ONLY, 30/12/2026 — limpeza autorizada pelo dono**: os três foram removidos no commit
deste registro (`git rm`, caminho por caminho) — **47.689 B** fora da cerca (`styles.css` 22.551 + `wiki.css`
23.432 + `wiki-unified.css` 1.706). Consequências medidas depois da remoção: 0 referência residual em `docs/`,
`README.md`, `Caddyfile`, `nginx.conf`, `docker-compose.prod.yml`, `docs/robots.txt`, `docs/manifest.webmanifest`
e `docs/sitemap.xml`; sobrou só o comentário de `docs/assets/caracore-tokens.css:69`, que é prosa de histórico e
não carga; os dois diretórios que ficaram vazios (`docs/wiki/assets/css`, `docs/assets/images`) foram retirados
do disco — o git não rastreia diretório, então um clone limpo já não os tinha. **Achado nomeado, fora deste
lote:** `docs/wiki/index.html` e `docs/wiki/projeto-helianto.html` não carregam **nenhum** stylesheet (só o
`canonical` para `wiki.caracore.com.br/projeto-helianto.html`) e `docs/wiki/assets/js/wiki.js` não injeta CSS —
eram páginas sem pele antes e continuam sem; isso é dívida da wiki, não do corte.

**R1 (30/12/2026):** histórico **não** reescrito — nenhum `--amend` foi aplicado, as três mensagens ficam como
foram gravadas e a régua que vale para a cifra do vendor é a tabela do §1 acima.

### 4. Classe fóssil `breadcrumb` (sai no commit deste registro)

As 4 páginas carregavam `class="breadcrumb …"`, copiada do molde do PDV. A regra `.breadcrumb` só existia no `docs/assets/css/styles.css`, que nenhuma página carregava (e que R3 removeu), então o token não pintava nada. Mesmo instrumento no doador: `caracore-pdv-rust-releases/docs/index.html:33` traz o mesmo token e o doador **não tem** `styles.css` — é fóssil dele também, não regressão desta casa. O token sai das 4 páginas no mesmo commit desta
nota; o visual não muda (a trilha já era composta pelas utilidades).

### 5. Instrumentos retificados antes de fechar

- O censo de classes conferia contra a **união** dos CSS do repo (12 arquivos na época do lote, **9** depois do corte R3); hoje confere contra a **cadeia que a página carrega** (`href` resolvido + `<style>` inline). Foi assim que a classe morta apareceu: 4 ocorrências → 0. Variante de breakpoint/hover é tratada à parte: **0** classes com variante sem seletor (no-op).
- A isenção de alvo de toque era por nome de classe (`.breadcrumb`); hoje é estrutural — `display: inline` com irmão de texto na mesma linha, ou link dentro de `<p>`, ou `<li>` com conteúdo misto. **Controle positivo:** forçar os links da trilha a `display:block` a 390 px devolve exatamente **2** alvos abaixo de 44 px; sem o plantio, 0.
- Régua de ausência com controle positivo no mesmo instrumento: o doador PDV, na mesma régua, dá **32** alvos abaixo do piso e **2** ofensores de overflow; a vitrine fecha **0/0**.

### 6. Exceções nomeadas (não são defeitos silenciosos)

1. `og-helianto-1200x630.png` e `fa-solid-900.woff2`: binários — CR no meio são bytes de dados e não há LF final. `docs/assets/vendor/tailwind.css`: cópia de paridade byte com o doador, sem LF final (trocar o byte quebraria a paridade).
2. Links de prosa (frase, trilha institucional, linha legal do rodapé) ficam fora do piso de 44 px pela exceção *inline* da WCAG 2.5.8, contados à parte do zero de controles discretos.
3. `docs/feedback/index.html` está fora do `sitemap.xml`: o `canonical` dele (`:9`) aponta para `canal-feedback.html`, que também é o canonical de `docs/canal-feedback.html:9`. Os **4** itens do mapa (`/`, `download.html`, `canal-feedback.html`, `manual/index.html`) estão com `lastmod` **2026-12-30** e os 4 resolvem em arquivo existente.
4. ~~`docs/assets/css/styles.css`, `docs/wiki/assets/css/wiki.css` e `wiki-unified.css`: órfãos medidos, mantidos por decisão pendente do dono (§3).~~ **Fechado em R3 (30/12/2026):** os três saíram do repo (§3), então a exceção deixa de existir; o registro anterior fica riscado, não apagado.

### 7. Estado e como re-medir

Commits locais sobre `f145903`, **0 atras × 4 frente**, **0 etiquetas** local e remoto, **sem push** — a página publicada ainda é o blob do pai (`/` servido = 20.062 B `1a3912ee35a7` == `f145903:docs/index.html`). Check-out curto do Helianto Validator: `git log --oneline f145903..HEAD` dá os quatro commits e a árvore fica limpa (`git status --short` vazio).

```
git -C /d/onedrive/dev/caracore-helianto-releases status --short
git -C /d/onedrive/dev/caracore-helianto-releases log --oneline f145903..HEAD
git -C /d/onedrive/dev/caracore-helianto-releases show --check --format='%h %s' HEAD
grep -rn '30/12/2029' docs/ README.md | wc -l      # esperado 0
grep -rc '29/12/2029' README.md docs/index.html    # datas do GA
git cat-file -p HEAD | LC_ALL=C grep -c '[^ -~\t]' # objeto do commit: esperado 0
```

Instrumentos (fora do repo, em `D:\tmp\hel\`): `verifica.py` (classes, glifos, links, invariantes, datas),
`alcance_css.py` (cadeia de CSS por página), `classes_final.py` (classe morta × variante),
`render.js` (Chromium 4 páginas × 390/768/1280: overflow, ofensores, glifo, alvo de toque, console, rede,
menu mobile, contagem regressiva) e `contraste_render.js` (contraste pintado × fundo efetivo).
Todos aceitam plantio de controle positivo; os números deste registro foram re-medidos no estado commitado.
