export default function PainelConquista({ conquista, data, desbloqueadas = 0, total = 0 }) {
    const concluida = Boolean(conquista);

    return (
        <aside
            key={conquista?.id ?? "vazio"}
            className="conquista-entrada w-full shrink-0 self-start rounded-md border-2 border-[#ff1a2e] bg-[#0d0d10]/90 p-6 shadow-[0_0_18px_#ff1a2e33] lg:w-[360px]"
        >
            <div className="flex items-center gap-4">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-md border-2 border-gray-400 bg-[#1c1c20] text-4xl text-white">
                    {conquista?.icone ? (
                        <img
                            src={conquista.icone}
                            alt={conquista.nome}
                            className="h-12 w-12 [image-rendering:pixelated]"
                        />
                    ) : (
                        "★"
                    )}
                </div>
                <h2 className="text-xl font-semibold text-gray-100">
                    {conquista?.nome ?? "Nenhuma conquista ainda"}
                </h2>
            </div>

            <p className="mt-5 border-b border-gray-700 pb-5 text-gray-400">
                {conquista?.descricao ??
                    "Conclua objetivos para revelar sua primeira conquista."}
            </p>

            <div className="mt-5 flex items-start gap-3">
                {concluida ? (
                    <>
                        <svg
                            viewBox="0 0 24 24"
                            className="mt-1 h-5 w-5 text-[#ff1a2e]"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="3"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M4 12l5 5L20 6" />
                        </svg>
                        <div>
                            <p className="font-semibold text-[#ff1a2e]">Concluído</p>
                            <p className="text-gray-400">{data}</p>
                        </div>
                    </>
                ) : (
                    <p className="font-semibold text-gray-500">Em andamento</p>
                )}
            </div>

            <p className="mt-5 border-t border-gray-700 pt-4 text-sm text-gray-500">
                Conquistas: {desbloqueadas} / {total}
            </p>
        </aside>
    );
}