const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();   // ← aquí se crea la app

app.use(cors());
app.use(express.json());

// rutas
app.use("/api/auth", authRoutes);

const PORT = 3000;

app.listen(PORT, () => {
  console.log("Servidor corriendo en puerto", PORT);
});