# Plano do site do DEELT

Versão em texto do `site DEELT.drawio` (os wireframes continuam no Draw.io), com as decisões tomadas até 12/12/2026. A **seção 8** registra a rodada de 20/12/2026 (conteúdo estático e ajustes de design) e é por onde retomar.
Itens marcados **[EM CONSTRUÇÃO]** ainda não foram discutidos ou decididos. No site, eles aparecem com uma faixa amarela "Em construção".

---

## 1. Decisões tomadas

1. **Um site só, o do DEELT.** O site do COEE deixa de existir. O conteúdo do COEE (TCC, estágio, reuniões, integrantes, NDE…) passa a ser uma seção de *Colegiados*.
2. **DRY e modular.** Cada informação e cada elemento visual é definido em um lugar só. Quando muda ali, muda no site inteiro (seção 4).
3. **Primeiro o site, depois a planilha.** O esquema da planilha nasceu das páginas. Por enquanto, os dados são exemplos locais (`public/dados/*.csv`). Quando a planilha do Google existir, basta trocar a fonte, sem mexer em nenhuma página.
4. **Notícias e eventos em Markdown.** O Docs é usado para redigir e exportar o arquivo; o repositório armazena texto, imagens embutidas e metadados. As antigas abas `noticias` e `eventos` não são mais lidas. Perfis e classificações permanecem na planilha.
5. **Dados dinâmicos e cópias.** Reuniões são lidas ao vivo; as demais abas e fotos são copiadas no deploy. Mudanças na cópia ou nos arquivos Markdown exigem novo deploy, inclusive pelo acionamento manual do workflow.
6. **Base técnica:** Astro (site estático) publicado no GitHub Pages. Partes do site do COEE foram reaproveitadas, como os cards de pessoas, o calendário de reuniões e o visual.

---

## 2. Mapa do site

Legenda das fontes: **E** = estático (muda com deploy) · **P** = planilha · **M** = Markdown.

| Menu | Subpáginas | Fonte |
|---|---|---|
| Início | Destaque, carrossel, notícias, eventos, acesso rápido | E + P |
| Departamento | História **E** · Chefia e secretaria **P** · Técnicos **P** · Docentes **P** · Infraestrutura **E** | |
| Ensino | Graduação **E** · Pós-graduação **E** [EM CONSTRUÇÃO] | |
| Pesquisa | Iniciação científica **P** · Grupos de pesquisa **P** · Publicações **P** · Laboratórios **E** | |
| Extensão | Editais **P** · Projetos **P** · Links **P** | |
| Colegiados | COEE → Notícias **M** · Documentos **P** · Integrantes **P** · Reuniões **P** · Formulários **P** | |
| Comunicação | Notícias **M** · Eventos **M** | |
| Contatos | Secretaria, endereço, mapa, chefia **E + P** | |
| Área do Aluno | Aperfeiçoando a aprendizagem · Apoio psicológico · Assistência estudantil (PRACE/NACE) · Orientação acadêmica · Monitorias e tutorias · Aplicativos e sites sugeridos **E** (decisão de 21/12, seção 8.2) | |

- **Colegiados:** todos usam a mesma rota e o mesmo modelo, `/colegiados/<sigla>/<seção>/`. Para criar um colegiado, basta acrescentar um registro em `src/config/colegiados.js`.
- **CO_1…CO_4** do Draw.io são os colegiados dos cursos tecnólogos (um por curso). Ver seção 8.
- **Notícias de Comunicação e do COEE** vêm dos mesmos arquivos Markdown e são filtradas pelo campo `origem`.
- **NDE:** aparece em *COEE › Integrantes*, como segundo grupo (órgão `NDE` na aba `funcoes`).

### Páginas (como no Draw.io)

- **Início:**
  - Barra UFOP (Minha UFOP, Meu ICEA), banner com o logo e menu.
  - Destaque à esquerda e carrossel de fotos à direita.
  - Notícias e Eventos lado a lado.
  - Acesso rápido: **um bloco só**. O Draw.io tinha dois, os três cards e a grade de links, e eles foram unidos.
- **Páginas internas:** breadcrumb, menu lateral da seção e título. Nos colegiados, há também abas (Notícias, Documentos, Integrantes, Reuniões, Formulários).
- **Notícias:** lista com busca e filtro de origem. Cada notícia tem uma página própria, `/comunicacao/noticias/<nome-do-arquivo>/`, com data, autor e corpo do Markdown.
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
| `components/ListaPlanilha.astro` + `scripts/listas.js` | Listas de notícias e eventos em Markdown e listas de pessoas, integrantes, documentos e catálogo da planilha |
| `components/CalendarioReunioes.astro` | Calendário de reuniões |
| `components/AcessoRapido.astro`, `components/EmConstrucao.astro` | Bloco de acesso rápido e faixa "Em construção" |
| `modelos/*.astro` | Modelos de página: pessoas, catálogo, laboratórios, em construção |
| `pages/[...caminho].astro` | Gera as páginas que usam modelo, a partir do mapa do site |
| `pages/colegiados/[colegiado]/[...secao].astro` | Gera as páginas de todos os colegiados |

**Leitura dos dados** (`src/scripts/planilha.js`):
- Com `googleSheetId` vazio, o site lê `public/dados/<aba>.csv`.
- Com o ID preenchido, lê `docs.google.com/spreadsheets/d/<id>/gviz/tq?tqx=out:csv&sheet=<aba>`.
- No deploy, `pessoas`, `funcoes`, `documentos` e `catalogo` usam a cópia gerada em `public/dados/copia/`, incluindo as fotos das pessoas ativas; reuniões continuam ao vivo.

---

## 5. Notícias e eventos em Markdown

O Google Docs serve para redação e exportação. A secretaria acrescenta o cabeçalho e envia o Markdown ao GitHub; o Astro gera as páginas no deploy. O guia técnico (`CONTRIBUTING.md`) contém os cabeçalhos, exemplos e instruções. Imagens embutidas no Markdown são mantidas. Eventos antigos passam automaticamente para a seção de anteriores.

---

## 6. Pendências e conferências

**Conteúdo e dados**
- [x] CO_1…CO_4 = colegiados dos tecnólogos (seção 8). Faltam siglas e nomes oficiais.
- [ ] E-mail, telefone, horário e sala da secretaria do DEELT (`src/config/site.js`).
- [x] Links de "Minha UFOP" (minha.ufop.br), "Meu ICEA" (login.icea.ufop.br) e Portal do aluno (21/12).
- [ ] Links de Manual do aluno, Bolsas e auxílios e Moodle.
- [x] Menu do celular com "+" para abrir cada submenu, como no DECSI (21/12).
- [ ] Link do formulário de sugestões do rodapé.
- [ ] O que vai no **Destaque** do Início (no Draw.io era o banner "Tecnólogos", só uma referência) e as fotos do carrossel.
- [ ] Texto da História do departamento.
- [ ] Laboratórios: lista real, salas, responsáveis, fotos e onde hospedar a foto 360° (Momento360?).
- [ ] Pós-graduação: texto curto + link do PPGEE (seção 8).

**Códigos e normas**
- [ ] Atividades extracurriculares: o PPC 2023 diz **ATV100** (75 h). Corrigir em `colegiados.js` quando integrar.
- [ ] Código do Estágio: o PPC 2023 diz **ATV500** (160 h, após 1.800 h).
- [ ] TCC: o PPC 2023 diz **ELT111** (30 h) + **ATV600** (35 h), não ELT598.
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
5. Notícias e eventos via Markdown: migrar as publicações desejadas da planilha antiga.
6. Subir a planilha real e ligar o `googleSheetId`.
7. Preencher as pendências da seção 6 e publicar no endereço definitivo.

---

## 8. Rodada de 20/12/2026 — conteúdo estático e ajustes de design

Objetivo: tirar os placeholders das páginas estáticas, usando o texto dos sites antigos ([siteCoee](https://thainanst.github.io/siteCoee/paginas/inicio.html) e [deelt.ufop.br](https://deelt.ufop.br/)) como base. Thainan atualiza os dados depois; as pessoas revisam.

### 8.1 Princípios desta rodada

- **Uma fonte de verdade: o repositório.** Não haverá documentos de texto paralelos. A revisão é feita no site (GitHub Pages ou `npm run dev`). Se algum revisor precisar de um arquivo para comentar, gera-se um PDF/Doc *a partir do site*, descartável.
- **Tom:** formal, institucional, terceira pessoa, enxuto. Elementos visuais (ex.: linha do tempo) são bem-vindos, sempre com as cores e fontes do `global.css`.
- **Dado não confirmado** fica escrito, com a faixa "Em construção" dizendo o que conferir.
- **Não quebrar o que funciona:** mudanças pequenas, uma etapa por vez, cada etapa funcionando sozinha.

### 8.2 Decisões

**Laboratórios** (Departamento › Infraestrutura e Pesquisa › Laboratórios)
- **Todos** os laboratórios seguem o modelo do Lab de Eletrônica Digital: card + abas (Normas e funcionamento, Equipe, Calendário e turmas, Monitoria). Hoje só o Digital tem abas, com dados fictícios em `src/data/laboratorio-digital-exemplo.js`.
- Generalizar: as abas passam a ser geradas para cada laboratório a partir de um registro (mesmo padrão DRY de `colegiados.js`), sem copiar páginas.
- Dados que mudam (coordenador, técnicos) virão da **planilha**. Documentos (normas etc.) entram como **links**. A sincronia com a planilha é feita por Thainan *depois* que o design estiver pronto; até lá, os dados ficam em `src/data/laboratorios.js`.
- Conteúdo inicial: laboratórios e descrições da [página de infraestrutura do siteCoee](https://thainanst.github.io/siteCoee/paginas/infraestrutura-23599d9846.html) (Sistemas Elétricos Industriais, Controle e Automação, Radiofrequência, Sistemas de Telecomunicações…) e as fotos/nomes de deelt.ufop.br (Máquinas, Telecom).

**Visualização em cards ou linhas**
- Laboratórios, Técnicos e Docentes ganham um alternador **Cards / Linhas** (lista compacta). Um único componente/estilo serve às três páginas.

**Ensino › Graduação** (segue deelt.ufop.br e o wireframe "Ensino" do Draw.io)
- Menu lateral: Graduação › **Engenharia Elétrica** e **Tecnólogos**; **Pós-graduação** (no wireframe aparece como "Pesquisa", mas é o link da pós).
- **Engenharia Elétrica** tem abas: **Disciplinas e ênfase**, **Avaliação do curso**, **Bolsas na graduação**, **FAQs**.
- **Tecnólogos:** uma página por curso, como em deelt.ufop.br, **sem abas por enquanto** (ainda não há avaliação do curso). Cada página traz seções corridas: apresentação, PPC, matriz curricular, áreas de atuação etc. Referência de organização: página de curso do DECSI (Objetivos, Avaliações e reconhecimento, Estrutura e grade curricular, Áreas de atuação; menu lateral com Estágios, Grade curricular e NDE). Quando houver conteúdo, o mesmo registro do curso pode ganhar abas.
- **Curso × colegiado (decisão de 21/12):** a página do curso é para **conhecer** o curso; o colegiado é onde o aluno vai quando tem um problema. Por isso, **toda informação técnica (TCC, estágio, extensão, atividades, aproveitamento, ênfase, formulários, prazos) fica só no colegiado**. A página do curso fala desses assuntos de forma breve e abrangente e, para o detalhe, leva ao colegiado (ex.: "Como funciona o estágio → COEE › Documentos › Estágio").
- **Visão geral do curso** (inspirada no DECSI): objetivos, ano de criação, vagas, duração, requisitos para se formar (disciplinas, estágio, TCC, atividades), avaliações (Enade, Guia do Estudante), áreas de atuação e vídeo institucional, se houver.
- **FAQs:** rascunho a partir das dúvidas recorrentes do COEE (TCC, estágio, ênfase, aproveitamento, atividades extracurriculares, extensão), com ideias de organização do site do DECSI. Formato: sanfona (perguntas abertas uma a uma), em arquivo de dados.
- Proposta DRY: um registro por curso (ex.: `src/config/cursos.js`) gera as páginas e as abas, como em `colegiados.js`. O mesmo registro alimenta o bloco "Cursos" do Início e liga cada curso ao seu colegiado.
- **Matriz curricular:** [matriz interativa](https://deeltufop.github.io/matriz_curricular_ee/). Por enquanto, link na aba "Disciplinas e ênfase"; integração (iframe ou componente) decidida depois.
- Tecnólogos (os "novos cursos" do DEELT): Automação Industrial, Eletrônica Industrial, Eletrotécnica Industrial e Energias Renováveis. Texto inicial a partir de deelt.ufop.br.

**Ensino › Pós-graduação**
- Um ou dois parágrafos sobre o PPGEE e o link para https://ppgee.ufop.br/.

**Colegiados**
- Um colegiado por curso: COEE + um para cada tecnólogo (CO_1…CO_4). Basta acrescentar registros em `colegiados.js` quando houver siglas e nomes.
- Os textos de orientação de Documentos já estão como Thainan quer; o que ainda é placeholder será integrado por ele depois. **Fora do escopo desta rodada**, exceto o parágrafo do NDE.
- **NDE:** continua dentro de cada colegiado, em *Integrantes* (segundo grupo). Acrescentar um parágrafo "O que é o NDE" acima da lista. Sem página própria.

**Início** (no estilo do [DECSI](https://decsi.ufop.br/))
- Blocos: banner/anúncios, notícias, eventos, acesso rápido, cursos, colegiados, pesquisa e extensão.
- O banner começa anunciando os **cursos tecnólogos**.
- É mudança de layout, não só de texto: etapa própria (8.3).

**Área do Aluno** (decisão de 21/12, como no [DECSI](https://decsi.ufop.br/area-aluno))
- **Último item do menu superior**, depois de Contatos, presente em todas as páginas.
- Subpáginas: Aperfeiçoando a aprendizagem, Apoio psicológico, Assistência estudantil (PRACE/NACE), Orientação acadêmica, Monitorias e tutorias, Aplicativos e sites sugeridos.
- **É um índice, não uma fonte (decisão de 21/12).** Cada informação mora num lugar só; a Área do Aluno reúne **links** para onde ela já está: colegiado (TCC, estágio, formulários, prazos), página do curso, abas de Monitoria dos laboratórios, sites da UFOP (PRACE/NACE, Prograd) etc. Nada é reescrito nela.
- Só fica escrito na própria Área do Aluno o que não tem outro lugar no site (ex.: dicas de estudo, aplicativos e sites sugeridos); nesse caso ela é a fonte única e as outras páginas apontam para lá.
- Regra geral do site, vale para tudo: **uma informação, um lugar; o resto é link.**
- Já está no `mapa-site` do Draw.io. Os wireframes das outras páginas ainda mostram o menu sem esse item.

**Departamento › Chefia e secretaria** (21/12, como no [DECSI](https://decsi.ufop.br/departamento/chefia-e-secretaria)) ✔
- Pessoas vêm da aba `funcoes` da planilha, órgãos `Chefia DEELT` e `Secretaria DEELT` (lista suspensa). Contatos da secretaria vêm de `src/config/site.js`.
- A página Contatos deixou de repetir a lista da chefia: agora tem um link para esta página.
- A ligação com a planilha real fica para depois, junto com as demais abas.

**Departamento › História**
- Texto institucional + **linha do tempo** como componente reutilizável, com os marcos em arquivo de dados.
- Fonte: página "História" de deelt.ufop.br e siteCoee. Datas não confirmadas ficam marcadas.

### 8.3 Ordem de execução

Cada etapa termina com o site rodando (`npm run build` sem erro) e é revisada antes da próxima. Commit e push são feitos por Thainan.

1. ✔ **Laboratórios** (20/12): abas geradas para todo laboratório com `slug` em `src/data/laboratorios.js` (ensino e pesquisa, via `modelos/LaboratorioDetalhe.astro`); 6 labs do siteCoee incluídos (descrição, equipamentos, disciplinas); abas vazias mostram aviso; o conteúdo fictício ficou só no Lab de Eletrônica Digital; alternador Cards/Linhas em Infraestrutura, Laboratórios de pesquisa, Técnicos e Docentes. Imagens citadas pelo nome do arquivo (`src/scripts/imagens.js`). **A conferir:** salas, coordenação, técnicos, fotos e o nome "Laboratório de Sistemas Elétricos Industriais" × "Lab de Máquinas" do deelt.ufop.br.
2. ✔ **Ensino** (21/12): `src/config/cursos.js` gera menu, páginas e cards dos 5 cursos. Ensino › Graduação lista os cursos; Engenharia Elétrica tem abas Visão geral, Disciplinas e ênfase, Avaliação do curso, Bolsas e Perguntas frequentes; tecnólogos têm página única (apresentação, dados, perfil, áreas, setores, colegiado, links). Textos em `src/data/ensino.js`. Pós-graduação com texto curto e link do PPGEE. TCC, estágio, ênfase etc. aparecem só como resumo + link para o COEE. **Revisão de 21/12 com o PPC 2023** (`public/documentos/ppc-engenharia-eletrica-2023.pdf`): Visão geral da EE com números (80 vagas/ano, 10 semestres, 3.700 h, Enade 4), ficha, barra de carga horária, estágio/TCC/extensão/atividades com horas, 3 ênfases (opcionais), atribuições Confea, linha do tempo do curso (componente `LinhaDoTempo`, reutilizável na História); aba Disciplinas com a "escada da formação" interativa (`EscadaFormacao` + `src/data/jornada-ee.js`, a partir da figura de Thainan); aba Avaliação com Enade 2014/2019/2023, CPC 2019 e Guia da Faculdade 2023. Menu: Ensino › Graduação (com os cursos como submenu) e Pós-graduação; menu lateral fechado no celular. **A conferir:** o PPC diz 80 vagas/ano (40 por semestre), não 40/ano; colegiados e PPC/matriz dos tecnólogos, níveis do PPGEE, links de monitoria e Pró-Ativa da Prograd (o site antigo tinha links quebrados; usei o endereço sem o trecho quebrado).
3. ✔ **NDE** (21/12): parágrafo "O que é o NDE" acima da lista, em *Integrantes* de cada colegiado (`textoNDE` em `src/config/colegiados.js`, campo `descricao` de `orgaosIntegrantes`).
4. **História:** texto + componente de linha do tempo.
5. **Área do Aluno:** item no menu (`navegacao.js`) e textos das subpáginas.
6. **Início estilo DECSI:** banner dos tecnólogos, blocos de cursos, colegiados, pesquisa e extensão.
7. (Thainan) Sincronizar laboratórios com a planilha; integrar textos dos colegiados; ligar a matriz.

### 8.4 Em aberto nesta rodada

- [x] "Pesquisa" no menu lateral do wireframe Ensino = link da Pós-graduação.
- [x] Tecnólogos: uma página por curso, sem abas por enquanto.
- [x] FAQs: rascunhar a partir das dúvidas do COEE, com ideias do DECSI.
- [ ] **Aba de laboratórios na planilha:** colunas propostas `laboratorio*, sala, tipo, coordenador, tecnicos, foto, tour360, publicar` + documentos na aba `documentos` com `origem = <laboratório>`. Validar.
- [ ] **Avaliação do curso:** link do Guia do Estudante/ENADE/CPA a confirmar.
- [ ] Siglas e nomes oficiais dos colegiados dos tecnólogos.
- [x] **Área do Aluno:** entra como último item do menu superior (ver 8.2).
- [ ] Dados do curso para a Visão geral: ano de criação, vagas, duração, Enade, Guia do Estudante, vídeo.
