const Koa = require('koa');
const bodyParser = require('koa-bodyparser');
const router = require('./routes');
const Logger = require('koa-logger')

const app = new Koa();

app.use(Logger());

// Middleware
app.use(bodyParser()); // Middleware para parsear el body de las peticiones

// Rutas
app.use(router.routes()); // Middleware para manejar las rutas definidas en el router
app.use(router.allowedMethods()); // Middleware para manejar los métodos HTTP permitidos por las rutas

// Puerto
const port = process.env.PORT || 3000;

// Servidor
const server = app.listen(port, () => {
  console.log(`Servidor corriendo en el puerto ${port}`);
});

module.exports = server;
