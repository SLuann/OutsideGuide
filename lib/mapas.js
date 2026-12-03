import gf from "../app/assets/imagens/GF.png";
import b1 from "../app/assets/imagens/B1.png";
import f1 from "../app/assets/imagens/F1.png";
import f2 from "../app/assets/imagens/F2.png";
import f3 from "../app/assets/imagens/F3.png";

export const tipos = [
    { id: "item", nome: "Itens", cor: "bg-emerald-400" },
    { id: "npc", nome: "NPCs", cor: "bg-sky-400" },
    { id: "boss", nome: "Bosses", cor: "bg-red-500" },
    { id: "evento", nome: "Eventos", cor: "bg-purple-400" },
];

export const andares = [
    { id: "f3", nome: "F3", imagem: f3, pontos: [] },
    { id: "f2", nome: "F2", imagem: f2, pontos: [] },
    { id: "f1", nome: "F1", imagem: f1, pontos: [] },
    { id: "gf", nome: "Térreo", imagem: gf, pontos: [] },
    { id: "b1", nome: "B1", imagem: b1, pontos: [] },
];