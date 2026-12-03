"use client";

import { useState } from "react";
import Image from "next/image";
import { andares } from "../../../lib/mapas";

export default function MapaInterativo() {
    const [andarId, setAndarId] = useState("f1");
    const andar = andares.find((a) => a.id === andarId);

    return (
        <section className="mx-auto max-w-6xl px-4 py-8">
            {/* botões de andar */}
            <div className="flex flex-wrap justify-center gap-2">
                {andares.map((a) => (
                    <button
                        key={a.id}
                        onClick={() => setAndarId(a.id)}
                        className={`h-10 rounded-md border px-5 text-sm uppercase tracking-[0.2em] transition duration-300 ${
                            a.id === andarId
                                ? "border-[#A51F3B] bg-[#A51F3B] text-white shadow-[0_0_14px_rgba(165,31,59,0.5)]"
                                : "border-purple-900 text-white/70 hover:border-purple-500 hover:text-white"
                        }`}
                    >
                        {a.nome}
                    </button>
                ))}
            </div>

            {/* mapa */}
            <div className="relative mt-6 overflow-hidden rounded-xl border border-purple-900 bg-white">
                <Image src={andar.imagem} alt={`Mapa do ${andar.nome}`} className="block h-auto w-full" priority />
            </div>
        </section>
    );
}