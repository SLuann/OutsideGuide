import Header from "../../componentes/PageIni/Header";
import Sidebar from "../../componentes/WikiC/Sidebar";

export default function WikiPage() {
  return (
    <div className="flex h-screen flex-col">
      <Header type="principal" />

      <Sidebar>
        <h1 className="text-2xl font-bold">Wiki</h1>
        <p>Aqui fica o conteúdo da página.</p>
      </Sidebar>
    </div>
  );
}