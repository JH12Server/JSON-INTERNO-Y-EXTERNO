export const logs = (err, req, res, next) => {
  console.error(err.message);
  res.status(500).send("Error en el servidor: " + err.message);
};
export const routeLogs = (req, res, next) => {
  console.log(`[App Middleware] ${req.method} ${req.url}`);
  next(); // pasa al siguiente middleware o ruta
};
