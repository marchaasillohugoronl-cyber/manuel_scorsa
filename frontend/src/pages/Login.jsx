import { useState } from "react";
import api from "../services/api";

function Login() {

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();

    try {

      const res = await api.post("/auth/login", {
        usuario,
        password
      });

      localStorage.setItem("token", res.data.token);

      alert("Login correcto");

    } catch (error) {

      alert("Usuario o contraseña incorrectos");

    }
  };

  return (
    <div>

      <h2>Login</h2>

      <form onSubmit={iniciarSesion}>

        <input
          type="text"
          placeholder="Usuario"
          value={usuario}
          onChange={(e) => setUsuario(e.target.value)}
        />

        <br />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />

        <button type="submit">
          Ingresar
        </button>

      </form>

    </div>
  );
}

export default Login;