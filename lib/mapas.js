import gf from "../app/assets/imagens/GF.png";
import b1 from "../app/assets/imagens/B1.png";
import f1 from "../app/assets/imagens/F1.png";
import f2 from "../app/assets/imagens/F2.png";
import f3 from "../app/assets/imagens/F3.png";
import { guiaF3 } from "./mapaF3";
import { guiaF2 } from "./mapaF2";
import { guiaF1 } from "./mapaF1";
import { guiaGF } from "./mapaGF";
import { guiaB1 } from "./mapaB1";

export const andares = [
    {
        conteudo: guiaF3,
        id: "f3",
        nome: "F3",
        imagem: f3,
        pontos: [
            { id: "f3-ap33", nome: "Apartamento 33 — Residência de Sam", x: 56.4, y: 47.0 },
            { id: "f3-ap32", nome: "Apartamento 32 — Família Dentes", x: 65.2, y: 80.9 },
            { id: "f3-ap31", nome: "Apartamento 31 — Antiga residência de Edwin", x: 76.3, y: 46.4 },
            { id: "f3-ap30", nome: "Apartamento 30 — Taxidermia", x: 83.0, y: 79.6 },
            { id: "f3-ap34", nome: "Apartamento 34 — Apartamento Congelado", x: 44.2, y: 80.9 },
            { id: "f3-ap35", nome: "Apartamento 35 — Residência de Sybil", x: 37.6, y: 45.8 },
            { id: "f3-ap36", nome: "Apartamento 36 — Vizinho Ferido", x: 21.0, y: 82.2 },
            { id: "f3-ap37", nome: "Apartamento 37 — Residência de Vincent", x: 17.6, y: 47.0 },
            { id: "f3-ap38", nome: "Apartamento 38 — Residência de Louis e seus colegas", x: 6.6, y: 81.5 },
            { id: "f3-armario", nome: "Armário do zelador", x: 92.9, y: 79.6 },
        ],
    },
    {
        conteudo: guiaF2,
        id: "f2",
        nome: "F2",
        imagem: f2,
        pontos: [
            { id: "f2-ap24", nome: "Apartamento 24 — Eugene", x: 43.5, y: 86.4 },
            { id: "f2-ap23", nome: "Apartamento 23 — Leigh", x: 50.7, y: 50.1 },
            { id: "f2-ap22", nome: "Apartamento 22 — Harriet e Sophie", x: 68.7, y: 85.1 },
            { id: "f2-ap21", nome: "Apartamento 21 — Lyle", x: 77.8, y: 51.3 },
            { id: "f2-ap20", nome: "Apartamento 20 — Jeanne", x: 85.7, y: 87.0 },
            { id: "f2-ap28", nome: "Apartamento 28 — Summer", x: 4.8, y: 85.8 },
            { id: "f2-ap27", nome: "Apartamento 27 — Typewrither", x: 16.4, y: 49.4 },
            { id: "f2-ap26", nome: "Apartamento 26 — Jasper", x: 19.8, y: 87.6 },
            { id: "f2-ap25", nome: "Apartamento 25 — Dan e sua mãe", x: 29.0, y: 50.7 },
            { id: "f2-armario", nome: "Armário do zelador", x: 93.7, y: 85.8 },
        ],
    },
    {
        conteudo: guiaF1,
        id: "f1",
        nome: "F1",
        imagem: f1,
        pontos: [
            { id: "f1-ap18", nome: "Apartamento 18 — Hellen", x: 36.2, y: 13.4 },
            { id: "f1-ap13", nome: "Apartamento 13 — The Mouth (A Boca)", x: 53.7, y: 55.3 },
            { id: "f1-ap12", nome: "Apartamento 12 — Apartamento das Vinhas", x: 44.5, y: 60.4 },
            { id: "f1-ap11", nome: "Apartamento 11 — Apartamento do Disco", x: 48.7, y: 8.2 },
            { id: "f1-frederic", nome: "Apartamento de Frederic", x: 53.8, y: 79.9 },
            { id: "f1-destruido", nome: "Apartamento Destruído", x: 10.4, y: 79.8 },
            { id: "f1-ernest", nome: "Esconderijo de Ernest", x: 26.3, y: 43.8 },
            { id: "f1-passagem", nome: "Passagem (Passageway)", x: 87.0, y: 85.5 },
            { id: "f1-ratlair", nome: "Rat Lair — Covil dos Ratos", x: 71.1, y: 71.4 },
            { id: "f1-infestado", nome: "Apartamento Infestado de Ratos", x: 43.7, y: 34.5 },
            { id: "f1-rathell", nome: "Rat Hell", x: 71.1, y: 22.0 },
            { id: "f1-loop", nome: "Corredor das Portas em Loop", x: 24.4, y: 10.9 },
            { id: "f1-olho", nome: "Sala do Olho", x: 13.8, y: 7.7 },
            { id: "f1-dutos", nome: "Sala dos Dutos de Ar", x: 53.7, y: 29.0 },
        ],
    },
    {
        conteudo: guiaGF,
        id: "gf",
        nome: "Térreo",
        imagem: gf,
        pontos: [
            { id: "gf-lobby", nome: "Lobby", x: 13.5, y: 9.1 },
            { id: "gf-escritorio", nome: "Escritório do Lobby", x: 23.7, y: 49.1 },
            { id: "gf-loja", nome: "Loja de Conveniência", x: 27.7, y: 80.8 },
            { id: "gf-lavanderia", nome: "Lavanderia", x: 68.3, y: 87.5 },
            { id: "gf-proprietario", nome: "Apartamento do Proprietário", x: 91.2, y: 82.3 },
            { id: "gf-banheiro-m", nome: "Banheiro Masculino", x: 47.9, y: 88.0 },
            { id: "gf-banheiro-f", nome: "Banheiro Feminino", x: 53.4, y: 87.5 },
            { id: "gf-deposito-zelador", nome: "Depósito do Zelador", x: 76.1, y: 49.1 },
            { id: "gf-elevador", nome: "Elevador", x: 7.4, y: 32.7 },
        ],
    },
    {
        conteudo: guiaB1,
        id: "b1",
        nome: "B1",
        imagem: b1,
        pontos: [
            { id: "b1-antoine", nome: "Apartamento de Antoine", x: 83.1, y: 36.7 },
            { id: "b1-arthropod", nome: "Apartamento Arthropod", x: 95.7, y: 61.2 },
            { id: "b1-maurice", nome: "Apartamento de Maurice", x: 31.3, y: 95.4 },
            { id: "b1-armazenamento", nome: "Armazenamento do Porão", x: 76.2, y: 95.7 },
            { id: "b1-seguranca", nome: "Escritório de Segurança", x: 44.2, y: 77.1 },
        ],
    },
];