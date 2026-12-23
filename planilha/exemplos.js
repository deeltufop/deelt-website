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
    { pessoa: "bruno.costa@ufop.edu.br", orgao: "Chefia DEELT", funcao: "Chefe de departamento", inicio: "2025-01-01", fim: "" },
    { pessoa: "ana.martins@ufop.edu.br", orgao: "Chefia DEELT", funcao: "Subchefe de departamento", inicio: "2025-01-01", fim: "" },
    { pessoa: "fernanda.alves@ufop.edu.br", orgao: "Secretaria DEELT", funcao: "Secretária do departamento", inicio: "2024-01-01", fim: "" }
  ],
  turmas: [
    { laboratorio: "Laboratório de Eletrônica Digital", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", turma: "Prática", professor: "bruno.costa@ufop.edu.br", dia: "Segunda-feira", semestre: "2026.2", hora_inicio: "17:10", hora_fim: "18:50", inicio: "2026-03-01", fim: "" },
    { laboratorio: "Laboratório de Eletrônica Digital", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", turma: "Teórica", professor: "bruno.costa@ufop.edu.br", dia: "Quarta-feira", semestre: "2026.2", hora_inicio: "20:45", hora_fim: "22:25", inicio: "2026-03-01", fim: "" },
    { laboratorio: "Laboratório de Eletrônica Digital", disciplina: "ELT581 - Eletrônica de Potência (exemplo)", turma: "Prática", professor: "ana.martins@ufop.edu.br", dia: "Quarta-feira", semestre: "2026.2", hora_inicio: "18:50", hora_fim: "20:30", inicio: "2026-03-01", fim: "" }
  ],
  monitorias: [
    { laboratorio: "Laboratório de Eletrônica Digital", monitor: "camila.souza@aluno.ufop.edu.br", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", dia: "Terça-feira", semestre: "2026.2", hora_inicio: "18:50", hora_fim: "20:30", local: "Sala H304", inicio: "2026-03-01", fim: "" },
    { laboratorio: "Laboratório de Eletrônica Digital", monitor: "camila.souza@aluno.ufop.edu.br", disciplina: "ELT341 - Princípios de Eletrônica Digital (exemplo)", dia: "Segunda-feira", semestre: "2026.2", hora_inicio: "15:25", hora_fim: "17:05", local: "Sala H304", inicio: "2026-03-01", fim: "" }
  ]
};
