const Router = require('koa-router');
const router = new Router();

const { Playlist } = require('../models/pelicula');

// POST '/': CREAR PLAYLIST
router.post('playlist.create', '/', async (ctx) => {
    try {
        const playlist = await Playlist.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = playlist;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/' : MOSTRAR TODAS LAS PLAYLISTS PÚBLICAS
router.get('playlist.showAll', '/', async (ctx) => {
    try {
        const playlists = await Playlist.findAll({ where: { esPublica: true } })
        ctx.status = 200;
        ctx.body = playlists;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/usuario/:id' : MOSTRAR PLAYLISTS DEL USUARIO
router.get('playlist.showByUsuario', '/usuario/:id', async (ctx) => {
    try {
        const playlists = await Playlist.findAll({ where: { usuarioId: ctx.params.id } })
        ctx.status = 200;
        ctx.body = playlists;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/:id' : MOSTRAR UNA PLAYLIST
router.get('playlist.showOne', '/:id', async (ctx) => {
    try {
        const playlist = await Playlist.findByPk(ctx.params.id)
        if (playlist) {
            ctx.status = 200;
            ctx.body = playlist;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Playlist not found' };
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message }
    }
})

// GET '/populares'  : MOSTRAR CANT DE PLAYLISTS POPULARES
router.get('playlist.populares', '/populares', async (ctx) => {
    try {
        const playlists = await Playlist.findAll({ order: ['likes', 'DESC'] }, { limit: 4 })
        ctx.status = 200;
        ctx.body = playlists;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message }
    }
})

// PATCH '/:id/' : ACTUALIZAR PLAYLIST
router.patch('playlist.udpate', '/:id', async (ctx) => {
    try {
        await Playlist.update(ctx.request.body, {
            where: { id: ctx.params.id },
        });

        const updatedPlaylist = await Playlist.findByPk(ctx.params.id);

        if (updatedPlaylist) {
            ctx.status = 200;
            ctx.body = updatedPlaylist;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Playlist not found' };
        }

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// DELETE '/:id' : ELIMINAR PLAYLIST
router.delete('playlist.delete', '/:id', async (ctx) => {
    try {
        const playlist = await Playlist.findByPk(ctx.params.id);
        if (playlist) {
            await playlist.destroy();
            ctx.status = 204;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Playlist nos found' };
        }

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

module.exports = router;