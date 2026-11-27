import { useState, type FormEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import { api } from "../services/api";
import { useAuth } from "../context/AuthContext";
import type { User } from "../types";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const { login } = useAuth();

    const navigate = useNavigate();

    async function handleSubmit(e: FormEvent) {
        e.preventDefault();
        setError("");

        try {
            const { token, user } = await api<{ token: string; user: User }>("/login", {
                method: "POST",
                body: JSON.stringify({ email, password }),
            });

            login(token, user);

            navigate("/meus-posts");
        } catch (err) {
            setError((err as Error).message);
        }
    }

    return (
        <section className="form-page">
            <h1>Entrar</h1>

            <form onSubmit={handleSubmit} className="form">
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                {error && <p className="error">{error}</p>}

                <button type="submit">Entrar</button>
            </form>

            <p>
                Não tem conta? <Link to="/register">Cadastrar</Link>
            </p>
        </section>
    );
}
