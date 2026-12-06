export default function BarraProgresso({ concluidos, total }) {
    const porcentagem = total ? Math.round((concluidos / total) * 100) : 0;

    return (
        <div className="rounded-md border border-gray-700 bg-[#0d0d10]/90 px-5 py-4">
            <p className="mb-2 text-xs uppercase tracking-[0.25em] text-gray-400">
                Progresso Geral
            </p>

            <div className="flex items-center gap-4">
                <div
                    role="progressbar"
                    aria-valuenow={porcentagem}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="relative h-3 flex-1 overflow-hidden rounded-sm border border-gray-600 bg-[#26262c]"
                >
                    <div
                        className="h-full bg-[#ff1a2e] transition-all duration-500"
                        style={{
                            width: `${porcentagem}%`,
                            boxShadow: porcentagem > 0 ? "0 0 10px #ff1a2e" : "none",
                        }}
                    />
                    {/* marcas a cada 10% */}
                    <div
                        className="pointer-events-none absolute inset-0"
                        style={{
                            background:
                                "repeating-linear-gradient(to right, transparent 0, transparent calc(10% - 1px), rgba(0,0,0,0.55) calc(10% - 1px), rgba(0,0,0,0.55) 10%)",
                        }}
                    />
                </div>

                <span className="w-10 text-right text-sm text-gray-200">{porcentagem}%</span>
                <span className="h-5 w-px bg-gray-600" />
                <span className="whitespace-nowrap text-sm text-gray-200">
                    {concluidos} / {total}
                </span>
            </div>
        </div>
    );
}