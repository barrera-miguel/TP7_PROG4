import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Formulario from "../Componentes/Formulario";
import { useParticipantes } from "../context/ParticipantesContext";

function FormularioPage() {
    const navigate = useNavigate();
    const { seleccionar } = useParticipantes();

    useEffect(() => {
        seleccionar(null);
        return () => seleccionar(null);
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Nuevo Participante</h1>
            <Formulario onSuccess={() => navigate("/lista")} />
        </div>
    );
}

export default FormularioPage;