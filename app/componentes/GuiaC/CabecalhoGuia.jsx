export default function CabecalhoGuia() {
    const tags = ["15 dias", "Um prédio para explorar", "Final Verdadeiro"];

    return (
        <header className="mb-10">
            <section className="relative mb-10 max-w-4xl overflow-hidden rounded-md border border-gray-800 bg-[#0d0d10]/80 p-6 shadow-[0_0_30px_#ff1a2e14] sm:p-8">
                <span className="absolute inset-y-0 left-0 w-1 bg-[#ff1a2e] shadow-[0_0_12px_#ff1a2e]" />

                <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#ff4a5c]">
                    Diário de sobrevivência
                </p>
                <h1 className="titulo-glitch mb-4 inline-block text-4xl font-bold text-gray-100 sm:text-5xl">
                    Guia do Look Outside
                </h1>

                <p className="leading-relaxed text-gray-400">
                    O Look Outside é um jogo de RPG cujo objetivo é sobreviver e descobrir o que
                    está acontecendo no mundo lá fora. Para isso, o jogador deve sobreviver por 15
                    dias e explorar todo o seu prédio, onde encontrará monstros, chefes e criaturas
                    com quem pode interagir para recrutar, comprar itens ou simplesmente entender o
                    que aconteceu com elas através de diálogos. Nesse mundo, a maioria das pessoas
                    foi transformada em monstros terríveis que atacam sem pensar, mas há também
                    monstros que ainda mantêm a consciência e a memória intactas. Este guia vai
                    ajudar você a entender, etapa por etapa, o que fazer para descobrir o que está
                    acontecendo lá fora.
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                    {tags.map((t) => (
                        <span
                            key={t}
                            className="rounded-sm border border-gray-700 bg-[#16161a] px-3 py-1 text-xs uppercase tracking-widest text-gray-300"
                        >
                            {t}
                        </span>
                    ))}
                </div>
            </section>

            <div className="flex items-center gap-5 pb-6">
                <svg
                    viewBox="0 0 16 16"
                    className="h-14 w-14 text-gray-400 [filter:drop-shadow(0_0_6px_#ff1a2e66)]"
                    fill="currentColor"
                    shapeRendering="crispEdges"
                    aria-hidden="true"
                >
                    <rect x="3" y="1" width="10" height="2" />
                    <rect x="4" y="3" width="8" height="4" />
                    <rect x="5" y="7" width="6" height="2" />
                    <rect x="1" y="2" width="2" height="1" />
                    <rect x="1" y="3" width="1" height="3" />
                    <rect x="2" y="6" width="2" height="1" />
                    <rect x="13" y="2" width="2" height="1" />
                    <rect x="14" y="3" width="1" height="3" />
                    <rect x="12" y="6" width="2" height="1" />
                    <rect x="7" y="9" width="2" height="3" />
                    <rect x="5" y="12" width="6" height="1" />
                    <rect x="4" y="13" width="8" height="2" />
                </svg>
                <div>
                    <h2 className="text-3xl font-bold text-gray-100">Objetivos</h2>
                    <p className="text-gray-400">
                        Complete objetivos, descubra segredos e veja tudo o que Look Outside tem a
                        oferecer.
                    </p>
                </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-[#ff1a2e] via-gray-700 to-transparent" />
        </header>
    );
}