// Importa la instancia de Express creada en app.js
import app from "./app.js";

// Define el puerto en el que el servidor escuchará
// Primero intenta usar la variable de entorno PORT
// Si no está definida, usa el puerto 3000 por defecto
const PORT = process.env.PORT || 3000;

// Inicia el servidor escuchando en el puerto definido
app.listen(PORT, () => {
  // Esta función se ejecuta cuando el servidor inicia correctamente
  // Muestra un mensaje en la consola indicando la URL donde está corriendo
  console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});
