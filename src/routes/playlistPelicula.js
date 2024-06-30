const Router = require('koa-router');
const router = new Router();

const { PlaylistPelicula } = require('../models');

// POST '/' CREAR TUPLAS PLAYLIST PELILCULA
router.post('playlistpelicula.create', '/', async (ctx) => {
  const ids = ctx.request.body.array;
  const idPeliculas = ids.split(',');
  const idPlaylist = ctx.request.body.id_playlist;
  if (idPeliculas.length == 1) {
    try {
      const playlistPelicula = await PlaylistPelicula.create({ playlistId: idPlaylist, peliculaId: idPeliculas });
      ctx.status = 201;
      ctx.body = playlistPelicula;
    } catch (err) {
      ctx.status = 500;
      ctx.body = { error: err.message };
    }
  } else {
    const tuplas = [];
    for (id of idPeliculas) {
      try {
        const playlistPelicula = await PlaylistPelicula.create({ playlistId: idPlaylist, peliculaId: id });
        tuplas.push(playlistPelicula);
      } catch (err) {
        if (err.name === 'SequelizeValidationError') {
          return res.status(400).json({
            success: false,
            msg: err.errors.map(e => e.message),
          });
        } else {
          ctx.status = 500;
          ctx.body = { error: err.message };
        }
      }
    }
    ctx.status = 201;
    ctx.body = tuplas;
  }
});

module.exports = router;
