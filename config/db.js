import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/cohorte36"); //puede estar en otra nube, por el momento el PUERTO te ayuda a que simule
    //otra computadora para que todo lo puedas trabajar en tu propia compu
    console.log("MongoDB conectado");
  } catch (error) {
    console.log("Error MongoDB:", error.message);
  }
};

export default connectDB;
