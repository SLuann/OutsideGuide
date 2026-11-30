"use client";

import { useState } from "react";

const categorias = [
  {
    nome: "Personagens",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Personagens</h1>
        <p>Aqui ficam as informações sobre os personagens.</p>
      </div>
    ),
  },
  {
    nome: "Item",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Itens</h1>
        <p>Aqui ficam as informações sobre os itens.</p>
      </div>
    ),
  },
  {
    nome: "Criaturas",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Criaturas</h1>
        <p>Aqui ficam as informações sobre as criaturas.</p>
      </div>
    ),
  },
  {
    nome: "Recrutáveis",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Recrutáveis</h1>
        <p>Aqui ficam as informações sobre os recrutáveis.</p>
      </div>
    ),
  },
  {
    nome: "Crafting",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Crafting</h1>
        <p>Aqui ficam as informações sobre os craftings.</p>
      </div>
    ),
  },
  {
    nome: "Videogames e habilidades",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Videogames e Habilidades</h1>
        <p>Aqui ficam as informações sobre os videogames e suas respectivas habilidades.</p>
      </div>
    ),
  },
  {
    nome: "Discos",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Discos</h1>
        <p>Aqui ficam as informações sobre os discos.</p>
      </div>
    ),
  },
  {
    nome: "Armas",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Armas</h1>
        <p>Aqui ficam as informações sobre as armas.</p>
      </div>
    ),
  },
  {
    nome: "Estados e efeitos",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Estados e efeitos</h1>
        <p>Aqui ficam as informações sobre os estados e efeitos.</p>
      </div>
    ),
  },
  {
    nome: "Finais",
    conteudo: (
      <div>
        <h1 className="text-2xl font-bold">Finais</h1>
        <p>Aqui ficam as informações sobre os finais.</p>
      </div>
    ),
  },
];

export default function Sidebar({ children }) {
  const [aberta, setAberta] = useState(true);
  const [selecionada, setSelecionada] = useState(null);

  const categoriaAtual = categorias.find((c) => c.nome === selecionada);

  return (
    <div className="flex min-h-0 flex-1 bg-black text-white">
      {aberta && (
        <aside className="w-48 overflow-y-auto bg-gray-700 p-4 [scrollbar-width:thin] [scrollbar-color:var(--color-gray-500)_var(--color-gray-700)]">
          <h2 className="mb-4 text-center font-bold">Categoria</h2>

          {categorias.map((categoria) => (
            <button
              key={categoria.nome}
              onClick={() => setSelecionada(categoria.nome)}
              className={`mb-3 w-full rounded p-2 font-bold hover:bg-gray-400 ${
                selecionada === categoria.nome ? "bg-gray-400" : "bg-gray-500"
              }`}
            >
              {categoria.nome}
            </button>
          ))}
        </aside>
      )}

      <button
        onClick={() => setAberta(!aberta)}
        className="m-2 h-8 w-8 rounded bg-blue-100 font-bold text-blue-900"
      >
        {aberta ? "<" : ">"}
      </button>

      <main className="flex-1 overflow-y-auto p-4">
        {categoriaAtual ? categoriaAtual.conteudo : children}
      </main>
    </div>
  );
}