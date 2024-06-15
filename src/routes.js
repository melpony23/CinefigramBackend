const Router = require('koa-router');
const authRoutes = require("./routes/authentication.js")
const users = require("./routes/users.js")
const jwtMiddleware = require('koa-jwt')
const dotenv = require('dotenv');
const scopeProtectedRoutes = require('./routes/scope.js')

dotenv.config();

const playlists = require('./routes/playlists');
const peliculas = require('./routes/peliculas');

router.use(authRoutes.routes());

//Todas las rutas a partir de esta linea seran verificadas con el JWT
router.use(jwtMiddleware( { secret: process.env.JWT_SECRET} ))
router.use('/users', users.routes());
router.use('/scope', scopeProtectedRoutes.routes( ))

const router = new Router();
router.use('/playlists', playlists.routes())
router.use('/peliculas', peliculas.routes())


module.exports = router;
