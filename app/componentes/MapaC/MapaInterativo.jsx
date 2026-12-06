"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { andares } from "../../../lib/mapas";
import { slug } from "../../../lib/slug";
import ConteudoAndar from "./ConteudoAndar";

export default function MapaInterativo() {
    const [andarId, setAndarId] = useState("f1");
    const andar = andares.find((a) => a.id === andarId);
    const [expandido, setExpandido] = useState(false);
    const [destaque, setDestaque] = useState(null);
    const timer = useRef(null);

    function irParaLocal(nome) {
        const id = slug(nome);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        setDestaque(id);
        clearTimeout(timer.current);
        timer.current = setTimeout(() => setDestaque(null), 3000);
    }

    useEffect(() => {
        if (!expandido) return;
        const fechar = (e) => e.key === "Escape" && setExpandido(false);
        window.addEventListener("keydown", fechar);
        return () => window.removeEventListener("keydown", fechar);
    }, [expandido]);

    return (
        <section className="px-4 py-8">
            <div className="flex items-start gap-4">
                {/* janela de andares (fora do mapa) */}
                <div className="sticky top-24 flex w-36 shrink-0 flex-col gap-2 rounded-lg border border-purple-900 bg-[#100D18] p-2">
                    {andares.map((a) => (
                        <button
                            key={a.id}
                            onClick={() => setAndarId(a.id)}
                            className={`h-10 w-full rounded-md border px-2 text-xs uppercase tracking-[0.15em] transition duration-300 ${a.id === andarId
                                ? "border-[#A51F3B] bg-[#A51F3B] text-white shadow-[0_0_14px_rgba(165,31,59,0.5)]"
                                : "border-purple-900 text-white/70 hover:border-purple-500 hover:text-white"
                                }`}
                        >
                            {a.nome}
                        </button>
                    ))}
                </div>

                {/* coluna da direita: mapa + texto */}
                <div className="min-w-0 flex-1">
                    <div className="relative overflow-hidden rounded-xl border border-purple-900 bg-white">
                        <Image src={andar.imagem} alt={`Mapa do ${andar.nome}`} className="block h-auto w-full" priority />

                        {(andar.pontos ?? []).map((p) => {
                            const alinhamento =
                                p.x < 25 ? "left-0" : p.x > 75 ? "right-0" : "left-1/2 -translate-x-1/2";

                            return (
                                <button
                                    key={p.id}
                                    onClick={() => irParaLocal(p.nome)}
                                    style={{ left: `${p.x}%`, top: `${p.y}%` }}
                                    className="group absolute h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-[#A51F3B] shadow-[0_0_8px_rgba(0,0,0,0.6)] transition hover:scale-125"
                                >
                                    <span
                                        className={`pointer-events-none absolute bottom-full mb-2 hidden whitespace-nowrap rounded bg-[#100D18] px-2 py-1 text-xs text-white group-hover:block ${alinhamento}`}
                                    >
                                        {p.nome}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-3 flex justify-end">
                        <button
                            onClick={() => setExpandido(true)}
                            className="rounded-md border border-purple-900 px-4 py-2 text-xs uppercase tracking-[0.15em] text-white/70 transition duration-300 hover:border-purple-500 hover:text-white"
                        >
                            Expandir mapa
                        </button>
                    </div>

                    {andar.conteudo && <ConteudoAndar dados={andar.conteudo} destaque={destaque} />}
                </div>
            </div>

            {/* mapa expandido */}
            {expandido && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
                    onClick={() => setExpandido(false)}
                >
                    <button
                        onClick={() => setExpandido(false)}
                        className="absolute right-4 top-4 rounded-md border border-purple-900 bg-[#100D18] px-4 py-2 text-sm text-white/80 transition duration-300 hover:border-purple-500 hover:text-white"
                    >
                        Fechar
                    </button>
                    <Image
                        src={andar.imagem}
                        alt={`Mapa do ${andar.nome}`}
                        className="h-auto max-h-full w-auto max-w-full rounded-lg bg-white object-contain"
                        onClick={(e) => e.stopPropagation()}
                    />
                </div>
            )}
        </section>
    );
}