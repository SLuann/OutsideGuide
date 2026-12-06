import Link from "next/link";
import { Cinzel } from "next/font/google";
import Header from "../../componentes/PageIni/Header";
import { Rotas } from "../../../lib/rotas";

const cinzel = Cinzel({ subsets: ["latin"] });

const numeros = [
    { valor: "15", rotulo: "Dias de jogo" },
    { valor: "4", rotulo: "Ferramentas" },
    { valor: "1", rotulo: "Prédio para explorar" },
];

const ferramentas = [
    {
        id: "01",
        nome: "Wiki",
        resumo: "A enciclopédia do desconhecido.",
        texto: "Reúne tudo o que existe no jogo: discos, itens e fenômenos sobrenaturais, cada um com sua própria página.",
        como: ["Busque pelo nome do que você encontrou", "Leia o que é, onde aparece e como lidar", "Volte sempre que algo estranho surgir"],
        cor: { texto: "text-sky-400", borda: "border-sky-400/40", sombra: "shadow-[0_0_30px_rgba(56,189,248,0.2)]", halo: "bg-sky-500/30" },
    },
    {
        id: "02",
        nome: "Mapa",
        resumo: "O prédio por dentro.",
        texto: "Mostra os andares e apartamentos do prédio para você saber onde está e o que ainda falta explorar.",
        como: ["Escolha um andar", "Veja os apartamentos e o que há em cada um", "Planeje o caminho antes de sair"],
        cor: { texto: "text-emerald-400", borda: "border-emerald-400/40", sombra: "shadow-[0_0_30px_rgba(52,211,153,0.2)]", halo: "bg-emerald-500/30" },
    },
    {
        id: "03",
        nome: "Posts",
        resumo: "Vozes de quem está lá fora.",
        texto: "Espaço da comunidade para compartilhar teorias, descobertas e dicas sobre o jogo.",
        como: ["Leia o que outros jogadores encontraram", "Publique suas próprias descobertas", "Compare teorias antes de decidir"],
        cor: { texto: "text-purple-400", borda: "border-purple-400/40", sombra: "shadow-[0_0_30px_rgba(192,132,252,0.2)]", halo: "bg-purple-500/30" },
    },
    {
        id: "04",
        nome: "Guia",
        resumo: "Dia após dia, objetivo por objetivo.",
        texto: "Os 15 dias do jogo numa árvore de objetivos. Cumpra todos os objetivos de um dia para liberar o seguinte.",
        como: ["Abra o dia em que você está", "Cumpra os objetivos em qualquer ordem", "Ao concluir todos, o próximo dia é liberado"],
        cor: { texto: "text-red-500", borda: "border-red-500/40", sombra: "shadow-[0_0_30px_rgba(239,68,68,0.2)]", halo: "bg-red-600/30" },
    },
];

const passos = [
    { n: "1", titulo: "Abra o jogo", texto: "Comece o Look Outside e deixe o site aberto ao lado." },
    { n: "2", titulo: "Veja o dia", texto: "No Guia, confira os objetivos do dia em que você está." },
    { n: "3", titulo: "Consulte", texto: "Use o Mapa e a Wiki quando encontrar algo estranho." },
    { n: "4", titulo: "Avance", texto: "Cumpra todos os objetivos para liberar o próximo dia." },
];

export default function Principal() {
    return (
        <div className="min-h-screen bg-[#100D18] text-white">
            <Header type="principal" />

            <main>
                {/* HERO */}
                <section className="relative overflow-hidden px-6 py-24 text-center">
                    <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-[36rem] -translate-x-1/2 rounded-full bg-purple-700/20 blur-3xl" />
                    <div className="pointer-events-none absolute -bottom-20 left-1/4 h-60 w-60 rounded-full bg-[#A51F3B]/20 blur-3xl" />

                    <div className="relative mx-auto max-w-3xl">
                        <h1 className={`${cinzel.className} mt-4 text-4xl font-bold leading-tight md:text-6xl`}>
                            Seu guia para o que está <span className="text-[#A51F3B]">lá fora</span>
                        </h1>
                        <p className="mx-auto mt-6 max-w-xl text-white/70">
                            O The Outside Guide reúne objetivos, mapa e informações do Look Outside para você
                            sobreviver aos 15 dias sem se perder no desconhecido.
                        </p>
                        <div className="mt-8 flex flex-wrap justify-center gap-4">
                            <Link href={Rotas.Guia} className="flex h-11 items-center rounded-lg bg-[#A51F3B] px-6 shadow-[0_0_18px_rgba(165,31,59,0.5)] transition duration-300 hover:brightness-125">
                                Começar pelo Guia
                            </Link>
                            <Link href={Rotas.Wiki} className="flex h-11 items-center rounded-lg border border-purple-700 px-6 transition duration-300 hover:border-purple-400 hover:bg-purple-500/10">
                                Abrir a Wiki
                            </Link>
                        </div>
                    </div>
                </section>

                {/* NÚMEROS */}
                <section className="border-y border-purple-900 bg-[#0B0911] px-6 py-10">
                    <div className="mx-auto grid max-w-4xl grid-cols-3 gap-4 text-center">
                        {numeros.map((item) => (
                            <div key={item.rotulo}>
                                <p className={`${cinzel.className} text-3xl font-bold text-[#A51F3B] md:text-5xl`}>{item.valor}</p>
                                <p className="mt-1 text-xs uppercase tracking-widest text-white/60 md:text-sm">{item.rotulo}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* FERRAMENTAS */}
                <section className="mx-auto max-w-5xl px-6 py-20">
                    <h2 className={`${cinzel.className} text-center text-2xl font-bold md:text-3xl`}>O que você encontra aqui</h2>

                    <div className="mt-14 space-y-24">
                        {ferramentas.map((f, i) => (
                            <article key={f.id} className="grid items-center gap-10 md:grid-cols-2">
                                <div className={`relative flex h-56 flex-col items-center justify-center overflow-hidden rounded-2xl border bg-[#171224] ${f.cor.borda} ${f.cor.sombra} ${i % 2 ? "md:order-2" : ""}`}>
                                    <span className={`absolute h-32 w-32 rounded-full blur-3xl ${f.cor.halo}`} />
                                    <span className="relative text-xs tracking-[0.4em] text-white/40">{f.id}</span>
                                    <span className={`${cinzel.className} neon-piscar relative text-6xl font-bold [text-shadow:0_0_20px_currentColor] ${f.cor.texto}`}>
                                        {f.nome}
                                    </span>
                                </div>

                                <div>
                                    <p className={`text-xs uppercase tracking-[0.3em] ${f.cor.texto}`}>{f.resumo}</p>
                                    <p className="mt-3 text-white/75">{f.texto}</p>
                                    <h3 className="mt-6 text-xs uppercase tracking-[0.3em] text-white/40">Como funciona</h3>
                                    <ol className="mt-3 space-y-2.5">
                                        {f.como.map((item, n) => (
                                            <li key={item} className="flex gap-3 text-sm text-white/70">
                                                <span className={`font-bold ${f.cor.texto}`}>{n + 1}.</span>
                                                {item}
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                {/* COMO USAR COM O JOGO */}
                <section className="bg-[#0B0911] px-6 py-20">
                    <div className="mx-auto max-w-5xl">
                        <h2 className={`${cinzel.className} text-center text-2xl font-bold md:text-3xl`}>Como usar junto ao jogo</h2>
                        <div className="mt-10 grid gap-6 md:grid-cols-4">
                            {passos.map((p) => (
                                <div key={p.n} className="relative rounded-xl border border-purple-900/70 p-6">
                                    <span className={`${cinzel.className} text-4xl font-bold text-[#A51F3B]/80`}>{p.n}</span>
                                    <h3 className="mt-2 font-semibold">{p.titulo}</h3>
                                    <p className="mt-2 text-sm text-white/65">{p.texto}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}