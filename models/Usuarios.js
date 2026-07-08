import mongoose from "mongoose";

const usuarioSchema = new mongoose.Schema({
  email: {
    type: String,
    unique: true,
    required: true,
  },
  nombre: {
    type: String,
    default: "",
  },
  ciudad: {
    type: String,
    default: "",
  },
  edad: {
    type: Number,
    default: 0,
  },
  password: {
    type: String,
    required: true,
  },
});

const Usuario = mongoose.model("Usuario", usuarioSchema);

export default Usuario;
