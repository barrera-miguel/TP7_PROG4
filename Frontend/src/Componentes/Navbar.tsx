import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate("/login");
    };

    return (
        <nav className="relative bg-blue-600 text-white rounded mb-6 px-4 py-3">
            <div className="flex justify-between items-center">
                <span className="font-bold text-lg">Registro de participantes</span>
                <button onClick={() => setIsOpen(!isOpen)} className="text-white text-2xl">
                    {isOpen ? "✕" : "☰"}
                </button>
            </div>

            {isOpen && (
                <div className="absolute right-0 top-full mt-1 bg-blue-700 rounded shadow-lg flex flex-col gap-1 py-2 px-4 z-50 min-w-48">
                    <Link to="/lista" onClick={() => setIsOpen(false)} className="hover:underline py-1">
                        Lista de Participantes
                    </Link>

                    {user?.rol === "ADMIN" && (
                        <Link to="/nuevo" onClick={() => setIsOpen(false)} className="hover:underline py-1">
                            Nuevo participante
                        </Link>
                    )}

                    <button
                        onClick={handleLogout}
                        className="text-left text-red-300 hover:text-red-100 py-1"
                    >
                        Cerrar sesión
                    </button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;