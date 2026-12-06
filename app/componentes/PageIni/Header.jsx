import Image from "next/image";
import Link from "next/link";
import { Cinzel } from "next/font/google";
import logo from "../../assets/imagens/logo.png";
import { Rotas } from "../../../lib/rotas";

const cinzel = Cinzel({ subsets: ["latin"] });

function NavLink({ href, children }) {
    return (
        <Link
            href={href}
            className={`${cinzel.className} group relative text-xs uppercase tracking-[0.25em] text-white/70 transition duration-300 hover:text-white hover:[text-shadow:0_0_10px_#a855f7]`}
        >
            {children}
            <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gradient-to-r from-purple-500 to-[#A51F3B] shadow-[0_0_8px_#a855f7] transition-all duration-300 group-hover:w-full" />
        </Link>
    );
}

const linksMenu = [
    { nome: "Wiki", rota: "/Wiki" },
    { nome: "Mapa", rota: "/Mapa" },
    { nome: "Posts", rota: "/Posts" },
    { nome: "Guia", rota: "/Guia" },
];

function Logo() {
    return (
        <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
            {/* halo vermelho atrás da logo */}
            <span className="absolute inset-0 rounded-full bg-[#A51F3B]/30 blur-lg transition duration-300 group-hover:bg-[#A51F3B]/60" />
            <Image
                src={logo}
                alt="Logo The Outside Guide"
                width={48}
                height={48}
                loading="eager"
                className="relative h-12 w-12 object-contain drop-shadow-[0_0_6px_rgba(165,31,59,0.6)] transition duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_#A51F3B]"
            />
        </div>
    );
}

export default function Header({ type = "default" }) {
    if (type === "principal") {
    return (
        <header className="sticky top-0 z-50 border-b border-purple-500/20 bg-[#0A0710]/90 backdrop-blur-md">
            <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-center gap-5 px-4 md:gap-14">
                <nav className="flex items-center gap-5 md:gap-9">
                    <NavLink href="/Posts">Posts</NavLink>
                    <NavLink href="/Mapa">Mapa</NavLink>
                </nav>

                <Link href="/Principal" className="group flex items-center gap-3">
                    <Logo />
                    <span className={`${cinzel.className} hidden text-center text-lg font-bold leading-5 tracking-wide text-white sm:block`}>
                        The Outside <br /> <span className="text-[#A51F3B]">Guide</span>
                    </span>
                </Link>

                <nav className="flex items-center gap-5 md:gap-9">
                    <NavLink href="/Wiki">Wiki</NavLink>
                    <NavLink href="/Guia">Guia</NavLink>
                    <Link
                        href="/Perfil"
                        className="flex h-9 items-center rounded-md border border-[#A51F3B] bg-[#A51F3B]/10 px-4 text-xs uppercase tracking-[0.2em] text-white shadow-[0_0_12px_rgba(165,31,59,0.4)] transition duration-300 hover:bg-[#A51F3B]"
                    >
                        Perfil
                    </Link>
                </nav>
            </div>

            {/* linha neon na borda inferior */}
            <div className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent shadow-[0_0_12px_#a855f7]" />
        </header>
    );
}
    return(
        <header className="flex h-16 w-full items-center justify-between border-b border-purple-900 bg-[#100D18] px-4">
            
            <div className="group flex items-center gap-3">
                <Logo />
                <span className={`${cinzel.className} text-2xl font-bold text-white`}>The Outside Guide</span>
            </div>

            <div className="flex items-center justify-end gap-3 px-2">
                <Link href={Rotas.Login} className="flex h-10 items-center justify-center rounded-lg border border-red-600 bg-transparent px-5 text-white transition duration-300 hover:bg-red-600/10 hover:brightness-125">
                    Entrar
                </Link>

            <Link href={Rotas.Registro} className="flex h-10 items-center justify-center rounded-lg bg-[#A51F3B] px-5 text-white transition duration-300 hover:brightness-125">
                    Cadastrar
            </Link>
            </div>

        </header>
    );
}