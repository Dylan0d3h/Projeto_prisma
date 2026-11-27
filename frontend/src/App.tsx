import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";
import Login from "./pages/Login";
import Register from "./pages/Register";
import MyPosts from "./pages/MyPosts";
import Feed from "./pages/Feed";

export default function App() {
    const { token, user, logout } = useAuth();

    return (
        <>
            <header className="header">
                <Link to="/" className="logo">Mural</Link>

                <nav>
                    {token ? (
                        <>
                            <Link to="/meus-posts">Meus posts</Link>

                            <div className="user-info">
                                <span>{user?.name}</span>
                                <small>{user?.email}</small>
                            </div>

                            <button onClick={logout}>Sair</button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Entrar</Link>
                            <Link to="/register">Cadastrar</Link>
                        </>
                    )}
                </nav>
            </header>

            <main className="container">
                <Routes>
                    <Route path="/" element={<Feed />} />
                    <Route path="/login" element={token ? <Navigate to="/meus-posts" /> : <Login />} />
                    <Route path="/register" element={<Register />} />

                    <Route path="/meus-posts" element={token ? <MyPosts /> : <Navigate to="/login" />} />

                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>
        </>
    );
}
