import { createContext, useContext, useEffect, useReducer, useState } from "react";
import { participantesReducer } from "../reducers/participantesReducer";
import { useAuth } from "./AuthContext";

export type Participante = {
  id: number;
  nombre: string;
  email: string;
  edad: number;
  pais: string;
  modalidad: string;
  tecnologias: string[];
  nivel: string;
};

type ContextType = {
  participantes: Participante[];
  participanteSeleccionado: Participante | null;
  agregar: (nuevo: Omit<Participante, "id">) => Promise<void>;
  eliminar: (id: number) => Promise<void>;
  editar: (participante: Participante) => Promise<void>;
  seleccionar: (p: Participante | null) => void;
};

const ParticipantesContext = createContext<ContextType | null>(null);

const API_URL = "http://localhost:8000/participantes";

const getHeaders = () => {
  const stored = localStorage.getItem("auth_user");
  const token = stored ? JSON.parse(stored).token : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const ParticipantesProvider = ({ children }: { children: React.ReactNode }) => {
  const [participantes, dispatch] = useReducer(participantesReducer, []);
  const [participanteSeleccionado, setParticipanteSeleccionado] = useState<Participante | null>(null);
  const { user, logout } = useAuth();

  useEffect(() => {
    if (!user?.token) return;
    fetch(API_URL, { headers: getHeaders() })
      .then((res) => {
        if (res.status === 401) {
          logout();
          return [];
        }
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data)) {
          dispatch({ type: "GET_PARTICIPANTES", payload: data });
        }
      })
      .catch((err) => console.error(err));
  }, [user]);

  const agregar = async (nuevo: Omit<Participante, "id">) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(nuevo),
    });
    const data = await res.json();
    dispatch({ type: "AGREGAR", payload: data });
  };

  const eliminar = async (id: number) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE", headers: getHeaders() });
    dispatch({ type: "ELIMINAR", payload: id });
  };

  const editar = async (participante: Participante) => {
    const res = await fetch(`${API_URL}/${participante.id}`, {
      method: "PUT",
      headers: getHeaders(),
      body: JSON.stringify(participante),
    });
    const data = await res.json();
    dispatch({ type: "EDITAR", payload: data });
  };

  const seleccionar = (p: Participante | null) => {
    setParticipanteSeleccionado(p);
  };

  return (
    <ParticipantesContext.Provider value={{
      participantes,
      participanteSeleccionado,
      agregar,
      eliminar,
      editar,
      seleccionar
    }}>
      {children}
    </ParticipantesContext.Provider>
  );
};

export const useParticipantes = () => {
  const context = useContext(ParticipantesContext);
  if (!context) throw new Error("useParticipantes debe usarse dentro del Provider");
  return context;
};