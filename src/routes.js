const Router = require('koa-router');
const authRoutes = require('./routes/authentication.js');
const users = require('./routes/users.js');
const jwtMiddleware = require('koa-jwt');
const dotenv = require('dotenv');
const scopeProtectedRoutes = require('./routes/scope.js');
const playlists = require('./routes/playlists');
const peliculas = require('./routes/peliculas');
const logros = require('./routes/logros.js');

dotenv.config();

// Inicializar el router primero
const router = new Router();

router.use('/playlists', playlists.routes());
router.use('/peliculas', peliculas.routes());
router.use('/logros', logros.routes())

// Rutas públicas
router.use(authRoutes.routes());

// Todas las rutas a partir de esta línea serán verificadas con el JWT
router.use(jwtMiddleware({ secret: process.env.JWT_SECRET }));

// Rutas protegidas
router.use('/users', users.routes());
router.use('/scope', scopeProtectedRoutes.routes());

module.exports = router;

