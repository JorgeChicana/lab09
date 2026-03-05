import express from "express";
import cors from "cors";
import pool from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

async function initDB() {

  const createTable = `
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(150) UNIQUE,
    password VARCHAR(255)
  );
  `;

  try {

    await pool.query(createTable);
    console.log("Tabla users verificada o creada");

  } catch (error) {

    console.error("Error creando tabla", error);

  }

}

initDB();


// LOGIN
app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  try {

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1 AND password=$2",
      [email, password]
    );

    if (result.rows.length > 0) {

      return res.json({
        token: "abc123token"
      });

    }

    res.status(401).json({
      message: "Credenciales incorrectas"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error servidor"
    });

  }

});


// REGISTER
app.post("/register", async (req, res) => {

  const { name, email, password } = req.body;

  try {

    await pool.query(
      "INSERT INTO users(name,email,password) VALUES($1,$2,$3)",
      [name, email, password]
    );

    res.json({
      message: "Usuario creado"
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error al registrar"
    });

  }

});


// LISTAR USUARIOS
app.get("/users", async (req, res) => {

  try {

    const result = await pool.query("SELECT * FROM users");

    res.json(result.rows);

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: "Error consultando usuarios"
    });

  }

});


// ROOT
app.get("/", (req, res) => {

  res.send("API funcionando");

});


// ⚠️ IMPORTANTE PARA RENDER
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log(`Servidor en puerto ${PORT}`);

});