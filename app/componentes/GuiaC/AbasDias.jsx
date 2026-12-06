"use client";

import { diaCompleto, diaLiberado } from "../../../lib/objetivos";

export default function AbasDias({ dias, diaAtual, cumpridos, onSelecionar }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
      {dias.map((dia) => {
        const liberado = diaLiberado(dia.numero, cumpridos);
        const completo = diaCompleto(dia, cumpridos);
        const ativo = dia.numero === diaAtual;

        return (
          <button
            key={dia.numero}
            type="button"
            onClick={() => onSelecionar(dia.numero)}
            className={`shrink-0 rounded-sm border px-4 py-1.5 text-xs font-semibold uppercase tracking-widest transition ${
              ativo
                ? "border-[#ff1a2e] bg-[#2a0a10] text-white shadow-[0_0_12px_#ff1a2e55]"
                : liberado
                  ? "border-gray-600 bg-[#1c1c20] text-gray-200 hover:border-gray-300"
                  : "border-gray-800 bg-[#111114] text-gray-600 hover:border-gray-600"
            }`}
          >
            {completo ? "✓ " : ""}
            {liberado ? dia.titulo : `🔒 ${dia.titulo}`}
          </button>
        );
      })}
    </div>
  );
}