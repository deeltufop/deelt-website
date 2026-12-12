# Plano do site do DEELT

Versão em texto do `site DEELT.drawio` (os wireframes continuam no Draw.io), com as decisões tomadas até 12/12/2026.
Itens marcados **[EM CONSTRUÇÃO]** ainda não foram discutidos ou decididos. No site, eles aparecem com uma faixa amarela "Em construção".

---

## 1. Decisões tomadas

1. **Um site só, o do DEELT.** O site do COEE deixa de existir. O conteúdo do COEE (TCC, estágio, reuniões, integrantes, NDE…) passa a ser uma seção de *Colegiados*.
2. **DRY e modular.** Cada informação e cada elemento visual é definido em um lugar só. Quando muda ali, muda no site inteiro (seção 4).
3. **Primeiro o site, depois a planilha.** O esquema da planilha nasceu das páginas. Por enquanto, os dados são exemplos locais (`public/dados/*.csv`). Quando a planilha do Google existir, basta trocar a fonte, sem mexer em nenhuma página.
4. **A planilha é o índice e o Google Docs é o corpo do texto.**
   - Notícias e eventos: a planilha guarda título, data, autor, origem, destaque, se é para publicar e o link do Docs. O Docs guarda o texto, a formatação e as imagens.
   - Perfis das pessoas e suas classificações (técnico, docente, colegiado, NDE…) também ficam na planilha.
5. **Dados dinâmicos e cópias.** Notícias, eventos e reuniões são lidos ao vivo; as demais abas e fotos são copiadas no deploy. Alterações nessas cópias exigem novo deploy, inclusive pelo acionamento manual do workflow.
6. **Base técnica:** Astro (site estático) publicado no GitHub Pages. Partes do site do COEE foram reaproveitadas, como os cards de pessoas, o calendário de reuniões e o visual.

---

## 2. Mapa do site

Legenda das fontes: **E** = estático (muda com deploy) · **P** = planilha · **D** = planilha + Google Docs.

| Menu | Subpáginas | Fonte |
|---|---|---|
| Início | Destaque, carrossel, notícias, eventos, acesso rápido | E + P |
| Departamento | História **E** · Técnicos **P** · Docentes **P** · Infraestrutura **E** | |
| Ensino | Graduação **E** · Pós-graduação **E** [EM CONSTRUÇÃO] | |
| Pesquisa | Iniciação científica **P** · Grupos de pesquisa **P** · Publicações **P** · Laboratórios **E** | |
| Extensão | Editais **P** · Projetos **P** · Links **P** | |
| Colegiados | COEE → Notícias **D** · Documentos **P** · Integrantes **P** · Reuniões **P** · Formulários **P** | |
| Comunicação | Notícias **D** · Eventos **P/D** | |
| Contatos | Secretaria, endereço, mapa, chefia **E + P** | |

- **Colegiados:** todos usam a mesma rota e o mesmo modelo, `/colegiados/<sigla>/<seção>/`. Para criar um colegiado, basta acrescentar um registro em `src/config/colegiados.js`.
- **CO_1…CO_4** do Draw.io são os demais colegiados. [EM CONSTRUÇÃO: quais são?]
- **Notícias de Comunicação e do COEE** vêm da mesma aba da planilha e são filtradas pela coluna `origem`.
- **NDE:** aparece em *COEE › Integrantes*, como segundo grupo (órgão `NDE` na aba `funcoes`).

### Páginas (como no Draw.io)

- **Início:**
  - Barra UFOP (Minha UFOP, Meu ICEA), banner com o logo e menu.
  - Destaque à esquerda e carrossel de fotos à direita.
  - Notícias e Eventos lado a lado.
  - Acesso rápido: **um bloco só**. O Draw.io tinha dois, os três cards e a grade de links, e eles foram unidos.
- **Páginas internas:** breadcrumb, menu lateral da seção e título. Nos colegiados, há também abas (Notícias, Documentos, Integrantes, Reuniões, Formulários).
- **Notícias:** lista com busca e filtro de origem. Cada notícia tem uma página própria, `/comunicacao/noticia/?id=<data>-<titulo>`, com data, autor e o corpo vindo do Docs.
- **Departamento › Técnicos/Docentes:** cards de pessoa (o mesmo card do colegiado).
- **Infraestrutura:** cards de laboratório com foto, sala, coordenador e técnico, mais o link opcional de foto 360°.
- **Colegiado › Documentos:** sanfona por categoria, cada uma com texto de orientação e os documentos da planilha:
  - TCC (ELT598 e ATV600)
  - Estágio
  - Extensão (ATV300)
  - Atividades extracurriculares (ATV075)
  - Aproveitamento de estudos
  - Concessão de ênfase
- **Colegiado › Reuniões:** calendário mensal com pauta e ata de cada reunião.
- **Colegiado › Formulários:** os mesmos registros de Documentos, filtrados por `tipo = Formulário`.
- **Rodapé:** Localização, Contato, Links úteis, Sugestões.

---

## 3. Planilha "Base DEELT"

- **Arquivo para subir no Google:** `planilha/base-deelt.xlsx`. Ele tem uma aba LEIA-ME, notas nos cabeçalhos, listas suspensas e linhas de exemplo.
- **Regras:**
  - O site lê as colunas **pelo nome**. A ordem pode mudar, o nome não.
  - Linhas sem os campos obrigatórios (cabeçalho em vinho, negrito) são ignoradas.
  - Linhas com `publicar = não` ou `ativo = não` são ignoradas.
  - Listas suspensas evitam variações como "Coee", "COEE " etc.
- **Esquema (fonte única):** `src/config/planilha.js`. O mesmo arquivo gera o .xlsx, os CSV de exemplo e a validação feita pelo site.

| Aba | Colunas | Observações |
|---|---|---|
| `noticias` | publicar*, data*, titulo*, resumo, autor, origem*, destaque, docs | `destaque = sim` fixa a notícia no topo. O corpo vem do Docs |
| `eventos` | publicar*, titulo*, data_inicio*, data_fim, horario, local, resumo, origem*, link_inscricao, docs | Próximos primeiro, depois os passados. `docs` é opcional |
| `pessoas` | id*, nome*, vinculo*, cargo, area, email, sala, lattes, linkedin, github, site, foto, ativo* | Um registro por pessoa. id sugerido: e-mail |
| `funcoes` | pessoa*, orgao*, funcao*, inicio, fim | Uma linha por participação. Quando `fim` passa, a pessoa sai da página e o histórico fica |
| `documentos` | publicar*, origem*, tipo*, categoria, titulo*, descricao, link*, acesso, data | `categoria` = nome de uma categoria da página Documentos |
| `reunioes` | orgao*, data*, hora, titulo*, local, pauta, ata | Alimenta o calendário |
| `catalogo` | publicar*, secao*, titulo*, descricao, responsavel, ano, prazo, link | [EM CONSTRUÇÃO] Proposta para IC, grupos, publicações, editais, projetos e links |

\* obrigatória

**Ligar a planilha real:**
1. Subir o .xlsx no Google Drive e abrir como Planilha Google.
2. Compartilhar como "qualquer pessoa com o link pode ver".
3. Copiar o ID (o trecho entre `/d/` e `/edit` do endereço) para `googleSheetId` em `src/config/planilha.js`.

---

## 4. Arquitetura (onde cada coisa é definida)

| O quê | Arquivo | Alimenta |
|---|---|---|
| Mapa do site | `src/config/navegacao.js` | Menu do topo, submenus, menu lateral, breadcrumb, menu do celular, páginas geradas por modelo |
| Dados institucionais | `src/config/site.js` | Cabeçalho, rodapé, Contatos, acesso rápido, destaque, carrossel |
| Colegiados | `src/config/colegiados.js` | Todas as páginas `/colegiados/...`, as abas, as categorias de documentos e as listas "origem"/"órgão" da planilha |
| Esquema da planilha | `src/config/planilha.js` | .xlsx, CSV de exemplo e validação no navegador |
| Conteúdo estático | `src/data/` | Graduação, laboratórios |
| Visual | `src/styles/global.css` | Todas as páginas (cores no `:root`) |

**Componentes reutilizáveis**

| Componente | Função |
|---|---|
| `layouts/Base.astro` | Topo, menu e rodapé de todas as páginas |
| `layouts/Secao.astro` | Breadcrumb, menu lateral, abas, título e faixa "Em construção" |
| `components/ListaPlanilha.astro` + `scripts/listas.js` | Qualquer lista da planilha: notícias, eventos, pessoas, integrantes, documentos, catálogo. Um só lugar define cada card |
| `components/CalendarioReunioes.astro` | Calendário de reuniões |
| `components/AcessoRapido.astro`, `components/EmConstrucao.astro` | Bloco de acesso rápido e faixa "Em construção" |
| `modelos/*.astro` | Modelos de página: pessoas, catálogo, laboratórios, em construção |
| `pages/[...caminho].astro` | Gera as páginas que usam modelo, a partir do mapa do site |
| `pages/colegiados/[colegiado]/[...secao].astro` | Gera as páginas de todos os colegiados |

**Leitura dos dados** (`src/scripts/planilha.js`):
- Com `googleSheetId` vazio, o site lê `public/dados/<aba>.csv`.
- Com o ID preenchido, lê `docs.google.com/spreadsheets/d/<id>/gviz/tq?tqx=out:csv&sheet=<aba>`.
- No deploy, `pessoas`, `funcoes`, `documentos` e `catalogo` usam a cópia gerada em `public/dados/copia/`, incluindo as fotos das pessoas ativas; notícias, eventos e reuniões continuam ao vivo.

---

## 5. Notícias com Google Docs

Fluxo:
1. A secretária escreve a notícia num Google Docs (com texto, negrito, sublinhado e imagens) e compartilha como "qualquer pessoa com o link".
2. Ela acrescenta uma linha na aba `noticias` com o link do Docs.
3. O visitante abre a notícia. O navegador baixa o HTML público do Docs, sem chave de API, e o converte para o estilo do site (`src/scripts/docs.js`), preservando formatação básica, listas, links, tabelas e imagens.

Se o documento não puder ser carregado, a página mostra o resumo e um link para ele. O acesso depende de o documento estar compartilhado para visualização por qualquer pessoa com o link e de o Google continuar permitindo a exportação no navegador.

Falta decidir ou validar:
- [ ] Validar a apresentação de diferentes documentos e formatos de imagem ao longo do tempo.
- [ ] Miniatura na lista de notícias = primeira imagem do Docs? Hoje a lista não tem imagem, porque buscar o Docs de cada card pesa.
- [ ] Tempo de carregamento e cache.
- [ ] Plano B, se o Docs não funcionar bem: coluna `texto` em Markdown na planilha e imagens por link.

---

## 6. Pendências e conferências

**Conteúdo e dados**
- [ ] Quais são os colegiados CO_1…CO_4?
- [ ] E-mail, telefone, horário e sala da secretaria do DEELT (`src/config/site.js`).
- [ ] Links de "Minha UFOP", "Meu ICEA", Manual do aluno, Bolsas e auxílios, Moodle e Portal do aluno.
- [ ] Link do formulário de sugestões do rodapé.
- [ ] O que vai no **Destaque** do Início (no Draw.io era o banner "Tecnólogos", só uma referência) e as fotos do carrossel.
- [ ] Texto da História do departamento.
- [ ] Laboratórios: lista real, salas, responsáveis, fotos e onde hospedar a foto 360° (Momento360?).
- [ ] Pós-graduação: conteúdo.

**Códigos e normas**
- [ ] Atividades extracurriculares: ATV075 (plano) ou ATV100 (site antigo do COEE)?
- [ ] Código do Estágio (ATVXXX no plano).
- [ ] Confirmar TCC = ELT598 e ATV600.
- [ ] Aproveitamento de estudos e Concessão de ênfase vieram do site antigo e não estavam no plano. Ficam?

**Planilha**
- [ ] Aba `catalogo`: validar as colunas propostas (IC, grupos, publicações, editais, projetos, links), ou separar em abas próprias.
- [ ] Fotos das pessoas: pasta pública no Drive? É preciso converter o link do Drive em link direto de imagem.

**Publicação**
- [x] Endereço previsto: [deeltufop/deelt-website](https://github.com/deeltufop/deelt-website), https://deeltufop.github.io/deelt-website/.
- [ ] Quem mantém a planilha e quem tem acesso de edição.

**Referências do Draw.io que não vão para o site:** rodapé do DECSI (e-mail, telefone, "Visão Jr."), ata da Eng. de Computação, banner "Tecnólogos" e rodapé da UTFPR. São só referências visuais.

---

## 7. Ordem de construção

1. ~~Base modular: projeto COEE → DEELT, mapa do site, layouts, dados institucionais.~~ ✔
2. ~~Planilha (.xlsx) e leitura no navegador com dados de exemplo.~~ ✔
3. ~~Páginas dos wireframes: Início, Notícias, Departamento, Colegiados (COEE migrado).~~ ✔
4. Ensino, Pesquisa, Extensão, Contatos: estrutura pronta, conteúdo [EM CONSTRUÇÃO].
5. Notícias via Google Docs: validar a exportação pública com documentos reais.
6. Subir a planilha real e ligar o `googleSheetId`.
7. Preencher as pendências da seção 6 e publicar no endereço definitivo.
