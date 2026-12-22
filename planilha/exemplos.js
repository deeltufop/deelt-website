/*
 * Linhas de EXEMPLO que preenchem a planilha gerada e os CSV de public/dados/.
 * Tudo aqui é fictício. Apague/substitua pelos dados reais na planilha do Google.
 * Datas no formato AAAA-MM-DD.
 */
export const exemplos = {
  pessoas: [
    { id: "ana.martins@ufop.edu.br", nome: "Ana Martins (exemplo)", vinculo: "Docente", cargo: "Professora Adjunta", area: "Sistemas de potência", email: "ana.martins@ufop.edu.br", sala: "A-101", lattes: "", foto: "", ativo: "sim" },
    { id: "bruno.costa@ufop.edu.br", nome: "Bruno Costa (exemplo)", vinculo: "Docente", cargo: "Professor Associado", area: "Eletrônica de potência", email: "bruno.costa@ufop.edu.br", sala: "A-102", lattes: "", foto: "", ativo: "sim" },
    { id: "daniela.lima@ufop.edu.br", nome: "Daniela Lima (exemplo)", vinculo: "Docente", cargo: "Professora Adjunta", area: "Controle e automação", email: "daniela.lima@ufop.edu.br", sala: "A-103", lattes: "", foto: "", ativo: "sim" },
    { id: "eduardo.reis@ufop.edu.br", nome: "Eduardo Reis (exemplo)", vinculo: "Técnico", cargo: "Técnico de Laboratório", area: "Eletrotécnica", email: "eduardo.reis@ufop.edu.br", sala: "H-202", lattes: "", foto: "", ativo: "sim" },
    { id: "fernanda.alves@ufop.edu.br", nome: "Fernanda Alves (exemplo)", vinculo: "Técnico", cargo: "Secretária do Departamento", area: "", email: "fernanda.alves@ufop.edu.br", sala: "Secretaria", lattes: "", foto: "", ativo: "sim" },
    { id: "camila.souza@aluno.ufop.edu.br", nome: "Camila Souza (exemplo)", vinculo: "Discente", cargo: "Estudante", area: "", email: "", sala: "", lattes: "", foto: "", ativo: "sim" }
  ],
  funcoes: [
    { pessoa: "ana.martins@ufop.edu.br", orgao: "COEE", funcao: "Presidente", inicio: "2025-03-01", fim: "" },
    { pessoa: "bruno.costa@ufop.edu.br", orgao: "COEE", funcao: "Membro titular", inicio: "2025-03-01", fim: "" },
    { pessoa: "camila.souza@aluno.ufop.edu.br", orgao: "COEE", funcao: "Representante discente", inicio: "2026-03-01", fim: "" },
    { pessoa: "daniela.lima@ufop.edu.br", orgao: "NDE", funcao: "Coordenadora", inicio: "2025-03-01", fim: "" },
    { pessoa: "ana.martins@ufop.edu.br", orgao: "NDE", funcao: "Membro", inicio: "2025-03-01", fim: "" },
    { pessoa: "bruno.costa@ufop.edu.br", orgao: "Chefia DEELT", funcao: "Chefe de departamento", inicio: "2025-01-01", fim: "" },
    { pessoa: "ana.martins@ufop.edu.br", orgao: "Chefia DEELT", funcao: "Subchefe de departamento", inicio: "2025-01-01", fim: "" },
    { pessoa: "fernanda.alves@ufop.edu.br", orgao: "Secretaria DEELT", funcao: "Secretária do departamento", inicio: "2024-01-01", fim: "" },
    { pessoa: "daniela.lima@ufop.edu.br", orgao: "COEE", funcao: "Membro titular", inicio: "2023-03-01", fim: "2025-02-28" }
  ],
  turmas: [
    { laboratorio: "Laboratório de Eletrônica Digital", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", turma: "Prática", professor: "bruno.costa@ufop.edu.br", dia: "Segunda-feira", semestre: "2026.2", hora_inicio: "17:10", hora_fim: "18:50", inicio: "2026-03-01", fim: "" },
    { laboratorio: "Laboratório de Eletrônica Digital", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", turma: "Teórica", professor: "bruno.costa@ufop.edu.br", dia: "Quarta-feira", semestre: "2026.2", hora_inicio: "20:45", hora_fim: "22:25", inicio: "2026-03-01", fim: "" },
    { laboratorio: "Laboratório de Eletrônica Digital", disciplina: "ELT581 - Eletrônica de Potência (exemplo)", turma: "Prática", professor: "ana.martins@ufop.edu.br", dia: "Quarta-feira", semestre: "2026.2", hora_inicio: "18:50", hora_fim: "20:30", inicio: "2026-03-01", fim: "" }
  ],
  monitorias: [
    { laboratorio: "Laboratório de Eletrônica Digital", monitor: "camila.souza@aluno.ufop.edu.br", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", dia: "Terça-feira", semestre: "2026.2", hora_inicio: "18:50", hora_fim: "20:30", local: "Sala H304", inicio: "2026-03-01", fim: "" },
    { laboratorio: "Laboratório de Eletrônica Digital", monitor: "camila.souza@aluno.ufop.edu.br", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", dia: "Segunda-feira", semestre: "2026.2", hora_inicio: "15:25", hora_fim: "17:05", local: "Sala H304", inicio: "2026-03-01", fim: "" }
  ],
  documentos: [
    { publicar: "sim", origem: "COEE", tipo: "Norma", categoria: "TCC", titulo: "Regulamento de TCC (exemplo)", descricao: "", link: "https://example.org/", acesso: "Público", data: "2025-08-01" },
    { publicar: "sim", origem: "COEE", tipo: "Formulário", categoria: "TCC", titulo: "Formulário de proposta de TCC (exemplo)", descricao: "", link: "https://example.org/", acesso: "Público", data: "2025-08-01" },
    { publicar: "sim", origem: "COEE", tipo: "Formulário", categoria: "Estágio", titulo: "Plano de atividades de estágio (exemplo)", descricao: "", link: "https://example.org/", acesso: "Público", data: "2025-08-01" },
    { publicar: "sim", origem: "COEE", tipo: "Formulário", categoria: "Atividades extracurriculares", titulo: "Requerimento de atividades complementares (exemplo)", descricao: "", link: "https://example.org/", acesso: "Requer conta UFOP", data: "2025-08-01" },
    { publicar: "sim", origem: "COEE", tipo: "Resolução", categoria: "Extensão", titulo: "Resolução de curricularização da extensão (exemplo)", descricao: "", link: "https://example.org/", acesso: "Público", data: "2025-08-01" },
    { publicar: "sim", origem: "COEE", tipo: "Formulário", categoria: "Aproveitamento de estudos", titulo: "Formulário de aproveitamento de estudos (exemplo)", descricao: "", link: "https://example.org/", acesso: "Requer conta UFOP", data: "2025-08-01" }
  ],
  reunioes: [
    { orgao: "COEE", data: "2026-11-12", hora: "14h", titulo: "Reunião ordinária (exemplo)", local: "Sala do Colegiado", pauta: "", ata: "https://example.org/" },
    { orgao: "COEE", data: "2026-11-24", hora: "15h", titulo: "Reunião extraordinária (exemplo)", local: "Sala do Colegiado", pauta: "", ata: "" },
    { orgao: "COEE", data: "2026-12-03", hora: "14h", titulo: "Reunião ordinária (exemplo)", local: "Sala do Colegiado", pauta: "https://example.org/", ata: "" },
    { orgao: "COEE", data: "2026-12-17", hora: "14h", titulo: "Reunião ordinária (exemplo)", local: "Sala do Colegiado", pauta: "", ata: "" }
  ],
  catalogo: [
    { publicar: "sim", secao: "Iniciação científica", titulo: "Desagregação de cargas com redes neurais (exemplo)", descricao: "Projeto de IC em monitoramento não intrusivo de cargas.", responsavel: "Prof. orientador", ano: "2026", prazo: "", link: "" },
    { publicar: "sim", secao: "Grupo de pesquisa", titulo: "Grupo de Sistemas de Energia (exemplo)", descricao: "Linhas: qualidade de energia, geração distribuída.", responsavel: "Líder do grupo", ano: "", prazo: "", link: "" },
    { publicar: "sim", secao: "Publicação", titulo: "Artigo de exemplo em periódico (exemplo)", descricao: "Autores et al., Revista, v. 1, 2026.", responsavel: "", ano: "2026", prazo: "", link: "" },
    { publicar: "sim", secao: "Edital", titulo: "Edital de bolsas de extensão (exemplo)", descricao: "Seleção de bolsistas para projetos de extensão.", responsavel: "PROEX", ano: "2026", prazo: "2027-02-28", link: "" },
    { publicar: "sim", secao: "Projeto de extensão", titulo: "Energia nas escolas (exemplo)", descricao: "Oficinas sobre uso consciente de energia.", responsavel: "Coordenação do projeto", ano: "2026", prazo: "", link: "" },
    { publicar: "sim", secao: "Link de extensão", titulo: "Pró-Reitoria de Extensão e Cultura (exemplo)", descricao: "", responsavel: "", ano: "", prazo: "", link: "https://example.org/" }
  ]
};
