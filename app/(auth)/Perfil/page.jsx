"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { buscarPerfil, uploadAvatar, removerAvatar } from "../../../lib/perfil";
import { Rotas } from "../../../lib/rotas";

import PerfilF from "../../assets/imagens/PerfilF.jpg";
import InfoUser from "../../componentes/PerfilC/InfoUser";
import Progresso from "../../componentes/PerfilC/Progresso";
import Conquistas from "../../componentes/PerfilC/Conquistas";
import Link from "next/link";
import Image from "next/image";

export default function () {
    const router = useRouter();

    const inputAvatarRef = useRef(null);

    const [avatarCarregando, setAvatarCarregando] = useState(false);
    const [avatarErro, setAvatarErro] = useState("");
    const [removendoAvatar, setRemovendoAvatar] = useState(false);

    const [perfil, setPerfil] = useState(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    async function handleAvatarChange(e) {
        const arquivo = e.target.files?.[0];

        if (!arquivo) return;

        setAvatarErro("");
        setAvatarCarregando(true);

        try {
            const novaUrl = await uploadAvatar(arquivo);

            setPerfil((prev) => ({
                ...prev,
                avatar: novaUrl,
            }));

        } catch (error) {
            console.error("Erro ao atualizar avatar:", error);

            setAvatarErro(
                error.message || "Não foi possível atualizar sua imagem."
            );

        } finally {
            setAvatarCarregando(false);
            e.target.value = "";
        }
    }

    async function handleRemoverAvatar() {
        if (removendoAvatar || avatarCarregando) return;

        setAvatarErro("");
        setRemovendoAvatar(true);

        try {
            await removerAvatar();

            setPerfil((prev) => ({
                ...prev,
                avatar: null,
            }));

        } catch (error) {
            console.error("Erro ao remover avatar:", error);

            setAvatarErro(
                error.message || "Não foi possível restaurar a imagem padrão."
            );

        } finally {
            setRemovendoAvatar(false);
        }
    }

    useEffect(() => {
        async function carregarDados() {
            try {
                const dados = await buscarPerfil();

                setPerfil(dados);
            } catch (error) {
                console.error("Erro ao carregar perfil:", error);

                if (error.message === "Usuário não autenticado.") {
                    router.replace("/Login");
                } else {
                    setErro("Não foi possível carregar seu perfil.");
                }
            } finally {
                setCarregando(false);
            }
        }

        carregarDados();
    }, [router]);

    if (carregando) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-black text-white">
                <p>Carregando perfil...</p>
            </main>
        );
    }

    if (erro) {
        return (
            <main className="min-h-screen flex items-center justify-center bg-black text-white">
                <p>{erro}</p>
            </main>
        );
    }
    return (
        <main className="gap-10 relative flex flex-col min-h-screen w-full overflow-hidden px-8">
            <Image
                src={PerfilF}
                alt=""
                fill
                priority
                className="bg-center bg-no-repeat bg-cover [image-rendering:pixelated]"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="flex flex-row z-10 gap-5">
                <div className="flex flex-col z-10 text-center gap-5">
                    <div className="flex flex-col text-start gap-2">
                        <Link href={Rotas.Principal}
                            className="m-3 text-sm text-[#77716B] font-medium hover:text-[#A52A2A] hover:underline">
                            ← Voltar à Página Principal</Link>
                    </div>
                    <div className="flex flex-row gap-5">
                        <div className="flex flex-col justify-start gap-4">

                            <div className="flex relative justify-center items-center">
                                <div className="w-[100px] h-[100px] md:w-[300px] md:h-[300px] border border-[#651B1B] rounded-full overflow-hidden">
                                    <img
                                        src={perfil?.avatar ||
                                            "https://www.bogleech.com/games/lookoutside/crimsonbloom.png"
                                        }
                                        alt="Ícone com imagem do perfil"
                                        className="w-full h-full object-cover object-center" />
                                </div>

                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp"
                                    ref={inputAvatarRef}
                                    onChange={handleAvatarChange}
                                    className="hidden" />

                                <button
                                    type="button"
                                    onClick={() => inputAvatarRef.current?.click()}
                                    disabled={avatarCarregando}
                                    className="absolute bottom-1 right-1 bg-red-700 hover:bg-red-600
                                    text-white w-9 h-9 rounded-full flex items-center justify-center
                                    border-2 border-black transition-all hover:scale-110
                                    disabled:opacity-50" >
                                    {avatarCarregando ? "..." : "📷"}
                                </button>
                            </div>

                            <div className="flex justify-center">
                            {perfil?.avatar && (
                                <button
                                    type="button"
                                    onClick={handleRemoverAvatar}
                                    disabled={removendoAvatar || avatarCarregando}
                                    className="w-[170px] h-[30px] items-center justify-center border border-[#77716B] text-sm text-[#77716B] hover:text-[#A52A2A] hover:border-[#A52A2A] bg-black z-10 rounded-lg" >
                                    {removendoAvatar
                                        ? "Restaurando..."
                                        : "Restaurar imagem padrão"}
                                </button>
                            )}
                            </div>

                            {avatarErro && (
                                <p className="text-red-500 text-sm">
                                    {avatarErro}
                                </p>
                            )}

                            <InfoUser
                                perfil={perfil}
                                onPerfilAtualizado={(dados) =>
                                    setPerfil((prev) => ({ ...prev, ...dados }))
                                }
                            />
                        </div>
                        <div className="w-[2px] max-w-full h-[800px] bg-[#481658] z-10 rounded-full" />
                    </div>
                </div>
                <div className="flex flex-col gap-5 w-full py-5">
                    <Conquistas />
                    <Progresso />
                </div>
            </div>
        </main>
    );
}