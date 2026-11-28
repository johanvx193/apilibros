import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import librosRoutes from "./routes/libros.js";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
connectDB();

//Rutas
app.use("/libros",librosRoutes);

app.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000/");
});
