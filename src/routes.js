const Router = require('koa-router');
const authRoutes = require('./routes/authentication.js');
const users = require('./routes/users.js');
const jwtMiddleware = require('koa-jwt');
const dotenv = require('dotenv');
const scopeProtectedRoutes = require('./routes/scope.js');
const playlists = require('./routes/playlists');
const peliculas = require('./routes/peliculas');
const reviews = require('./routes/review');
const usersPublic = require('./routes/finduserpublic');
const comments =require('./routes/comments.js')
const logros = require('./routes/logros.js');
const chat = require('./routes/chat');
const message = require('./routes/message'); // Importa las rutas de mensajes
const playlistpelicula = require('./routes/playlistPelicula.js');

dotenv.config();

// Inicializar el router primero
const router = new Router();

router.use('/playlists', playlists.routes());
router.use('/peliculas', peliculas.routes());
router.use('/reviews', reviews.routes());
router.use('/userPublic', usersPublic.routes());
router.use('/comments', comments.routes());
router.use('/logros', logros.routes());
router.use('/playlistpeliculas', playlistpelicula.routes());

// Rutas públicas
router.use(authRoutes.routes());

// Todas las rutas a partir de esta línea serán verificadas con el JWT
router.use(jwtMiddleware({ secret: process.env.JWT_SECRET }));

// Rutas protegidas
router.use('/users', users.routes());
router.use('/scope', scopeProtectedRoutes.routes());
router.use('/chats', chat.routes());
router.use('/chats/:chatId/messages', message.routes());

module.exports = router;
