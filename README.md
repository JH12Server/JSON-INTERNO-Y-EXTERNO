# Express.js Boilerplate

Plantilla base para iniciar proyectos con **Express.js**, lista para desarrollo y extensión rápida de APIs o aplicaciones web.

## Características

- Estructura organizada (`controllers`, `routes`, `middlewares`)
- Configuración de **dotenv** para variables de entorno
- Middleware básico para parseo de JSON y logging
- Scripts de desarrollo con **nodemon**

## Instalación

1. Clonar o copiar el proyecto.
2. Instalar dependencias:

   ```bash
   npm install
   ```

3. Crear archivo `.env` con la variable `PORT` si es necesario.

## Uso

- Modo desarrollo:

  ```bash
  npm run dev
  ```

- Modo producción:

  ```bash
  npm start
  ```

El servidor escuchará en `http://localhost:PORT` y responderá a la ruta `/` con un mensaje de bienvenida.

## Estructura

```
src/
 ├── controllers/
 ├── routes/
 ├── middlewares/
 ├── app.js
 └── server.js
.env
package.json
```
