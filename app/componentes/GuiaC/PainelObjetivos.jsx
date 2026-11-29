"use client";

import { useEffect, useRef, useState } from "react";
import { dias, montarArvore } from "../../../lib/objetivos";
import AbasDias from "./AbasDias";
import AreaArrastavel from "./AreaArrastavel";
import BarraProgresso from "./BarraProgresso";
import Conexoes from "./Conexoes";
import DicaObjetivo from "./DicaObjetivo";
import NoObjetivo from "./NoObjetivo";
import PainelConquista from "./PainelConquista";

const CELULA = 112;
const TAMANHO_NO = 64;
const MARGEM = (CELULA - TAMANHO_NO) / 2;
const CHAVE_STORAGE = "look-outside:guia";

const { nos, faixas } = montarArvore();

function calcularStatus(no, concluidos) {
  if (concluidos.includes(no.id)) return "cumprido";
  if (no.marco) return "bloqueado";
  const requisitosOk = no.requer.every((id) => concluidos.includes(id));
  return requisitosOk ? "disponivel" : "bloqueado";
}

export default function PainelObjetivos() {
  const [cumpridos, setCumpridos] = useState([]);
  // { "marco-1": "12/11/2026", ... } na ordem em que foram conquistados (Talvez dê errado espero que não kkk)
  const [datas, setDatas] = useState({});
  const [carregado, setCarregado] = useState(false);
  const [diaAtual, setDiaAtual] = useState(1);
  const viewportRef = useRef(null);

  useEffect(() => {
    try {
      const salvo = JSON.parse(localStorage.getItem(CHAVE_STORAGE));
      if (salvo) {
        setCumpridos(salvo.cumpridos ?? []);
        setDatas(salvo.datas ?? {});
      }
    } catch { }
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (!carregado) return;
    try {
      localStorage.setItem(CHAVE_STORAGE, JSON.stringify({ cumpridos, datas }));
    } catch { }
  }, [cumpridos, datas, carregado]);

  const marcosConcluidos = nos
    .filter((n) => n.marco && n.completa.every((id) => cumpridos.includes(id)))
    .map((n) => n.id);
  const concluidos = [...cumpridos, ...marcosConcluidos];

  const idsConquistas = Object.keys(datas);
  const idUltimaConquista = idsConquistas[idsConquistas.length - 1];
  const ultimaConquista = nos.find((n) => n.id === idUltimaConquista) ?? null;

  const maxX = nos.reduce((m, n) => Math.max(m, n.x), 0);
  const maxY = nos.reduce((m, n) => Math.max(m, n.y), 0);
  const largura = (Math.ceil(maxX) + 1) * CELULA;
  const altura = (Math.ceil(maxY) + 2) * CELULA;

  function marcar(objetivo) {
    if (cumpridos.includes(objetivo.id)) return;

    const novosCumpridos = [...cumpridos, objetivo.id];
    const novasDatas = { ...datas };
    const hoje = new Date().toLocaleDateString("pt-BR");

    nos
      .filter(
        (n) =>
          n.marco &&
          !novasDatas[n.id] &&
          n.completa.every((id) => novosCumpridos.includes(id))
      )
      .forEach((n) => {
        novasDatas[n.id] = hoje;
      });

    setCumpridos(novosCumpridos);
    setDatas(novasDatas);
  }

  function aoRolar(topo) {
    let atual = 1;
    faixas.forEach((f) => {
      if (f.y * CELULA <= topo + CELULA / 2) atual = f.numero;
    });
    setDiaAtual(atual);
  }

  function irParaDia(numero) {
    const faixa = faixas.find((f) => f.numero === numero);
    if (!faixa) return;
    viewportRef.current?.scrollTo({ top: faixa.y * CELULA, behavior: "smooth" });
  }

  return (
    <div className="flex w-full flex-col gap-6 lg:flex-row">
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <AbasDias
          dias={dias}
          diaAtual={diaAtual}
          cumpridos={cumpridos}
          onSelecionar={irParaDia}
        />

        <div className="relative">
          <AreaArrastavel
            viewportRef={viewportRef}
            onRolar={aoRolar}
            className="h-[560px]"
          >
            <div className="relative mx-auto" style={{ width: largura, height: altura }}>
              <Conexoes
                objetivos={nos}
                cumpridos={concluidos}
                largura={largura}
                altura={altura}
                celula={CELULA}
                tamanhoNo={TAMANHO_NO}
              />

              {faixas.map((f) => (
                <div
                  key={f.numero}
                  className="absolute flex items-center whitespace-nowrap text-sm uppercase tracking-widest text-gray-400"
                  style={{
                    left: largura,
                    top: f.yObjetivos * CELULA + MARGEM,
                    height: TAMANHO_NO,
                  }}
                >
                  {f.titulo}
                </div>
              ))}

              {nos.map((no) => {
                const status = calcularStatus(no, concluidos);

                return (
                  <div
                    key={no.id}
                    className="group absolute"
                    style={{
                      left: no.x * CELULA + MARGEM,
                      top: no.y * CELULA + MARGEM,
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <NoObjetivo
                        objetivo={no}
                        status={status}
                        onClick={no.marco ? undefined : marcar}
                      />
                      {no.marco && status === "cumprido" && (
                        <span className="whitespace-nowrap rounded-full border border-[#ff1a2e] px-3 py-0.5 text-sm text-[#ff1a2e]">
                          Concluído
                        </span>
                      )}
                    </div>

                    {!no.marco && (
                      <div className="absolute left-full top-0 z-50 hidden pl-3 group-hover:block">
                        <DicaObjetivo no={no} status={status} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </AreaArrastavel>

          {/* degradês nas bordas indicando que dá para arrastar */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-10"
            style={{ background: "linear-gradient(to bottom, #08080a, transparent)" }}
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-10"
            style={{ background: "linear-gradient(to top, #08080a, transparent)" }}
          />
        </div>

        <BarraProgresso concluidos={concluidos.length} total={nos.length} />
      </div>

      <PainelConquista
        conquista={ultimaConquista}
        data={ultimaConquista ? datas[ultimaConquista.id] : null}
      />
    </div>
  );
}