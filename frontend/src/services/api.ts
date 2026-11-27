const API_URL = "http://localhost:3000";

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
    const token = localStorage.getItem("token");

    let res: Response;
    try {
        res = await fetch(`${API_URL}${path}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...options.headers,
            },
        });
    } catch {
        throw new Error("Não foi possível conectar à API. O backend está rodando?");
    }

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        if (res.status === 401 && token) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            window.location.href = "/login";
        }
        throw new Error(data?.error ?? "Erro inesperado");
    }

    return data as T;
}
