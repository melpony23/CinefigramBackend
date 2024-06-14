const Router = require('koa-router');
const router = new Router();

const { Pelicula } = require('../models');

// GET '/' MOSTRAR TODAS LAS PELICULAS
router.get('peliculas.showAll', '/', async (ctx) => {
    try {
        const peliculas = await Pelicula.findAll();
        ctx.status = 200;
        ctx.body = peliculas;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/:id' MOSTRAR 1 PELICULA
router.get('pelicula.showOne', '/unica/:id', async (ctx) => {
    try {
        const pelicula = await Pelicula.findByPk(ctx.params.id)
        if (pelicula) {
            ctx.status = 200;
            ctx.body = pelicula;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Pelicula not found' };
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message }
    }
})

// GET '/populares' MOSTRAR PELICULAS CON MEJOR RANKING
router.get('peliculas.populares', '/populares', async (ctx) => {
    try {
        const peliculas = await Pelicula.findAll({ limit: 10, order: [['ranking', 'DESC']] })
        ctx.status = 200;
        ctx.body = peliculas;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message }
    }
})


module.exports = router;

