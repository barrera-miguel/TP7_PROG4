import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

type Rol = "ADMIN" | "CONSULTA";

type User = {
    username: string;
    rol: Rol;
    token: string;
};

type AuthContextType = {
    user: User | null;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {

    // Custom Hook — reemplaza el manejo manual de localStorage
    const { storedValue: user, setValue: setUser, removeValue: removeUser } = useLocalStorage<User | null>("auth_user", null);

    const login = async (username: string, password: string) => {
        const res = await fetch("http://localhost:8000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password }),
        });

        if (!res.ok) throw new Error("Credenciales incorrectas");

        const data = await res.json();
        const userData: User = { username: data.username, rol: data.rol, token: data.token };
        setUser(userData);
    };

    const logout = () => {
        removeUser();
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
    return ctx;
};