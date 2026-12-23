# Guia técnico do site do DEELT

> Este é o guia para quem mantém o site. A apresentação do projeto está no [README](./README.md).

Site do Departamento de Engenharia Elétrica (DEELT) do ICEA/UFOP, em João Monlevade. O antigo site do COEE foi incorporado: o colegiado agora é a seção *Colegiados › COEE*.

O plano completo (decisões, mapa do site, planilha e pendências) está em **[plan/plan.md](./plan/plan.md)**. Os wireframes estão em `plan/site DEELT.drawio`.

## Rodar localmente

Requisitos: Node.js 22 ou superior (`node -v` para conferir).

**1. Abrir o terminal na pasta do projeto** (PowerShell, no Windows):

```powershell
cd "T:\DOCUMENTS\30 - GITHUB\deelt-website"
```

Se o Node foi instalado com o fnm, ative-o antes, em cada terminal novo:

```powershell
fnm env --shell powershell | Out-String | Invoke-Expression
```

**2. Instalar as dependências** (só na primeira vez ou quando o `package.json` mudar):

```sh
npm install
```

**3. Comandos do dia a dia:**

```sh
npm run dev          # site de desenvolvimento em http://localhost:4321/deelt-website/ (atualiza ao salvar; Ctrl+C para parar)
npm run build        # gera o site final em dist/ (apaga o dist/ anterior)
npm run preview      # serve o dist/ gerado pelo build, para conferir antes de publicar
npm test             # roda os testes automáticos (src/scripts/*.test.js e scripts/*.test.mjs)
```

**4. Antes de fazer commit**, confira que nada quebrou:

```sh
npm test
npm run build
```

Os dois devem terminar sem erro (o build informa quantas páginas gerou). Avisos de tamanho de *chunk* podem ser ignorados.

**Planilha** (ver seção *Planilha* abaixo):

```sh
npm run planilha         # gera de novo planilha/base-deelt.xlsx e os CSV de exemplo (sobrescreve o .xlsx)
npm run planilha:csv     # atualiza os CSV de public/dados/ a partir do .xlsx preenchido
npm run planilha:baixar  # baixa a cópia da planilha do Google para public/dados/copia/
```

## Onde mexer

| Quero mudar… | Arquivo |
|---|---|
| Menu, páginas, o que é estático ou planilha | `src/config/navegacao.js` |
| Endereço, contatos, links do topo/rodapé, acesso rápido, destaque | `src/config/site.js` |
| Chefe, subchefe e secretário(a) | aba `funcoes` da planilha, órgãos `Chefia DEELT` e `Secretaria DEELT` |
| Colegiados (criar um novo, categorias de documentos, regras de TCC, estágio etc.) | `src/config/colegiados.js` |
| Integrantes, reuniões, documentos e atendimento do COEE e do NDE | planilha do colegiado (`planilha/base-coee.xlsx`, ver *Planilha*) |
| Cursos (criar um novo, dados, áreas de atuação, abas) | `src/config/cursos.js`; textos das abas de Engenharia Elétrica e da pós em `src/data/ensino.js` |
| Colunas da planilha do DEELT | `src/config/planilha.js` → depois `npm run planilha` |
| Colunas da planilha dos colegiados | `src/config/planilha-colegiado.js`, e a mesma mudança na planilha |
| Ligar a planilha do Google | DEELT: `googleSheetId` em `src/config/planilha.js`; COEE: `planilha.googleSheetId` em `src/config/colegiados.js` |
| Cores e visual | `src/styles/global.css` |
| Cores e nomes das áreas dos docentes | variáveis `--area-*` em `src/styles/global.css` e nomes em `src/config/areas-docentes.js` |
| Laboratórios (criar um novo, descrição, equipamentos, responsáveis, documentos) | `src/data/laboratorios.js`: um registro por laboratório; com `slug`, as abas são geradas sozinhas (dados fixos até existir aba na planilha) |
| Maquete 3D do campus (blocos, ambientes, tour) | projeto da maquete (`src/dados.js` de lá); depois copie o `dist/icea3d.js` dele para `public/maquete/`. O endereço do arquivo fica em `maquete`, em `src/config/site.js`; o componente é `src/components/Maquete3D.astro` |
| Alternar cards/linhas ou calendário/lista | `src/components/AlternarVisualizacao.astro` + regras `[data-visualizacao="linhas"]` em `global.css` |
| Cards das listas (notícia, pessoa, documento…) | `src/scripts/listas.js` |

## Planilha

São duas, uma por secretaria, e cada informação fica em uma só:

| | DEELT | COEE e NDE |
|---|---|---|
| Abas | `pessoas`, `funcoes`, `turmas`, `monitorias` | `integrantes`, `reunioes`, `documentos`, `atendimento` |
| Arquivo | `planilha/base-deelt.xlsx` | `planilha/base-coee.xlsx` |

### COEE e NDE

- **Enquanto não houver ID do Google**, o site usa `planilha/base-coee.xlsx`: edite, salve, faça commit e push. O `npm run dev` e o build leem o arquivo sozinhos, sem comando extra. Coluna ou aba faltando interrompe o build com o nome do que falta.
- **Para ligar o Google:** suba o `.xlsx` no Drive, abra como Planilha Google, compartilhe como "qualquer pessoa com o link pode ver" e cole o ID em `planilha.googleSheetId`, em `src/config/colegiados.js`. A partir daí o `.xlsx` do repositório deixa de ser usado no site publicado.
- Com o ID, `integrantes`, `documentos` e `atendimento` são copiadas a cada push. Só `reunioes` é lida ao vivo; se o Google não responder, vale a cópia do último deploy.
- Integrante com mandato vencido (`fim`) sai do site sozinho. Se o e-mail dele também estiver na aba `pessoas` do DEELT, o card mostra foto, sala e links.
- `npm run planilha` **não** mexe em `base-coee.xlsx`.

### DEELT

- `planilha/base-deelt.xlsx`: planilha para subir no Google Planilhas.
- `npm run planilha`: gera de novo o .xlsx e os CSV de exemplo (`public/dados/`) a partir do esquema. **Sobrescreve o .xlsx.**
- `npm run planilha:csv`: atualiza os CSV de `public/dados/` com o que foi preenchido no .xlsx, para testar localmente.

No site publicado, todas as abas do DEELT e as fotos de pessoas ativas são copiadas durante o deploy e servidas pelo próprio site. A cópia contém as colunas conhecidas do esquema e é pública; não coloque dados confidenciais na planilha.

A cada push na `main`, o deploy atualiza a cópia das duas planilhas. Para atualizar sem alterar código, no GitHub abra **Actions → Publicar no GitHub Pages → Run workflow**, selecione `main` e execute. Se a planilha ou alguma foto ativa não puder ser baixada, a publicação falha e a versão anterior continua no ar. A cópia faz parte do site publicado, não é um backup histórico no repositório.

No desenvolvimento local (`npm run dev`), as planilhas que têm ID do Google são lidas ao vivo. Para testar a cópia localmente, rode `npm run planilha:baixar` e depois, no PowerShell, `$env:PUBLIC_COPIA_PLANILHA="true"; npm run build`. A cópia gerada em `public/dados/copia/` é ignorada pelo Git.

Na aba `pessoas`, a coluna `foto` aceita um link direto de imagem ou um link de compartilhamento de arquivo do Google Drive. No Drive, permita a visualização por qualquer pessoa com o link. Para a cópia no deploy, as fotos devem ser PNG, JPEG, GIF ou WebP, com até 10 MB.

As colunas `lattes`, `linkedin`, `github` e `site` são opcionais e aceitam URLs completas com `https://` ou `http://`. Quando preenchidas, aparecem como ícones no card. No modelo `.xlsx` anterior, acrescente manualmente as três últimas colunas; modelos gerados novamente já as incluem.

O laboratório de Eletrônica Digital usa a imagem 360° em `src/assets/images/`, servida pelo próprio site. A visita é aberta ao clicar na foto; o link para a imagem panorâmica funciona como alternativa. Por enquanto, coordenador e técnicos do card são alterados em `src/data/laboratorios.js`, não na planilha.

O card também leva às abas do laboratório. Documentos, equipe, calendário semanal e monitoria são **fictícios**, em `src/data/laboratorio-digital-exemplo.js`; não há arquivos, inscrição ou formulário real associado. A grade mostra uma semana ilustrativa, não disponibilidade para reservas. Para substituir a demonstração por dados oficiais ou integrar a planilha, será necessário atualizar esses dados e os respectivos links e fluxos; nenhuma aba da planilha foi criada.

## Notícias e eventos

As antigas abas `noticias` e `eventos` não são mais lidas. Cada publicação agora é um arquivo Markdown em `src/conteudo/noticias/` ou `src/conteudo/eventos/`. Publicações antigas devem ser migradas manualmente; sem arquivos publicados, as listas ficam vazias.

1. Escreva no Google Docs e baixe como Markdown (`.md`). Os metadados podem ser preenchidos em uma tabela de duas colunas no início do documento: nome do campo à esquerda e valor à direita. Também é aceito o cabeçalho YAML dos exemplos abaixo.
2. Preencha datas completas, por exemplo `10/12/2026` ou `2026-12-10`. Troque as informações de exemplo e não remova as linhas das imagens embutidas.
3. No GitHub, abra a pasta correta, clique em **Add file → Upload files**, envie o `.md` e faça commit na `main`. O nome do arquivo deve ser único, com letras, números e hífens, por exemplo `2027-03-semana-eletrica.md`. O endereço da página depende desse nome; evite renomeá-lo depois.
4. O GitHub Actions faz o build e publica automaticamente. Confira o resultado em **Actions → Publicar no GitHub Pages**. Uma publicação com dados obrigatórios inválidos é ignorada, com aviso nos logs, sem impedir as outras; se a cópia da planilha falhar, o deploy falha e a versão anterior continua no ar. Em outra branch, o commit sozinho não publica: é preciso integrar à `main`.

Notícia:

```yaml
---
publicar: "sim"
data: "2026-12-10"
data_expiracao: ""
titulo: "Processo seletivo para tutoria"
resumo: "Inscrições abertas para tutoria."
autor: "Secretaria DEELT"
origem: "DEELT"
destaque: "não"
---
```

Evento:

```yaml
---
publicar: "sim"
titulo: "Semana da Engenharia Elétrica"
data: "2027-03-01"
data_inicio: "2027-03-23"
data_fim: "2027-03-25"
horario: "8h às 18h"
local: "ICEA"
resumo: "Palestras e oficinas."
origem: "DEELT"
link_inscricao: ""
---
```

`publicar`, `titulo`, `origem` e `data` são obrigatórios; em eventos, `data` é a data de publicação e `data_inicio` também é obrigatória. No fim da página do evento aparecem data, horário, local e resumo quando preenchidos. As origens disponíveis são `DEELT` e `COEE`. Para evento de um dia, deixe `data_fim` vazio ou remova a linha. O endereço de inscrição deve ser uma URL completa `https://` ou `http://`. `destaque: "sim"` coloca a notícia no topo. Para retirar uma publicação do site, altere `publicar` para `"não"` e faça commit; o arquivo ainda será visível no repositório público. Eventos terminados passam para **Eventos anteriores** automaticamente no navegador.

Datas aceitas incluem `DD/MM/AAAA`, `AAAA-MM-DD` e `10 de dezembro de 2026`. Datas inexistentes, incompletas ou ambíguas não são adivinhadas: a publicação é ignorada e o arquivo é identificado nos logs. Valores como `Sim`, `SIM`, `não` e `nao` são aceitos em `publicar` e `destaque`. Um destaque ou link de inscrição opcional inválido é ignorado com aviso.

Nas notícias, `data_expiracao` é opcional: em branco, a notícia não expira. Preenchida, a notícia aparece normalmente até o fim dessa data, no horário de Brasília; depois fica visível nas listagens apenas quando se pesquisa por um período que inclua sua data de publicação. A expiração não pode ser anterior à data de publicação. Eventos anteriores também aparecem somente ao pesquisar por período, considerando todos os dias entre o início e o fim. Pesquisar apenas por nome ou origem não inclui publicações antigas. No calendário de eventos, selecionar um dia pesquisa por essa data; navegar entre meses, por si só, não altera os resultados. Notícias expiradas e eventos anteriores continuam com endereço público. `publicar: "não"` retira a publicação do índice e da página gerada, inclusive das buscas.

## Pastas

```
plan/        plano (plan.md) e wireframes (.drawio)
planilha/    planilhas .xlsx (DEELT e COEE) e linhas de exemplo do DEELT
scripts/     geração da planilha e dos CSV
public/dados CSV de exemplo (mesmas colunas da planilha)
src/config/  fontes únicas: site, navegação, colegiados, planilha
src/conteudo/ notícias e eventos em Markdown
src/layouts/ Base (topo/rodapé) e Secao (páginas internas)
src/components/, src/modelos/  blocos e modelos de página reutilizáveis
src/pages/   páginas com conteúdo próprio + rotas geradas
src/scripts/ leitura da planilha, listas e metadados
old/         arquivos que não são mais usados (site antigo do COEE, capturas). Pode ser apagada depois de conferida.
```

## Publicação

Endereço do site no GitHub Pages: [https://deeltufop.github.io/deelt-website/](https://deeltufop.github.io/deelt-website/). A publicação depende de o GitHub Pages estar configurado para usar GitHub Actions.

Publicação via `.github/workflows/deploy.yml` (push na `main`). Ajuste `site` e `base` em `astro.config.mjs` se o endereço definitivo mudar.
