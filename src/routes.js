const Router = require('koa-router');
const authRoutes = require('./routes/authentication');
const users = require('./routes/users');
const jwtMiddleware = require('koa-jwt');
const dotenv = require('dotenv');
const scopeProtectedRoutes = require('./routes/scope');
const playlists = require('./routes/playlists');
const peliculas = require('./routes/peliculas');
const chat = require('./routes/chat');
const message = require('./routes/message'); // Importa las rutas de mensajes

dotenv.config();

// Inicializar el router primero
const router = new Router();

router.use('/playlists', playlists.routes());
router.use('/peliculas', peliculas.routes());

// Rutas públicas
router.use(authRoutes.routes());

// Todas las rutas a partir de esta línea serán verificadas con el JWT
router.use(jwtMiddleware({ secret: process.env.JWT_SECRET }));

// Rutas protegidas
router.use('/users', users.routes());
router.use('/scope', scopeProtectedRoutes.routes()); 
router.use('/chats', chat.routes());
router.use('/chats/:chatId/messages', message.routes());

// En scope definir la ruta protegida de los admin

module.exports = router;

