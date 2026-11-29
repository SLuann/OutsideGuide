"use client";

import { diaLiberado } from "../../../lib/objetivos";

export default function AbasDias({ dias, diaAtual, cumpridos, onSelecionar }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
      {dias.map((dia) => {
        const liberado = diaLiberado(dia.numero, cumpridos);
        const ativo = dia.numero === diaAtual;

        return (
          <button
            key={dia.numero}
            type="button"
            onClick={() => onSelecionar(dia.numero)}
            className={`shrink-0 rounded-md border px-3 py-1 text-sm transition ${ativo
                ? "border-[#ff1a2e] bg-[#2a0a10] text-white"
                : liberado
                  ? "border-gray-500 bg-[#1c1c20] text-gray-200 hover:border-gray-300"
                  : "border-gray-800 bg-[#111114] text-gray-500 hover:border-gray-600"
              }`}
          >
            {liberado ? dia.titulo : `🔒 ${dia.titulo}`}
          </button>
        );
      })}
    </div>
  );
}