"use client";

import { useState } from "react";
import Header from "../../componentes/PageIni/Header";

export default function Posts() {
    const [posts, setPosts] = useState([]);

    const [JanelaAberto, setJanelaAberto] = useState(false);

    const [titulo, setTitulo] = useState("");
    const [conteudo, setConteudo] = useState("");

    const LIMITE_POST = 300;

    const [editandoId, setEditandoId] = useState(null);
    const [postSelecionado, setPostSelecionado] = useState(null);

    // Excluir post
    function excluirPost(id) {
        setPosts((postsAtuais) =>
            postsAtuais.filter((post) => post.id !== id)
        );
    }

    // Abrir janela para editar
    function editarPost(post) {
        setTitulo(post.titulo);
        setConteudo(post.conteudo);

        setEditandoId(post.id);
        setJanelaAberto(true);
    }

    // Fechar janela e limpar campos
    function fecharJanela() {
        setJanelaAberto(false);
        setTitulo("");
        setConteudo("");
        setEditandoId(null);
    }

    // Criar ou atualizar post
    function criarPost(e) {
        e.preventDefault();

        if (!titulo.trim() || !conteudo.trim()) {
            alert("Preencha o título e o conteúdo do post.");
            return;
        }

        if (editandoId !== null) {
            // Atualizar post existente
            setPosts((postsAtuais) =>
                postsAtuais.map((post) =>
                    post.id === editandoId
                        ? {
                            ...post,
                            titulo: titulo.trim(),
                            conteudo: conteudo.trim()
                        }
                        : post
                )
            );
        } else {
            // Criar novo post
            const novoPost = {
                id: Date.now(),
                titulo: titulo.trim(),
                conteudo: conteudo.trim()
            };

            setPosts((postsAtuais) => [...postsAtuais, novoPost]);
        }

        fecharJanela();
    }

    return (
        <div className="flex flex-col min-h-screen bg-[#100D18] text-white">
            <Header type="principal" />

            <main className="flex-1 py-5">
                <div className="pointer-events-none absolute left-1/2 top-0 h-160 w-[36rem] -translate-x-1/2 rounded-full bg-red-700/10 blur-3xl" />
                <h1 className="justify-self-center text-3xl font-bold">
                    Posts da comunidade
                </h1>

                {/* Botão novo post */}
                <div className="flex justify-end pt-5 pr-10">
                    <button
                        onClick={() => setJanelaAberto(true)}
                        className="flex h-9 items-center rounded-md border border-[#A51F3B] bg-[#A51F3B]/10 px-4 text-xs uppercase tracking-[0.2em] text-white shadow-[0_0_12px_rgba(165,31,59,0.4)] transition duration-300 hover:bg-[#A51F3B]" >
                        Novo Post
                    </button>
                </div>

                {/* Lista de posts */}
                <div className="px-10 py-6">

                    <h2 className="text-xl font-bold pb-3">
                        Meus posts
                    </h2>

                    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

                        {posts.length === 0 ? (
                            <p className="text-gray-500 py-5">
                                Você ainda não criou nenhum post.
                            </p>
                        ) : (
                            posts.map((post) => (

                                <article
                                    key={post.id}
                                    className="w-full min-w-0 max-w-full max-h-[500px]
                                    overflow-y-auto break-words [overflow-wrap:anywhere]
                                    border border-blue-500 rounded-lg p-5"
                                >

                                    <h2 className="text-xl font-bold mb-3 break-words">
                                        {post.titulo}
                                    </h2>

                                    <p className="whitespace-pre-wrap break-words">
                                        {post.conteudo.length > LIMITE_POST
                                            ? post.conteudo.substring(0, LIMITE_POST) + "..."
                                            : post.conteudo}
                                    </p>

                                    {post.conteudo.length > LIMITE_POST && (
                                        <button
                                            onClick={() => setPostSelecionado(post)}
                                            className="text-blue-400 hover:text-blue-600 font-medium mt-2"
                                        >
                                            Ver
                                        </button>
                                    )}

                                    {/* Botões de edição e exclusão */}
                                    <div className="flex justify-end gap-3 mt-5 pt-3 border-t border-gray-400">

                                        <button
                                            onClick={() => editarPost(post)}
                                            className="bg-blue-600 hover:bg-blue-800 text-white px-4 py-2 rounded-lg"
                                        >
                                            Editar
                                        </button>

                                        <button
                                            onClick={() => excluirPost(post.id)}
                                            className="text-red-800 hover:bg-red-800 hover:text-white px-4 py-2 rounded-lg"
                                        >
                                            Excluir
                                        </button>

                                    </div>

                                </article>
                            ))
                        )}

                    </section>
                </div>

                {/* Janela de criação e edição */}
                {JanelaAberto && (

                    <div className="fixed inset-0 bg-zinc-800/80 flex items-center justify-center z-50">

                        <div className="bg-zinc-900 p-6 rounded-xl w-full max-w-lg mx-4">

                            <div className="flex justify-between items-center mb-5">

                                <h2 className="text-blue-400 text-2xl font-bold">
                                    {editandoId !== null ? "Editar post" : "Criar novo post"}
                                </h2>

                                <button
                                    onClick={fecharJanela}
                                    className="text-gray-400 text-xl"
                                >
                                    ✕
                                </button>

                            </div>

                            <form onSubmit={criarPost} className="flex flex-col gap-4">

                                <div>

                                    <label className="text-gray-400 block mb-2">
                                        Título
                                    </label>

                                    <input
                                        type="text"
                                        value={titulo}
                                        onChange={(e) => setTitulo(e.target.value)}
                                        placeholder="Digite o título..."
                                        required
                                        className="w-full border rounded-lg p-3"
                                    />

                                </div>

                                <div>

                                    <label className="text-gray-400 block mb-2">
                                        Conteúdo
                                    </label>

                                    <textarea
                                        value={conteudo}
                                        onChange={(e) => setConteudo(e.target.value)}
                                        placeholder="Escreva seu post..."
                                        required
                                        rows="5"
                                        className="w-full border rounded-lg p-3 resize-none"
                                    />

                                </div>

                                <div className="flex justify-end gap-3">

                                    <button
                                        type="button"
                                        onClick={fecharJanela}
                                        className="px-4 py-2 border rounded-lg hover:bg-zinc-500"
                                    >
                                        Cancelar
                                    </button>

                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-800"
                                    >
                                        {editandoId !== null ? "Salvar alterações" : "Publicar"}
                                    </button>

                                </div>

                            </form>

                        </div>
                    </div>
                )}

                {/* Janela de visualização completa */}
                {postSelecionado && (

                    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60]">

                        <div className="bg-white text-black p-6 rounded-xl w-full max-w-2xl mx-4 max-h-[80vh] overflow-y-auto">

                            <div className="flex justify-between items-center mb-5">

                                <h2 className="text-2xl font-bold break-words">
                                    {postSelecionado.titulo}
                                </h2>

                                <button
                                    onClick={() => setPostSelecionado(null)}
                                    className="text-gray-500 text-xl"
                                >
                                    ✕
                                </button>

                            </div>

                            <p className="whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
                                {postSelecionado.conteudo}
                            </p>

                            <div className="flex justify-end mt-6">

                                <button
                                    onClick={() => setPostSelecionado(null)}
                                    className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg"
                                >
                                    Fechar
                                </button>

                            </div>

                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}