import { useState, useEffect, useRef, useId } from "react";
import { useParticipantes } from "../context/ParticipantesContext";

type Props = {
  onSuccess: () => void;
};

function Formulario({ onSuccess }: Props) {
  const { agregar, editar, participanteSeleccionado, seleccionar } = useParticipantes();

  // useRef — foco automático en nombre
  const nombreRef = useRef<HTMLInputElement>(null);

  // useId — IDs accesibles para labels e inputs
  const nombreId = useId();
  const emailId = useId();
  const edadId = useId();
  const paisId = useId();
  const nivelId = useId();
  const terminosId = useId();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [edad, setEdad] = useState("");
  const [pais, setPais] = useState("Argentina");
  const [modalidad, setModalidad] = useState("");
  const [tecnologias, setTecnologias] = useState<string[]>([]);
  const [nivel, setNivel] = useState("");
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [cargando, setCargando] = useState(false);

  // Foco automático al montar el formulario
  useEffect(() => {
    nombreRef.current?.focus();
  }, []);

  // Precarga datos si hay participante seleccionado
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

        <div className="flex flex-col gap-1">
          <label htmlFor={nombreId} className="text-sm font-medium">Nombre</label>
          <input
            ref={nombreRef}
            id={nombreId}
            type="text"
            placeholder="Nombre"
            className="border p-2 rounded"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={emailId} className="text-sm font-medium">Email</label>
          <input
            id={emailId}
            type="email"
            placeholder="Email"
            className="border p-2 rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={edadId} className="text-sm font-medium">Edad</label>
          <input
            id={edadId}
            type="number"
            placeholder="Edad"
            className="border p-2 rounded"
            min="0"
            value={edad}
            onChange={(e) => {
              const valor = e.target.value;
              if (Number(valor) >= 0 || valor === "") setEdad(valor);
            }}
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor={paisId} className="text-sm font-medium">País</label>
          <select
            id={paisId}
            className="border p-2 rounded"
            value={pais}
            onChange={(e) => setPais(e.target.value)}
          >
            <option>Argentina</option>
            <option>Chile</option>
            <option>Uruguay</option>
            <option>México</option>
            <option>España</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <p className="mb-2 font-semibold">Modalidad</p>
          <div className="flex gap-4">
            {["Presencial", "Virtual", "Híbrido"].map((m) => {
              const modalidadId = `modalidad-${m}`;
              return (
                <label key={m} htmlFor={modalidadId} className="flex gap-2 items-center">
                  <input
                    id={modalidadId}
                    type="radio"
                    value={m}
                    checked={modalidad === m}
                    onChange={(e) => setModalidad(e.target.value)}
                  />
                  {m}
                </label>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-2">
          <p className="mb-2 font-semibold">Tecnologías</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {["React", "Angular", "Vue", "Node", "Python", "Java"].map((tech) => {
              const techId = `tech-${tech}`;
              return (
                <label key={tech} htmlFor={techId} className="flex gap-2 items-center">
                  <input
                    id={techId}
                    type="checkbox"
                    value={tech}
                    checked={tecnologias.includes(tech)}
                    onChange={(e) => {
                      if (e.target.checked) setTecnologias([...tecnologias, tech]);
                      else setTecnologias(tecnologias.filter((t) => t !== tech));
                    }}
                  />
                  {tech}
                </label>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-1 md:col-span-2">
          <label htmlFor={nivelId} className="text-sm font-medium">Nivel</label>
          <select
            id={nivelId}
            className="border p-2 rounded"
            value={nivel}
            onChange={(e) => setNivel(e.target.value)}
          >
            <option value="">Seleccionar nivel</option>
            <option>Principiante</option>
            <option>Intermedio</option>
            <option>Avanzado</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label htmlFor={terminosId} className="flex gap-2 items-center">
            <input
              id={terminosId}
              type="checkbox"
              checked={aceptaTerminos}
              onChange={(e) => setAceptaTerminos(e.target.checked)}
            />
            Acepto los términos y condiciones
          </label>
        </div>

        <div className="md:col-span-2 flex gap-3">
          <button type="submit" disabled={cargando}
            className={`text-white px-4 py-2 rounded transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
              ${modoEdicion ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-600 hover:bg-blue-700"}`}>
            {cargando ? "Guardando..." : modoEdicion ? "Actualizar Participante" : "Registrar Participante"}
          </button>
        </div>

      </form>
    </div>
  );
}

export default Formulario;