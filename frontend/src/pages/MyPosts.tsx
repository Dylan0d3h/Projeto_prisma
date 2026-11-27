import { useEffect, useState, type FormEvent } from "react";
import { api } from "../services/api";
import type { Post } from "../types";

export default function MyPosts() {
    const [posts, setPosts] = useState<Post[]>([]);
    const [error, setError] = useState("");

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    const [editingId, setEditingId] = useState<number | null>(null);
    const [editTitle, setEditTitle] = useState("");
    const [editContent, setEditContent] = useState("");

    async function loadPosts() {
        try {
            const data = await api<Post[]>("/posts");
            setPosts(data);
        } catch (err) {
            setError((err as Error).message);
        }
    }

    useEffect(() => {
        loadPosts();
    }, []);

    async function handleCreate(e: FormEvent) {
        e.preventDefault();
        setError("");
        try {
            await api("/posts", {
                method: "POST",
                body: JSON.stringify({ title, content }),
            });
            setTitle("");
            setContent("");
            loadPosts();
        } catch (err) {
            setError((err as Error).message);
        }
    }

    function startEdit(post: Post) {
        setEditingId(post.id);
        setEditTitle(post.title);
        setEditContent(post.content ?? "");
    }

    async function handleSave(id: number) {
        setError("");
        try {
            await api(`/posts/${id}`, {
                method: "PATCH",
                body: JSON.stringify({ title: editTitle, content: editContent }),
            });
            setEditingId(null);
            loadPosts();
        } catch (err) {
            setError((err as Error).message);
        }
    }

    async function togglePublished(post: Post) {
        setError("");
        try {
            await api(`/posts/${post.id}`, {
                method: "PATCH",
                body: JSON.stringify({ published: !post.published }),
            });
            loadPosts();
        } catch (err) {
            setError((err as Error).message);
        }
    }

    async function handleDelete(id: number) {
        if (!confirm("Deseja realmente deletar este post?")) return;
        setError("");
        try {
            await api(`/posts/${id}`, { method: "DELETE" });
            loadPosts();
        } catch (err) {
            setError((err as Error).message);
        }
    }

    return (
        <section>
            <h1>Meus posts</h1>

            <form onSubmit={handleCreate} className="form">
                <input
                    placeholder="Título"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <textarea
                    placeholder="Conteúdo"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    rows={3}
                />
                <button type="submit">Criar post</button>
            </form>

            {error && <p className="error">{error}</p>}

            {posts.length === 0 && <p className="info">Você ainda não criou nenhum post.</p>}

            <div className="post-list">
                {posts.map((post) => (
                    <article key={post.id} className="card">
                        {editingId === post.id ? (
                            <>
                                <input
                                    value={editTitle}
                                    onChange={(e) => setEditTitle(e.target.value)}
                                />
                                <textarea
                                    value={editContent}
                                    onChange={(e) => setEditContent(e.target.value)}
                                    rows={3}
                                />
                                <div className="actions">
                                    <button onClick={() => handleSave(post.id)}>Salvar</button>
                                    <button className="secondary" onClick={() => setEditingId(null)}>
                                        Cancelar
                                    </button>
                                </div>
                            </>
                        ) : (
                            <>
                                <h2>{post.title}</h2>
                                <p>{post.content}</p>

                                <span className={post.published ? "badge on" : "badge"}>
                                    {post.published ? "Publicado" : "Rascunho"}
                                </span>

                                <div className="actions">
                                    <button onClick={() => startEdit(post)}>Editar</button>
                                    <button className="secondary" onClick={() => togglePublished(post)}>
                                        {post.published ? "Despublicar" : "Publicar"}
                                    </button>
                                    <button className="danger" onClick={() => handleDelete(post.id)}>
                                        Deletar
                                    </button>
                                </div>
                            </>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}
