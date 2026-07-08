import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.route.js";

const app = express();
const PORT = 3000;
app.use(
  cors({
    origin: "https://cohorte36.mooo.com",
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    credentials: true,
  }),
);
app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes); //todo lo relacionado con login

app.get("/", (req, res) => {
  res.send("EL SERVIDOR ESTA FUNCIONANDO");
});

app.get("/hello", (req, res) => {
  res.send("SERVER IS RUNNING!!!!!");
});

app.listen(PORT, () => {
  console.log(
    `EL SERVIDOR YA ESTA LISTO Y EJECUTANDO EN http://localhost:${PORT}`,
  );
});
