"use client";
import { slug } from "../../../lib/slug";

function Secao({ id, titulo, children }) {
    return (
        <section id={id} className="mt-14 scroll-mt-24">
            <h2 className="mb-6 border-b border-purple-900 pb-3 text-2xl tracking-wide text-white">
                {titulo}
            </h2>
            {children}
        </section>
    );
}

function Paragrafos({ textos }) {
    return (textos ?? []).map((t, i) => (
        <p key={i} className="mt-3 max-w-3xl leading-relaxed text-white/75">
            {t}
        </p>
    ));
}

function Lista({ titulo, itens }) {
    return (
        <div className="mt-4">
            <h4 className="mb-2 text-sm font-medium text-white">{titulo}</h4>
            <ul className="space-y-1 border-l-2 border-[#A51F3B] pl-4 text-white/75">
                {itens.map((item, i) => (
                    <li key={i}>{item}</li>
                ))}
            </ul>
        </div>
    );
}

function Tabela({ colunas, linhas }) {
    return (
        <div className="overflow-x-auto rounded-lg border border-purple-900">
            <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-[#100D18] text-xs text-white/60">
                    <tr>
                        {colunas.map((c) => (
                            <th key={c} className="px-3 py-2 font-medium">
                                {c}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {linhas.map((linha, i) => (
                        <tr key={i} className="border-t border-purple-900/60 text-white/80">
                            {linha.map((cel, j) => (
                                <td
                                    key={j}
                                    className={`px-3 py-2 ${j === 0 ? "font-medium text-white" : ""}`}
                                >
                                    {cel}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function CartaInimigo({ criatura, colunasStats }) {
    const campos = [
        ["Resistências", criatura.resistencias, "text-sky-300"],
        ["Fraquezas", criatura.fraquezas, "text-[#ff6b86]"],
        ["Drops", criatura.drops, "text-emerald-300"],
        ["EXP", criatura.exp, "text-amber-300"],
    ].filter(([, valor]) => valor);

    return (
        <article className="rounded-xl border border-purple-900 bg-[#100D18] p-4">
            <h4 className="text-lg text-white">{criatura.nome}</h4>
            <p className="mt-2 leading-relaxed text-white/75">{criatura.descricao}</p>

            <div className="mt-3 space-y-1 text-sm">
                {campos.map(([rotulo, valor, cor]) => (
                    <p key={rotulo}>
                        <span className={`font-medium ${cor}`}>{rotulo}: </span>
                        <span className="text-white/80">{valor}</span>
                    </p>
                ))}
            </div>

            {criatura.linhas && (
                <div className="mt-4">
                    <Tabela
                        colunas={[criatura.rotulo ?? "Criatura", ...colunasStats]}
                        linhas={criatura.linhas}
                    />
                </div>
            )}
        </article>
    );
}

export default function ConteudoAndar({ dados, destaque }) {
    const {
        visaoGeral,
        locais,
        maquina,
        itens,
        personagens,
        inimigos,
        progressao,
        missoes,
        notas,
        colunasStats,
        tituloLocais,
        tituloInimigos,
    } = dados;

    const nomeLocais = tituloLocais ?? "Locais e apartamentos";
    const nomeInimigos = tituloInimigos ?? "Inimigos";

    const indice = [
        ["visao-geral", "Visão geral"],
        ["locais", nomeLocais],
        itens && ["itens", "Itens e objetos"],
        ["personagens", "Personagens e NPCs"],
        ["inimigos", "Inimigos"],
        progressao && ["progressao", "Progressão"],
        missoes && ["missoes", "Missões e objetivos"],
        ["notas", "Observações"],
    ].filter(Boolean);

    return (
        <div className="mx-auto max-w-6xl px-4 pb-20">
            {/* índice */}
            <nav className="mt-10 flex flex-wrap gap-2">
                {indice.map(([id, nome]) => (
                    <a
                        key={id}
                        href={`#${id}`}
                        className="rounded-md border border-purple-900 px-4 py-2 text-sm text-white/70 transition duration-300 hover:border-purple-500 hover:text-white"
                    >
                        {nome}
                    </a>
                ))}
            </nav>

            {/* 1. visão geral */}
            <Secao id="visao-geral" titulo="Visão geral">
                <Paragrafos textos={visaoGeral.paragrafos} />
                <Lista titulo={visaoGeral.listaTitulo} itens={visaoGeral.lista} />
                {visaoGeral.cronologia && (
                    <>
                        <h3 className="mb-3 mt-8 text-lg text-white">{visaoGeral.cronologia.titulo}</h3>
                        <Tabela
                            colunas={visaoGeral.cronologia.colunas}
                            linhas={visaoGeral.cronologia.linhas}
                        />
                    </>
                )}
            </Secao>

            {/* 2. locais */}
            <Secao id="locais" titulo={nomeLocais}>
                <div className="grid gap-4 md:grid-cols-2">
                    {locais.map((local) => (
                        <article
                            key={local.nome}
                            id={slug(local.nome)}
                            className={`scroll-mt-24 rounded-xl border bg-[#100D18] p-5 transition-all duration-700 ${
                                destaque === slug(local.nome)
                                    ? "border-[#ff2a4d] shadow-[0_0_20px_rgba(255,42,77,0.9),0_0_60px_rgba(255,42,77,0.5)]"
                                    : "border-purple-900"
                            }`}
                        >
                            {local.lado && (
                                <p className="mb-1 text-xs text-white/50">{local.lado}</p>
                            )}
                            <h3 className="text-lg text-white">{local.nome}</h3>
                            {local.abertura && (
                                <p className="mt-1 text-sm font-medium text-[#ff6b86]">
                                    Abertura: {local.abertura}
                                </p>
                            )}
                            <Paragrafos textos={local.paragrafos} />
                            {(local.listas ?? []).map((l) => (
                                <Lista key={l.titulo} titulo={l.titulo} itens={l.itens} />
                            ))}
                            {local.observacao && (
                                <p className="mt-4 border-l-2 border-purple-500 pl-3 text-sm text-white/70">
                                    {local.observacao}
                                </p>
                            )}
                        </article>
                    ))}
                </div>

                {maquina && (
                    <div className="mt-6 rounded-xl border border-purple-900 bg-[#100D18] p-5">
                        <h3 className="text-lg text-white">{maquina.nome}</h3>
                        <Paragrafos textos={maquina.paragrafos} />
                        <div className="mt-4">
                            <Tabela colunas={maquina.colunas} linhas={maquina.linhas} />
                        </div>
                    </div>
                )}
            </Secao>

            {/* itens e objetos */}
            {itens && (
                <Secao id="itens" titulo="Itens e objetos importantes">
                    <Tabela colunas={itens.colunas} linhas={itens.linhas} />
                </Secao>
            )}

            {/* 3. personagens */}
            <Secao id="personagens" titulo="Personagens e NPCs">
                <Tabela colunas={personagens.colunas} linhas={personagens.linhas} />
                {personagens.observacao && (
                    <p className="mt-4 border-l-2 border-purple-500 pl-3 text-sm text-white/70">
                        {personagens.observacao}
                    </p>
                )}
                {personagens.detalhes && (
                    <div className="mt-8">
                        <h3 className="mb-4 text-lg text-white">Informações adicionais</h3>
                        <div className="grid gap-4 md:grid-cols-2">
                            {personagens.detalhes.map((d) => (
                                <article
                                    key={d.nome}
                                    className="rounded-xl border border-purple-900 bg-[#100D18] p-4"
                                >
                                    <h4 className="text-white">{d.nome}</h4>
                                    <p className="mt-2 leading-relaxed text-white/75">{d.texto}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                )}
            </Secao>

            {/* 4. inimigos */}
            <Secao id="inimigos" titulo={nomeInimigos}>
                {inimigos.map((grupo) => (
                    <div key={grupo.area} className="mt-10 first:mt-0">
                        <h3 className="text-xl text-white">{grupo.area}</h3>
                        {grupo.intro && (
                            <p className="mt-2 max-w-3xl text-white/75">{grupo.intro}</p>
                        )}
                        <div className="mt-4 grid gap-4 lg:grid-cols-2">
                            {grupo.criaturas.map((c) => (
                                <CartaInimigo key={c.nome} criatura={c} colunasStats={colunasStats} />
                            ))}
                        </div>
                        {grupo.nota && (
                            <p className="mt-4 border-l-2 border-purple-500 pl-3 text-sm text-white/70">
                                {grupo.nota}
                            </p>
                        )}
                    </div>
                ))}
            </Secao>

            {/* progressão */}
            {progressao && (
                <Secao id="progressao" titulo="Progressão e eventos importantes">
                    <Paragrafos textos={progressao.paragrafos} />
                    <ol className="mt-4 max-w-3xl list-decimal space-y-2 pl-6 text-white/75 marker:text-[#A51F3B]">
                        {progressao.passos.map((p, i) => (
                            <li key={i}>
                                <span className="font-medium text-white">{p.titulo}:</span> {p.texto}
                            </li>
                        ))}
                    </ol>
                    {progressao.observacao && (
                        <p className="mt-4 border-l-2 border-purple-500 pl-3 text-sm text-white/70">
                            {progressao.observacao}
                        </p>
                    )}
                </Secao>
            )}

            {/* missões */}
            {missoes && (
                <Secao id="missoes" titulo="Missões e objetivos">
                    <Tabela colunas={missoes.colunas} linhas={missoes.linhas} />
                </Secao>
            )}

            {/* 5. observações */}
            <Secao id="notas" titulo="Observações">
                <ul className="max-w-3xl list-disc space-y-2 pl-5 text-white/75">
                    {notas.map((n, i) => (
                        <li key={i}>{n}</li>
                    ))}
                </ul>
            </Secao>
        </div>
    );
}