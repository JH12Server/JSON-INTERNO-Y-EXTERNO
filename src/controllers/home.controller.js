export const homeController = (req, res, next) => {
  res.json({
    message: "Bienvenido al boilerplate de Express.js",
    status: "OK",
  });
  // next(); // solo si quieres que otro middleware continúe
};
