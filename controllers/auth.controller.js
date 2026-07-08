import Usuario from "../models/Usuarios.js";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();
import jwt from "jsonwebtoken";

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const usuario = await Usuario.findOne({ email });

    if (!usuario) {
      return res.status(404).json({
        message: "USUARIO O PASSWORD INCORRECTO",
      });
    }

    const passwordValido = await bcrypt.compare(password, usuario.password);

    if (!passwordValido) {
      return res.status(404).json({
        message: "USUARIO O PASSWORD INCORRECTO",
      });
    }

    const token = jwt.sign(
      {
        id: usuario._id,
        email: usuario.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      },
    );

    return res.status(200).json({
      message: "Login Exitoso",
      token,
      data: {
        id: usuario._id,
        nombre: usuario.nombre,
        email: usuario.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al iniciar sesion",
      error: error.message,
    });
  }

  res.json({
    message: "El ruteo funciono perfecto!!!",
  });
};

export const createUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUsuario = await Usuario.create({
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "Usuario Creado Exitosamente",
      data: newUsuario,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error al crear el usuario",
      error: error.message,
    });
  }
};
export const getUsers = async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.json({
      message: "Usuarios obtenidos exitosamente",
      data: usuarios,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error al obtener el usuario",
      error: error.message,
    });
  }
};
