import { useEffect, useState } from "react";
import api from "../services/api";

function Estudiantes() {

  const [estudiantes, setEstudiantes] = useState([]);

  useEffect(() => {
    cargarEstudiantes();
  }, []);

  const cargarEstudiantes = async () => {
    const res = await api.get("/estudiantes");
    setEstudiantes(res.data);
  };

  return (
    <div>
      <h1>Estudiantes</h1>

      <ul>
        {estudiantes.map((e) => (
          <li key={e.id}>
            {e.nombres} {e.apellido_paterno}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Estudiantes;