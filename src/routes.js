const Router = require('koa-router');


const router = new Router();

/*
Acá van las rutas ej: router.use('/movies', movies.routes());
*/

router.get('/', async (ctx) => {
    ctx.body = 'Hello, world!';
  });
  
module.exports = router;