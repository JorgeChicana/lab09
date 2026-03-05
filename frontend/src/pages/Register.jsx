import React, { useState } from "react";
import { registerUser } from "../services/authService";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await registerUser(name, email, password);
      alert(data.message);
    } catch (error) {
      console.log(error);
      alert("Error registrando usuario");
    }
  };
  return (
    <div>
      <h2>Registro</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text" placeholder="Nombre"
          onChange={(e) => setName(e.target.value)} />

        <br />

        <input
          type="email" placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <br />

        <input
          type="password" placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <br />

        <button type="submit">Registrar</button>
      </form>
    </div>
  );
}

export default Register;
