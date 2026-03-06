const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const login = async (req, res) => {

  const { usuario, password } = req.body;

  const result = await db.query(
    "SELECT * FROM usuarios WHERE nombre_usuario=$1",
    [usuario]
  );

  if(result.rows.length === 0){
    return res.status(401).json({mensaje:"Usuario no existe"});
  }

  const user = result.rows[0];

  const valido = await bcrypt.compare(password, user.contrasena);

  if(!valido){
    return res.status(401).json({mensaje:"Contraseña incorrecta"});
  }

  const token = jwt.sign(
    {id:user.id,rol:user.rol},
    "secreto",
    {expiresIn:"8h"}
  );

  res.json({token});
};

module.exports = {login};