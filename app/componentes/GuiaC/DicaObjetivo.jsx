export default function DicaObjetivo({ no, status }) {
    const oculto = status === "bloqueado";

    return (
        <div className="max-h-72 w-72 overflow-y-auto rounded-md border-2 border-[#ff1a2e] bg-[#0d0d10] p-4 text-sm text-gray-200 shadow-[0_0_16px_#ff1a2e55]">
            <h3 className="mb-2 text-base font-bold text-[#ff4a5c]">
                {oculto ? "Objetivo secreto" : no.nome}
            </h3>
            <p className="whitespace-pre-line text-gray-300">
                {oculto ? "Cumpra os objetivos anteriores para revelar." : no.descricao}
            </p>
        </div>
    );
}