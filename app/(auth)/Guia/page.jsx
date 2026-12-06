import Header from "../../componentes/PageIni/Header";
import CabecalhoGuia from "../../componentes/GuiaC/CabecalhoGuia";
import PainelObjetivos from "../../componentes/GuiaC/PainelObjetivos";

export default function Guia() {
    return (
        <div className="min-h-screen fundo-guia">
            <Header type="principal" />
            <main className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-6">
                <CabecalhoGuia />
                <PainelObjetivos />
            </main>
        </div>
    );
}