/*
 * Laboratórios (conteúdo ESTÁTICO — muda com deploy).
 * tipo "ensino" aparece em Departamento > Infraestrutura; "pesquisa" em Pesquisa > Laboratórios.
 * Os responsáveis são mantidos aqui até existir uma aba de laboratórios na planilha.
 */
import imagemDigital from "../assets/images/imagem360-lab-digital-H304.jpg";

export const laboratorios = [
  { tipo: "ensino", slug: "eletronica-digital", nome: "Laboratório de Eletrônica Digital", sala: "H304", coordenador: "Prof. Thainan Santos Theodoro", tecnico: "", tecnicos: "Thiago e Diogo", foto: imagemDigital.src, panorama: imagemDigital.src, tour360: "" },
  { tipo: "pesquisa", nome: "Laboratório de pesquisa (exemplo)", sala: "a definir", coordenador: "Prof. Fulano (exemplo)", tecnico: "", tecnicos: "", foto: "", panorama: "", tour360: "" }
];
