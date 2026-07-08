import jwt from "jsonwebtoken";

const checkToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  console.log(authHeader);

  if (!authHeader) {
    return res.status(401).json({
      message: "No se envio ningun token",
    });
  }

  const token = authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      message: "Formato de Token Invalido",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); //aqui puede tronar por que caduco o es invalido
    req.user = decoded;
    next(); //AHORITA LO CONECTAMOS
  } catch (error) {
    return res.status(401).json({
      message: "Token invalido o Expirado",
    });
  }
};

export default checkToken;
