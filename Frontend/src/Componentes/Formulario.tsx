import { useState, useEffect } from "react";
import { useParticipantes } from "../context/ParticipantesContext";

type Props = {
  onSuccess: () => void;
};

function Formulario({ onSuccess }: Props) {
  const { agregar, editar, participanteSeleccionado, seleccionar } = useParticipantes();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [edad, setEdad] = useState("");
  const [pais, setPais] = useState("Argentina");
  const [modalidad, setModalidad] = useState("");
  const [tecnologias, setTecnologias] = useState<string[]>([]);
  const [nivel, setNivel] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [cargando, setCargando] = useState(false);

  // Cuando hay un participante seleccionado, precarga el formulario
  useEffect(() => {
    if (participanteSeleccionado) {
      setNombre(participanteSeleccionado.nombre);
      setEmail(participanteSeleccionado.email);
      setEdad(String(participanteSeleccionado.edad));
      setPais(participanteSeleccionado.pais);
      setModalidad(participanteSeleccionado.modalidad);
      setTecnologias(participanteSeleccionado.tecnologias);
      setNivel(participanteSeleccionado.nivel);
    }
  }, [participanteSeleccionado]);

  const limpiar = () => {
    setNombre(""); setEmail(""); setEdad("");
    setPais("Argentina"); setModalidad("");
    setTecnologias([]); setNivel("");
    setAceptaTerminos(false);
    seleccionar(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aceptaTerminos) { alert("Debes aceptar los términos"); return; }
    if (cargando) return;

    setCargando(true);
    try {
      if (participanteSeleccionado) {
        await editar({ ...participanteSeleccionado, nombre, email, edad: Number(edad), pais, modalidad, tecnologias, nivel });
      } else {
        await agregar({ nombre, email, edad: Number(edad), pais, modalidad, tecnologias, nivel });
      }
      limpiar();
      onSuccess();
    } finally {
      setCargando(false);
    }
  };

  const modoEdicion = !!participanteSeleccionado;

  return (
    <div className="bg-white shadow rounded p-4 mb-6">
      <h2 className="text-xl font-semibold mb-4">
        {modoEdicion ? "✏️ Editando participante" : "Formulario de inscripción"}
      </h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input type="text" placeholder="Nombre" className="border p-2 rounded"
          value={nombre} onChange={(e) => setNombre(e.target.value)} />

        <input type="email" placeholder="Email" className="border p-2 rounded"
          value={email} onChange={(e) => setEmail(e.target.value)} />

        <input type="number" placeholder="Edad" className="border p-2 rounded" min="0"
          value={edad} onChange={(e) => {
            const valor = e.target.value;
            if (Number(valor) >= 0 || valor === "") setEdad(valor);
          }} />

        <select className="border p-2 rounded" value={pais} onChange={(e) => setPais(e.target.value)}>
          <option>Argentina</option>
          <option>Chile</option>
          <option>Uruguay</option>
          <option>México</option>
          <option>España</option>
        </select>

        <div className="md:col-span-2">
          <p className="mb-2 font-semibold">Modalidad</p>
          <div className="flex gap-4">
            {["Presencial", "Virtual", "Híbrido"].map((m) => (
              <label key={m}>
                <input type="radio" value={m} checked={modalidad === m}
                  onChange={(e) => setModalidad(e.target.value)} /> {m}
              </label>
            ))}
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="mb-2 font-semibold">Tecnologías</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {["React", "Angular", "Vue", "Node", "Python", "Java"].map((tech) => (
              <label key={tech} className="flex gap-2 items-center">
                <input type="checkbox" value={tech} checked={tecnologias.includes(tech)}
                  onChange={(e) => {
                    if (e.target.checked) setTecnologias([...tecnologias, tech]);
                    else setTecnologias(tecnologias.filter((t) => t !== tech));
                  }} />
                {tech}
              </label>
            ))}
          </div>
        </div>

        <select className="border p-2 rounded md:col-span-2" value={nivel}
          onChange={(e) => setNivel(e.target.value)}>
          <option value="">Seleccionar nivel</option>
          <option>Principiante</option>
          <option>Intermedio</option>
          <option>Avanzado</option>
        </select>

        <div className="md:col-span-2">
          <label className="flex gap-2 items-center">
            <input type="checkbox" checked={aceptaTerminos}
              onChange={(e) => setAceptaTerminos(e.target.checked)} />
            Acepto los términos y condiciones
          </label>
        </div>

        <div className="md:col-span-2 flex gap-3">
          <button type="submit" disabled={cargando}
            className={`text-white px-4 py-2 rounded transition
              ${modoEdicion
                ? "bg-yellow-500 hover:bg-yellow-600"
                : "bg-blue-600 hover:bg-blue-700"}
              ${cargando ? "opacity-50 cursor-not-allowed" : ""}
            `}>
            {cargando ? "Guardando..." : modoEdicion ? "Actualizar Participante" : "Registrar Participante"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Formulario;