/*
 * Laboratórios (conteúdo ESTÁTICO — muda com deploy).
 * tipo "ensino" aparece em Departamento > Infraestrutura; "pesquisa" em Pesquisa > Laboratórios.
 * EM CONSTRUÇÃO: nomes, salas, responsáveis e fotos abaixo são exemplos do wireframe.
 *   foto      → arquivo em src/assets/images/laboratorios/ (vazio = ilustração)
 *   tour360   → link da foto 360° (ex.: Momento360), opcional
 */
export const laboratorios = [
  { tipo: "ensino", nome: "Laboratório de Circuitos Elétricos", sala: "H202", coordenador: "Prof. Fulano (exemplo)", tecnico: "Téc. Fulano (exemplo)", foto: "", tour360: "" },
  { tipo: "ensino", nome: "Laboratório de Eletrônica Analógica", sala: "H303", coordenador: "Prof. Fulano (exemplo)", tecnico: "Téc. Fulano (exemplo)", foto: "", tour360: "" },
  { tipo: "ensino", nome: "Laboratório de Máquinas Elétricas", sala: "a definir", coordenador: "Prof. Fulano (exemplo)", tecnico: "Téc. Fulano (exemplo)", foto: "", tour360: "" },
  { tipo: "ensino", nome: "Laboratório de Eletrônica de Potência", sala: "a definir", coordenador: "Prof. Fulano (exemplo)", tecnico: "Téc. Fulano (exemplo)", foto: "", tour360: "" },
  { tipo: "pesquisa", nome: "Laboratório de pesquisa (exemplo)", sala: "a definir", coordenador: "Prof. Fulano (exemplo)", tecnico: "", foto: "", tour360: "" }
];
