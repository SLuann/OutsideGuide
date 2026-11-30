export default function Conexoes({ objetivos, cumpridos, largura, altura, celula, tamanhoNo }) {
  const raio = tamanhoNo / 2;

  function centro(obj) {
    return { x: obj.x * celula + celula / 2, y: obj.y * celula + celula / 2 };
  }

  function desenharCaminho(origem, destino) {
    const a = centro(origem);
    const b = centro(destino);

    if (destino.y === origem.y) {
      const dir = destino.x > origem.x ? 1 : -1;
      return `M ${a.x + dir * raio} ${a.y} H ${b.x - dir * raio}`;
    }

    const dir = destino.y > origem.y ? 1 : -1;
    const inicioY = a.y + dir * raio;
    const fimY = b.y - dir * raio;

    if (destino.x === origem.x) {
      return `M ${a.x} ${inicioY} V ${fimY}`;
    }

    const meioY = (inicioY + fimY) / 2;
    return `M ${a.x} ${inicioY} V ${meioY} H ${b.x} V ${fimY}`;
  }

  const linhas = [];
  objetivos.forEach((destino) => {
    destino.requer.forEach((idOrigem) => {
      const origem = objetivos.find((o) => o.id === idOrigem);
      if (!origem) return;
      linhas.push({
        chave: `${idOrigem}-${destino.id}`,
        caminho: desenharCaminho(origem, destino),
        ativa: destino.marco
          ? cumpridos.includes(destino.id)
          : cumpridos.includes(idOrigem),
      });
    });
  });

  return (
    <svg
      className="absolute inset-0 pointer-events-none"
      width={largura}
      height={altura}
      shapeRendering="crispEdges"
      style={{ overflow: "visible" }}
    >
      {linhas.map((l) => (
        <path
          key={l.chave}
          d={l.caminho}
          fill="none"
          strokeWidth="4"
          strokeLinejoin="miter"
          stroke={l.ativa ? "#ff1a2e" : "#3a3a42"}
          style={l.ativa ? { filter: "drop-shadow(0 0 5px #ff1a2e)" } : undefined}
        />
      ))}
    </svg>
  );
}