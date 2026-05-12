import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useParticipantes } from "../context/ParticipantesContext";
import Formulario from "../Componentes/Formulario";

function EditarPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { participantes, seleccionar } = useParticipantes();

    useEffect(() => {
        const participante = participantes.find((p) => p.id === Number(id));
        if (participante) {
            seleccionar(participante);
        }
        return () => seleccionar(null);
    }, [id, participantes]);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Editar Participante</h1>
            <Formulario onSuccess={() => navigate("/lista")} />
        </div>
    );
}

export default EditarPage;