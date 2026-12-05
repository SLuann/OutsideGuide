"use client";

import { useEffect, useState } from "react";
import { montarArvore } from "../../../lib/objetivos";
import BarraProgresso from "../GuiaC/BarraProgresso";

const CHAVE_STORAGE = "look-outside:guia";

const { nos } = montarArvore();

export default function Progresso() {
    const [cumpridos, setCumpridos] = useState([]);
    const [carregado, setCarregado] = useState(false);

    useEffect(() => {
        try {
            const salvo = JSON.parse(
                localStorage.getItem(CHAVE_STORAGE)
            );

            if (salvo) {
                setCumpridos(salvo.cumpridos ?? []);
            }
        } catch (error) {
            console.error("Erro ao carregar progresso:", error);
        } finally {
            setCarregado(true);
        }
    }, []);

    // Calcula os marcos concluídos, seguindo a lógica do painel
    const marcosConcluidos = nos
        .filter(
            (n) =>
                n.marco &&
                n.completa.every((id) => cumpridos.includes(id))
        )
        .map((n) => n.id);

    const concluidos = [...cumpridos, ...marcosConcluidos];

    return (
        <section className="flex flex-col w-full bg-[#111111] border border-[#481658] text-[#F0EAE2] 
        gap-4 shadow-lg shadow-[#481658] z-10 rounded-lg px-2 pb-3">
            <h1 className="text-2xl font-bold">Progresso</h1>

            <h2>Seu progresso no guia do The Outside Guide:</h2>

            {carregado ? (
                <BarraProgresso
                    concluidos={concluidos.length}
                    total={nos.length}
                />
            ) : (
                <p>Carregando progresso...</p>
            )}
        </section>
    );
}