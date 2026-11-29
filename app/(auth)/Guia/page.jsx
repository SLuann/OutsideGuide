import Header from "../../componentes/PageIni/Header";
import CabecalhoGuia from "../../componentes/GuiaC/CabecalhoGuia";
import PainelObjetivos from "../../componentes/GuiaC/PainelObjetivos";

export default function Guia() {
    return (
        <div className="min-h-screen fundo-guia">
            <Header type="principal" />
            <main className="mx-auto max-w-6xl px-6 py-10">
                <CabecalhoGuia />
                <PainelObjetivos />
            </main>
        </div>
    );
}