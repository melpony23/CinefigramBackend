const Router = require('koa-router');

const playlists = require('./routes/playlists');
const peliculas = require('./routes/peliculas');

/*
Acá van las rutas ej: router.use('/movies', movies.routes());
*/

const router = new Router();
router.use('/playlists', playlists.routes())
router.use('/peliculas', peliculas.routes())


module.exports = router;
