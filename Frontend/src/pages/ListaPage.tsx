import { useState } from "react";
import { useParticipantes } from "../context/ParticipantesContext";
import ListaParticipantes from "../Componentes/ListaParticipantes";
import Filtros from "../Componentes/Filtros";

function ListaPage() {
    const { participantes, eliminar } = useParticipantes();
    const [busqueda, setBusqueda] = useState("");
    const [filtroModalidad, setFiltroModalidad] = useState("Todas");
    const [filtroNivel, setFiltroNivel] = useState("Todos");

    const eliminarParticipante = (id: number) => {
        if (window.confirm("¿Seguro que querés eliminar este participante?")) {
            eliminar(id);
        }
    };

    const participantesFiltrados = participantes.filter((p) =>
        p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
        (filtroModalidad === "Todas" || p.modalidad === filtroModalidad) &&
        (filtroNivel === "Todos" || p.nivel === filtroNivel)
    );

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Lista de participantes</h1>
            <p className="text-gray-500 mb-4">Participantes registrados: {participantes.length}</p>
            <Filtros
                busqueda={busqueda} setBusqueda={setBusqueda}
                filtroModalidad={filtroModalidad} setFiltroModalidad={setFiltroModalidad}
                filtroNivel={filtroNivel} setFiltroNivel={setFiltroNivel}
                limpiarFiltros={() => { setBusqueda(""); setFiltroModalidad("Todas"); setFiltroNivel("Todos"); }}
            />
            <ListaParticipantes
                participantes={participantesFiltrados}
                eliminarParticipante={eliminarParticipante}
            />
        </div>
    );
}

export default ListaPage;