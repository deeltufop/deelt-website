# Plano: planilha do COEE/NDE e migração do site temporário

Levantamento de 23/12/2026, a partir de https://coee.my.canva.site/ (6 páginas) e dos arquivos que ele aponta. A planilha está em `planilha/base-coee.xlsx` e o site já lê dela. Falta ligar a versão do Google (seção 5) e conferir os pontos da seção 4.

## 1. Ideia geral

Duas planilhas, uma por secretaria. Cada informação fica em uma só.

| | Planilha DEELT (a atual) | Planilha COEE (nova) |
|---|---|---|
| Quem preenche | Secretaria do departamento | Secretaria do Colegiado e NDE |
| Abas | `pessoas`, `funcoes`, `turmas`, `monitorias` | `integrantes`, `reunioes`, `documentos`, `atendimento` |
| Alimenta | Docentes, técnicos, chefia, equipes e horários dos laboratórios | Tudo em Colegiados › COEE |

- As duas não dependem uma da outra. A única ponte é o e-mail: se o integrante do COEE tiver o mesmo e-mail na aba `pessoas` do DEELT, o card mostra foto, sala e Lattes. Sem e-mail, mostra só nome e representação.
- **Modelo repetível:** quando os colegiados dos tecnólogos existirem, cada um ganha uma cópia desta planilha e um registro em `colegiados.js`.
- Na planilha DEELT, depois da migração, sobram sem uso: `documentos`, `reunioes`, as linhas `COEE` da aba `funcoes` e as abas antigas `noticias`, `eventos` e `catalogo`.

## 2. A planilha do COEE

Vinho = obrigatório; cinza = opcional. Quase tudo é lista suspensa; link, e-mail, data e número são validados na digitação.

**`integrantes`**: orgao*, nome*, funcao*, representacao*, inicio*, fim*, email
- Uma linha por pessoa em cada órgão. Renovou: muda as datas na mesma linha. Venceu: sai do site sozinha.
- `fim` fica amarelo 60 dias antes de vencer e vermelho depois.

**`reunioes`**: orgao*, data*, hora, tipo*, numero, formato, situacao, pauta, ata
- O site escreve "132ª reunião ordinária" e o dia da semana. Na planilha dela o dia era digitado, e um deles está errado (seção 4).

**`documentos`**: publicar*, assunto*, tipo*, titulo*, link*, acesso*, descricao
- `assunto` define o bloco da página Documentos; `tipo = Formulário` também aparece em Formulários.

**`atendimento`**: setor*, responsavel, email, telefone, whatsapp, sala, dia, hora_inicio, hora_fim
- Dia e horas em lista, nunca "terças, 13h às 17h". Mais de um dia: repete a linha.

## 3. Onde cada informação vai parar

| No site da secretária | No site novo | Fonte |
|---|---|---|
| Membros do Colegiado e do NDE | COEE › Integrantes | `integrantes` (12 + 6 pessoas) |
| Calendário de reuniões | COEE › Reuniões | `reunioes` (2026 e 2027) |
| Atas | COEE › Reuniões, link "Acervo de atas" | `documentos`, assunto Colegiado e NDE |
| Resoluções 25, 26, 27, 28 e 29/2022 | COEE › Documentos, cada uma no seu assunto | `documentos` |
| Formulários de aproveitamento, autorização prévia, AACC e ênfase | COEE › Documentos e Formulários | `documentos` |
| Requerimento digital padrão | Novo assunto "Requerimentos gerais" | `documentos` |
| Tutoriais do TCC, modelos, relação de bancas | COEE › Documentos › TCC | `documentos` |
| Secretaria, coordenação, orientador de estágio, Seção de Ensino | **Nova aba COEE › Atendimento** e link em Contatos | `atendimento` |
| Texto "o que é o Colegiado" e "reúne-se uma vez por mês" | COEE › Integrantes e Reuniões | Texto fixo em `colegiados.js` |
| Pré-requisitos de estágio | COEE › Documentos › Estágio | Texto fixo (seção 3.1) |
| Calendário acadêmico e Manual do aluno | Já existem na Área do Aluno | Nada a fazer |
| Orientações gerais da Prograd, Regimento e Estatuto da UFOP | Área do Aluno › Vida acadêmica (3 links) | `area-aluno.js` |
| Matriz curricular e grade transposta | Já há a matriz interativa | Não migrar, para não ter duas matrizes |

### 3.1 Textos de orientação propostos (conferidos nas resoluções)

- **Estágio (ATV500):** obrigatório com no mínimo 160 h, podendo somar estágios de pelo menos 60 h cada. Currículo 1: após 1.800 h integralizadas. Currículo 2: após 2.000 h, sendo 200 h de extensão (ATV300). Não obrigatório: aprovação em ELT552, ELT341 e CSI030 e coeficiente semestral de pelo menos 3,0 no semestre anterior. A declaração de aptidão é pedida por e-mail ao coordenador de estágio.
- **TCC:** individual, orientado por professor efetivo do DEELT. Matrícula em Projeto em Engenharia Elétrica após 2.300 h e aprovação em EAD707 e ELT458. A carta de aceite do orientador vai ao COEE até o 15º dia útil do semestre.
- **Atividades extracurriculares:** 75 h para integralizar o curso.
- **Aproveitamento:** compatibilidade de conteúdo e carga horária de no mínimo 75%; não vale para disciplina em que o aluno já foi reprovado. Disciplina isolada feita durante o curso exige autorização prévia, no máximo três.
- **Ênfase:** opcional, em Potência, Controle ou Telecomunicações; cinco eletivas da área (300 h) e o projeto de TCC na mesma área, conforme a resolução.
- **Extensão:** a secretária informa "em breve, para alunos do currículo 2". Fica sem documento até ela publicar.

## 4. O que conferir com a secretária

**Aparece errado ou some do site se não for corrigido**
1. **Mandatos vencidos em 01/08/2026:** Thainan e Liziane constam como ativos, com a anotação "Recondução", mas sem as datas novas. Estão em vermelho na planilha e não apareceriam no site.
2. **Reunião de 18/10/2027:** a planilha dela diz quinta-feira, mas o dia 18 é segunda. Data ou dia está errado.
3. **Numeração:** 2026 termina na 134ª e 2027 começa na 132ª.

**Arquivos trocados ou desatualizados**

4. O formulário de **aproveitamento de estudos** tem cabeçalho do Colegiado de Engenharia de **Produção**.
5. O link de **concessão de ênfase** abre o requerimento digital padrão, não um formulário próprio. É isso mesmo?
6. O site dela informa 1.800 h para o estágio obrigatório, sem citar a regra do currículo 2.

**Dados a confirmar**

7. **WhatsApp 31 7312-6310:** tem 8 dígitos. Falta o 9?
8. **Códigos:** o site usava ATV075; passou a ATV100, como na resolução e no PPC. Para o projeto de TCC, a resolução diz ELT598 (e CEA598 em um artigo) e o PPC 2023 diz ELT111.
9. **Três datas de mandato** estavam com dia e mês invertidos na planilha dela (Fernanda, Wilingthon e Lucas). Para Coordenação e Vice, usei o período da portaria: 15/08/2026 a 14/08/2028.
10. **Pendentes no colegiado:** Lucília Alves Linhares (DECEA) aguarda posse e há uma vaga do DEELT aguardando indicação. Não entraram.

**O que ficou de fora de propósito**
- Histórico de ex-membros e observações (portarias, motivos de saída, afastamentos): são dados pessoais que não cabem numa planilha pública ligada ao site. Continuam no controle interno dela.
- Reuniões de 2022 a 2025: numeração repetida e várias remarcações; as atas seguem no acervo.
- Conteúdo das atas e da relação de TCCs: exigem conta UFOP. Migrei só os links.

## 5. Como ficou no site

Feito: esquema (`src/config/planilha-colegiado.js` e `fontes.js`), leitura do `.xlsx` a cada build, páginas do COEE lendo da planilha nova, página Atendimento, regras resumidas das resoluções, link em Contatos e três links na Área do Aluno. O uso está no `CONTRIBUTING.md`, seção Planilha.

Falta:
1. Conferir a seção 4 com a secretária e corrigir a planilha.
2. Subir o `.xlsx` no Drive, abrir como Planilha Google, compartilhar como "qualquer pessoa com o link pode ver" e colar o ID em `src/config/colegiados.js`.
3. Depois disso, apagar da planilha Google do DEELT o que não é mais lido: abas `documentos`, `reunioes`, `noticias`, `eventos` e `catalogo`, e as linhas `COEE` da aba `funcoes`.

## 6. Decisões tomadas

1. Quatro abas: `integrantes`, `reunioes`, `documentos` e `atendimento`.
2. Os dados são copiados a cada push. Só `reunioes` é lida ao vivo, e só quando houver ID do Google.
3. Página Atendimento própria em Colegiados › COEE.

## 7. Ideia para propor à Naira: formulário do TCC (não implementar ainda)

**Situação:** ideia de Thainan, de 23/12/2026. Primeiro propor e conversar com a Naira; só depois implementar.

**Problema:** hoje cada orientador manda por e-mail à secretaria a carta de aceite, a data da banca e os demais dados do TCC, e ela repassa tudo à mão.

**Proposta:** um formulário do Google sempre aberto. O professor preenche, os dados caem numa planilha e o site publica as bancas a partir dela.

```
Professor → Formulário → Planilha de respostas (PRIVADA, da secretaria)
                              ↓ a Naira confere e marca "publicar = sim"
                         Aba "bancas" da planilha do COEE (PÚBLICA, só o que pode aparecer)
                              ↓
                         Site: Colegiados › COEE
```

**O que o formulário pediria** (Resolução COEE nº 28/2022). A primeira pergunta escolhe o tipo de envio:

| Envio | Dados | Prazo na resolução |
|---|---|---|
| Carta de aceite | aluno, orientador, coorientador, tema, carta em PDF | até o 15º dia útil do semestre da matrícula em ELT598 (art. 10) |
| Banca (ELT598 ou ATV600) | aluno, título, membros com titulação e instituição, data, hora, sala ou link do Meet | pelo menos uma semana antes (art. 27) |
| Documentos após a defesa | ELT598: Anexo III. ATV600: ata e comprovante do BDTCC | ELT598: até o fim da semana de exames especiais (art. 11). ATV600: a resolução não fixa prazo para esse envio |

Orientador, sala, etapa, data e hora em lista ou campo próprio, nunca em texto livre.

**Cuidados**
- As respostas ficam em **outro arquivo**, não em outra aba: quem tem o link de uma planilha pública consegue ler todas as abas. E-mails, cartas, atas e notas nunca vão para a planilha pública.
- Nada é publicado sem a conferência da secretaria.

**A combinar com a Naira e o Colegiado**
1. Ela quer trocar o e-mail pelo formulário? Quais dados pede hoje além destes?
2. A resolução manda enviar por e-mail institucional ao COEE (arts. 7, 8, 11, 27 e 35). O formulário substitui o e-mail ou é preciso mudar a norma? Uma saída é o formulário mandar uma cópia para coee@ufop.edu.br.
3. Quem é o dono do formulário? O ideal é a conta do COEE, para não depender de uma pessoa. Conferir se o envio de arquivos funciona para todos os professores.
4. O que aparece no site: só as próximas bancas ou também as anteriores? O nome do aluno aparece?
5. A planilha atual "TCCs em desenvolvimento e divulgação das bancas" deixa de existir?
6. Bancas ao vivo, como as reuniões, ou copiadas a cada push? Como a data chega com só uma semana de antecedência, ao vivo parece melhor.

**Depois, se for aprovado:** formulário e planilha de respostas → aba `bancas` no esquema (`planilha-colegiado.js`) → lista de próximas bancas no site → teste com um ou dois professores → aviso a todos. As defesas de ATV600 já realizadas também podem alimentar Pesquisa e Extensão › TCCs, hoje com dados fictícios.
