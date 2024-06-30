const Router = require('koa-router');
const router = new Router();

const { PlaylistPelicula } = require('../models');

// POST '/' CREAR TUPLAS PLAYLIST PELILCULA
router.post('playlistpelicula.create', '/', async (ctx) => {
    const ids = ctx.request.body.array;
    const id_peliculas = ids.split(',');
    const id_playlist = ctx.request.body.id_playlist;
    if (id_peliculas.length == 1) {
        try {
            const playlistPelicula = await PlaylistPelicula.create({ playlistId: id_playlist, peliculaId: id_peliculas })
            ctx.status = 201;
            ctx.body = playlistPelicula;
        } catch (err) {

        }
    } else {
        const tuplas = []
        for (id of id_peliculas) {
            try {
                const playlistPelicula = await PlaylistPelicula.create({ playlistId: id_playlist, peliculaId: id })
                tuplas.push(playlistPelicula);

            } catch (err) {
                if (err.name === 'SequelizeValidationError') {
                    return res.status(400).json({
                        success: false,
                        msg: err.errors.map(e => e.message)
                    })
                }
                else {
                    ctx.status = 500;
                    ctx.body = { error: err.message };
                }
            }
        }
        ctx.status = 201;
        ctx.body = tuplas;
    }

})

module.exports = router;