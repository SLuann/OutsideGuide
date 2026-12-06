export default function DicaObjetivo({ no, status }) {
    const oculto = status === "bloqueado";
    const rotulo = oculto ? "Bloqueado" : status === "cumprido" ? "Cumprido" : "Disponível";

    return (
        <div className="max-h-72 w-72 overflow-y-auto rounded-md border-2 border-[#ff1a2e] bg-[#0d0d10] p-4 text-sm text-gray-200 shadow-[0_0_16px_#ff1a2e55]">
            <p className="mb-1 text-[10px] uppercase tracking-[0.25em] text-gray-500">{rotulo}</p>
            <h3 className="mb-2 text-base font-bold text-[#ff4a5c]">
                {oculto ? "Objetivo secreto" : no.nome}
            </h3>
            <p className="whitespace-pre-line text-gray-300">
                {oculto ? "Cumpra os objetivos anteriores para revelar." : no.descricao}
            </p>

            {status === "disponivel" && (
                <p className="mt-3 border-t border-gray-800 pt-2 text-xs text-[#ff4a5c]">
                    Clique para marcar como cumprido
                </p>
            )}
        </div>
    );
}