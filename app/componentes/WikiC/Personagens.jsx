const listas = [
  {
    titulo: "Comerciantes",
    personagens: ["Curio Merchant", "Emmanuel", "Eugene", "Gamer", "General Trader", "Gracie", "Gun Trader", "Kaeley", "Kevin", "Larry", "Memorial", "Morton", "Mutt", "Rat Guardian", "Rat Hole", "Stuart", "Tickle", "Tough Guy"],
  },
  {
    titulo: "Recrutáveis",
    personagens: ["Aster", "Audrey", "Dan", "Ernest", "Hellen", "Joel", "Leigh", "Lyle", "Monty", "Morton", "Papineau", "Phillippe", "Rat Child", "Roaches", "Sophie", "Spine", "The Spider", "Xaria", "Shadow"],
  },
  {
    titulo: "NPCs de conversação",
    personagens: ["Alex", "Alice", "Ambrose", "Aurelius", "Benjamin", "Bernadette", "Beryl", "Carlos", "Charan", "Charlie", "Claire", "Clint", "Clémence", "Coralie", "Darryl", "David", "Danielle", "Florence", "Father Andrew", "Frederic", "Ghislain", "Harriet", "Henri", "Hobbs", "Jacob", "Jasper", "Jean-Pierre", "Jeanne", "Juicebox", "Lisa", "Louis", "Ludovic", "Madison", "Marc-André", "Marshall", "Maurice", "Michael", "Mr. Henderson", "Musette", "Nestor", "Norm", "Oliver", "Pierre", "Rafta", "Rana", "Robert", "Roxie", "Scout", "Sapper", "Simon", "Summer", "Sybil", "Sylvain", "Thomas", "Tristan", "Victor", "Vincent", "William", "Zachary"],
  },

];

export default function Personagens() {
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold">Personagens</h1>

      <div className="grid gap-6 md:grid-cols-3">
        {listas.map((lista) => (
          <section key={lista.titulo}>
            <h2 className="mb-2 border-b border-gray-500 pb-1 text-lg font-bold">
              {lista.titulo}
            </h2>

            <ul className="space-y-1">
              {lista.personagens.map((nome) => (
                <li key={nome}>{nome}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}