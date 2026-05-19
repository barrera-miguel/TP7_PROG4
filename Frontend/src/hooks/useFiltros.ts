import { useState } from "react";
import type { Participante } from "../context/ParticipantesContext";

export function useFiltros(participantes: Participante[]) {
    const [busqueda, setBusqueda] = useState("");
    const [filtroModalidad, setFiltroModalidad] = useState("Todas");
    const [filtroNivel, setFiltroNivel] = useState("Todos");

    const participantesFiltrados = participantes.filter((p) =>
        p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
        (filtroModalidad === "Todas" || p.modalidad === filtroModalidad) &&
        (filtroNivel === "Todos" || p.nivel === filtroNivel)
    );

    const limpiarFiltros = () => {
        setBusqueda("");
        setFiltroModalidad("Todas");
        setFiltroNivel("Todos");
    };

    return {
        busqueda, setBusqueda,
        filtroModalidad, setFiltroModalidad,
        filtroNivel, setFiltroNivel,
        participantesFiltrados,
        limpiarFiltros,
    };
}