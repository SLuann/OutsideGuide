export default function BarraProgresso({ concluidos, total }) {
    const porcentagem = total ? Math.round((concluidos / total) * 100) : 0;

    return (
        <div className="rounded-md border border-gray-600 bg-[#0d0d10] px-5 py-4">
            <p className="mb-2 text-sm text-gray-300">Progresso Geral</p>

            <div className="flex items-center gap-4">
                <div
                    role="progressbar"
                    aria-valuenow={porcentagem}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-3 flex-1 overflow-hidden rounded-full border border-gray-600 bg-[#26262c]"
                >
                    <div
                        className="h-full rounded-full bg-[#ff1a2e] transition-all duration-500"
                        style={{
                            width: `${porcentagem}%`,
                            boxShadow: porcentagem > 0 ? "0 0 8px #ff1a2e" : "none",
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