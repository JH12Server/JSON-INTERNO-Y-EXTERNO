// Importa el framework Express
import express from "express";
import cors from "cors"
// Importa dotenv para manejar variables de entorno desde un archivo .env
import dotenv from "dotenv";
import { logs, routeLogs } from "./middlewares/logs.js";
import router from "./routes/index.js";

// Carga las variables definidas en .env en process.env
dotenv.config();

// Crea la instancia principal de Express (el servidor)
const app = express();
// Middleware de terceros para procesar JSON
app.use(cors());
app.use(express.json());
// Carga de rutas en app
app.use(router);

// Ruta que genera un error
app.get("/error", (req, res, next) => {
  const error = new Error("Algo salió mal");
  next(error); // pasa el error al middleware de error
});
// Middleware de aplicación
app.use(routeLogs);
// Middleware de error
app.use(logs);
// Exporta la app para que pueda ser utilizada en otro archivo
// Normalmente se importa en server.js para hacer app.listen(PORT)
export default app;
