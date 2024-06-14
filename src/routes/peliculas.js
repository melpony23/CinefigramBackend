const Router = require('koa-router');
const router = new Router();


const { Pelicula } = require('../models');

// POST TODAS LAS PELICULAS
router.get('peliculas.create', '/', async (ctx) => {

    try {
        const peliculas = await getpeliculas();
        ctx.body = peliculas;
        ctx.status = 201;
        console.log(peliculas)

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

module.exports = router;

