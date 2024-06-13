const Router = require('koa-router');
const authRoutes = require("./routes/authentication.js")
const users = require("./routes/users.js")
const jwtMiddleware = require('koa-jwt')
const dotenv = require('dotenv');
const scopeProtectedRoutes = require('./routes/scope.js')

dotenv.config();

const router = new Router();

router.use(authRoutes.routes());

//Todas las rutas a partir de esta linea seran verificadas con el JWT
router.use(jwtMiddleware( { secret: process.env.JWT_SECRET} ))
router.use('/users', users.routes());
router.use('/scope', scopeProtectedRoutes.routes( ))

router.get('/', async (ctx) => {
  ctx.body = 'Hello, world!';
});

module.exports = router;
