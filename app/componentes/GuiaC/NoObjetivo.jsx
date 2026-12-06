"use client";

const temas = {
  cumprido: { borda: "#ff1a2e", fundo: "#2a0a10", cor: "#ffffff", brilho: "#ff1a2e" },
  disponivel: { borda: "#9ca3af", fundo: "#1c1c20", cor: "#e5e7eb", brilho: "#9ca3af66" },
  bloqueado: { borda: "#4b4b52", fundo: "#111114", cor: "#6b6b73", brilho: null },
};

function chanfro(n) {
  return `polygon(${n}px 0, calc(100% - ${n}px) 0, 100% ${n}px, 100% calc(100% - ${n}px), calc(100% - ${n}px) 100%, ${n}px 100%, 0 calc(100% - ${n}px), 0 ${n}px)`;
}

function Conteudo({ objetivo, status }) {
  if (status === "bloqueado") return "?";
  if (objetivo.icone) {
    return (
      <img
        src={objetivo.icone}
        alt={objetivo.nome}
        className="h-8 w-8 [image-rendering:pixelated]"
      />
    );
  }
  return objetivo.rotulo ?? null;
}

export default function NoObjetivo({ objetivo, status, onClick }) {
  const tema = temas[status];
  const clicavel = !objetivo.marco && status !== "bloqueado";

  const moldura = (
    <div
      className="h-16 w-16 transition"
      style={{ filter: tema.brilho ? `drop-shadow(0 0 8px ${tema.brilho})` : "none" }}
    >
      <div
        className="relative h-full w-full"
        style={{ clipPath: chanfro(10), background: tema.borda }}
      >
        <div
          className="absolute inset-[3px] flex items-center justify-center text-2xl font-bold"
          style={{ clipPath: chanfro(8), background: tema.fundo, color: tema.cor }}
        >
          <Conteudo objetivo={objetivo} status={status} />
        </div>
      </div>
    </div>
  );

  if (objetivo.marco) return moldura;

  return (
    <button
      type="button"
      onClick={() => clicavel && onClick?.(objetivo)}
      aria-label={status === "bloqueado" ? "Objetivo bloqueado" : objetivo.nome}
      className={`block ${clicavel ? "cursor-pointer hover:brightness-125" : "cursor-not-allowed"
        }`}
    >
      {moldura}
    </button>
  );
}