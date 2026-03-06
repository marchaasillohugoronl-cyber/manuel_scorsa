const express = require("express");
const router = express.Router();

const controller = require("../controllers/estudiantesController");

router.get("/", controller.listarEstudiantes);

module.exports = router;