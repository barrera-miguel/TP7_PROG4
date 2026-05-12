import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [cargando, setCargando] = useState(false);

    const handleLogin = async () => {
        setError("");
        setCargando(true);
        try {
            await login(username, password);
            navigate("/menu_inicio");
        } catch {
            setError("Usuario o contraseña incorrectos");
            setCargando(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
            <h1 className="text-3xl font-bold mb-8">Iniciar Sesión - Registro de Participantes</h1>
            <div className="flex flex-col gap-3 w-72">
                <input
                    type="text"
                    placeholder="Usuario"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="border rounded px-4 py-2 outline-none"
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                    className="border rounded px-4 py-2 outline-none"
                />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button
                    onClick={handleLogin}
                    disabled={cargando}
                    className={`text-white py-2 rounded font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2 cursor-pointer
                        ${cargando ? "bg-blue-400 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600 active:bg-blue-400"}
                    `}
                >
                    {cargando ? "Entrando..." : "Login"}
                </button>
            </div>
        </div>
    );
}

export default LoginPage;