const Router = require('koa-router');
const authRoutes = require("./routes/authentication.js")

const router = new Router();

router.use(authRoutes.routes());

/*
Acá van las rutas ej: router.use('/movies', movies.routes());
*/

router.get('/', async (ctx) => {
  ctx.body = 'Hello, world!';
});

module.exports = router;
