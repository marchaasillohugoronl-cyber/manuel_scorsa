const estudiantesModel = require("../models/estudiantesModel");

const listarEstudiantes = async (req, res) => {
  try {
    const estudiantes = await estudiantesModel.obtenerEstudiantes();
    res.json(estudiantes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error del servidor" });
  }
};

module.exports = {
  listarEstudiantes
};