import { useRef, useEffect } from "react";
import { useParticipantes } from "../context/ParticipantesContext";
import ListaParticipantes from "../Componentes/ListaParticipantes";
import Filtros from "../Componentes/Filtros";
import { useFiltros } from "../hooks/useFiltros";

function ListaPage() {
    const { participantes, eliminar } = useParticipantes();
    const filtroRef = useRef<HTMLInputElement>(null);

    const {
        busqueda, setBusqueda,
        filtroModalidad, setFiltroModalidad,
        filtroNivel, setFiltroNivel,
        participantesFiltrados,
        limpiarFiltros,
    } = useFiltros(participantes);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === "b") {
                e.preventDefault();
                filtroRef.current?.focus();
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const eliminarParticipante = (id: number) => {
        if (window.confirm("¿Seguro que querés eliminar este participante?")) {
            eliminar(id);
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h1 className="text-2xl font-bold">Lista de participantes</h1>
                <p className="text-gray-500">Participantes registrados: {participantes.length}</p>
            </div>
            <Filtros
                ref={filtroRef}
                busqueda={busqueda} setBusqueda={setBusqueda}
                filtroModalidad={filtroModalidad} setFiltroModalidad={setFiltroModalidad}
                filtroNivel={filtroNivel} setFiltroNivel={setFiltroNivel}
                limpiarFiltros={limpiarFiltros}
            />
            <ListaParticipantes
                participantes={participantesFiltrados}
                eliminarParticipante={eliminarParticipante}
            />
        </div>
    );
}

export default ListaPage;