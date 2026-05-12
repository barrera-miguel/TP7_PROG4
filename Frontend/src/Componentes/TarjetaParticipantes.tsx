import { useNavigate } from "react-router-dom";
import type { Participante } from "../context/ParticipantesContext";
import { useParticipantes } from "../context/ParticipantesContext";
import { useAuth } from "../context/AuthContext";

type Props = {
  participante: Participante;
  eliminarParticipante: (id: number) => void;
};

function TarjetaParticipante({ participante: p, eliminarParticipante }: Props) {
  const { seleccionar } = useParticipantes();
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleEditar = () => {
    seleccionar(p);
    navigate(`/editar/${p.id}`);
  };

  const colorFondo =
    p.nivel === "Principiante" ? "bg-blue-50" :
      p.nivel === "Intermedio" ? "bg-yellow-50" :
        "bg-red-50";

  return (
    <div className={`${colorFondo} shadow rounded p-4 hover:shadow-lg transition`}>
      <h3 className="font-bold text-lg mb-1">{p.nombre} - {p.edad} años</h3>
      <p className="text-sm text-gray-600">{p.pais}</p>
      <p className="mt-2 text-sm"><span className="font-semibold">Modalidad:</span> {p.modalidad}</p>
      <p className="text-sm">
        <span className="font-semibold">Nivel:</span>{" "}
        <span className={
          p.nivel === "Principiante" ? "text-green-600" :
            p.nivel === "Intermedio" ? "text-yellow-600" : "text-red-600 font-semibold"
        }>
          {p.nivel}
        </span>
      </p>
      <div className="mt-2 text-sm flex flex-wrap gap-1">
        {p.tecnologias.map((tech, i) => (
          <span key={i} className="text-gray-700">{tech}</span>
        ))}
      </div>
      {user?.rol === "ADMIN" && (
        <div className="mt-4 flex gap-2">
          <button onClick={handleEditar}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm">
            Editar
          </button>
          <button onClick={() => eliminarParticipante(p.id)}
            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm">
            Eliminar
          </button>
        </div>
      )}
    </div>
  );
}

export default TarjetaParticipante;