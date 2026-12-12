# Site do DEELT — UFOP / ICEA

Site do Departamento de Engenharia Elétrica (DEELT) do ICEA/UFOP, em João Monlevade. O antigo site do COEE foi incorporado: o colegiado agora é a seção *Colegiados › COEE*.

O plano completo (decisões, mapa do site, planilha e pendências) está em **[plan/plan.md](./plan/plan.md)**. Os wireframes estão em `plan/site DEELT.drawio`.

## Rodar localmente

```sh
npm install
npm run dev          # abre em http://localhost:4321/deelt-website/
npm run build        # gera dist/
npm run preview      # serve o dist/
```

No Windows com fnm: `fnm env --shell powershell | Out-String | Invoke-Expression` antes do `npm run dev`.

## Onde mexer

| Quero mudar… | Arquivo |
|---|---|
| Menu, páginas, o que é estático ou planilha | `src/config/navegacao.js` |
| Endereço, contatos, links do topo/rodapé, acesso rápido, destaque | `src/config/site.js` |
| Colegiados (criar um novo, categorias de documentos) | `src/config/colegiados.js` |
| Colunas da planilha | `src/config/planilha.js` → depois `npm run planilha` |
| Ligar a planilha do Google | `googleSheetId` em `src/config/planilha.js` |
| Cores e visual | `src/styles/global.css` |
| Cores e nomes das áreas dos docentes | variáveis `--area-*` em `src/styles/global.css` e nomes em `src/config/areas-docentes.js` |
| Cards das listas (notícia, pessoa, documento…) | `src/scripts/listas.js` |

## Planilha

- `planilha/base-deelt.xlsx`: planilha para subir no Google Planilhas.
- `npm run planilha`: gera de novo o .xlsx e os CSV de exemplo (`public/dados/`) a partir do esquema. **Sobrescreve o .xlsx.**
- `npm run planilha:csv`: atualiza os CSV de `public/dados/` com o que foi preenchido no .xlsx, para testar localmente.

No site publicado, `noticias`, `eventos` e `reunioes` são lidas ao vivo da planilha, com os CSV de `public/dados/` como fallback. As demais abas e as fotos de pessoas ativas são copiadas durante o deploy e servidas pelo próprio site. A cópia contém as colunas conhecidas do esquema e é pública; não coloque dados confidenciais na planilha.

A cada push na `main`, o deploy atualiza essa cópia. Para atualizar sem alterar código, no GitHub abra **Actions → Publicar no GitHub Pages → Run workflow**, selecione `main` e execute. Se a planilha ou alguma foto ativa não puder ser baixada, a publicação falha e a versão anterior continua no ar. A cópia faz parte do site publicado, não é um backup histórico no repositório.

No desenvolvimento local (`npm run dev`), todas as abas continuam sendo lidas ao vivo. Para testar a cópia localmente, rode `npm run planilha:baixar` e depois, no PowerShell, `$env:PUBLIC_COPIA_PLANILHA="true"; npm run build`. A cópia gerada em `public/dados/copia/` é ignorada pelo Git.

Na aba `pessoas`, a coluna `foto` aceita um link direto de imagem ou um link de compartilhamento de arquivo do Google Drive. No Drive, permita a visualização por qualquer pessoa com o link. Para a cópia no deploy, as fotos devem ser PNG, JPEG, GIF ou WebP, com até 10 MB.

As colunas `lattes`, `linkedin`, `github` e `site` são opcionais e aceitam URLs completas com `https://` ou `http://`. Quando preenchidas, aparecem como ícones no card. No modelo `.xlsx` anterior, acrescente manualmente as três últimas colunas; modelos gerados novamente já as incluem.

Na aba `noticias`, coloque em `docs` o link do Google Docs e compartilhe o documento para visualização por qualquer pessoa com o link. O navegador carrega seu conteúdo sem chave de API; se a leitura falhar, a notícia mostra o resumo e um link para o documento.

## Pastas

```
plan/        plano (plan.md) e wireframes (.drawio)
planilha/    planilha .xlsx e linhas de exemplo
scripts/     geração da planilha e dos CSV
public/dados CSV de exemplo (mesmas colunas da planilha)
src/config/  fontes únicas: site, navegação, colegiados, planilha
src/layouts/ Base (topo/rodapé) e Secao (páginas internas)
src/components/, src/modelos/  blocos e modelos de página reutilizáveis
src/pages/   páginas com conteúdo próprio + rotas geradas
src/scripts/ leitura da planilha, listas, Google Docs
old/         arquivos que não são mais usados (site antigo do COEE, capturas). Pode ser apagada depois de conferida.
```

## Publicação

Endereço do site no GitHub Pages: [https://deeltufop.github.io/deelt-website/](https://deeltufop.github.io/deelt-website/). A publicação depende de o GitHub Pages estar configurado para usar GitHub Actions.

Publicação via `.github/workflows/deploy.yml` (push na `main`). Ajuste `site` e `base` em `astro.config.mjs` se o endereço definitivo mudar.
