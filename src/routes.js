const Router = require('koa-router');

const playlists = require('./routes/playlists');

/*
Acá van las rutas ej: router.use('/movies', movies.routes());
*/

const router = new Router();
router.use('/playlists', playlists.routes())


module.exports = router;
