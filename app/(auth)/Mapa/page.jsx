import Header from "../../componentes/PageIni/Header";
import MapaInterativo from "../../componentes/MapaC/MapaInterativo";

export default function Mapa() {
    return (
        <div className="min-h-screen bg-[#100D18] text-white">
            <Header type="principal" />
            <main>
                <MapaInterativo />
            </main>
        </div>
    );
}