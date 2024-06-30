const Router = require('koa-router');
const router = new Router();

const { Review } = require('../models');


// POST '/' CREAR Review
router.post('review.create', '/', async (ctx) => {
    try {
        const review = await Review.create(ctx.request.body);
        const logros = await Review.checkLogros(ctx.request.body.usuarioId);
        ctx.status = 201;
        ctx.body = {review, logros};
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/populares' MOSTRAR Revies CON MEJOR Calificacion
router.get('reviews.populares', '/populares', async (ctx) => {
    try {
        const reviews = await Review.findAll({ limit: 10, order: [['calificacion', 'DESC']] })
        ctx.status = 200;
        ctx.body = reviews;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message }
    }
})

//GET '/:id' Muestra la review de ese Id 
router.get("review.showById", "/:id", async (ctx) => {

    try {
        const review = await Review.findByPk(ctx.params.id)
        if (!review) {
            ctx.status = 404;
            ctx.body = { error: "Review no encontrada" };
            return;
        }
        ctx.body = review;
        ctx.status = 200;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 400;
    }
});


// GET '/pelicula/:id' MOSTRAR TODAS LAS Review DE UNA PELICULA
router.get('reviews.showByPelicula', '/pelicula/:id', async (ctx) => {
    try {
        const reviews = await Review.findAll({ where: { peliculaId: ctx.params.id } })
        ctx.status = 200;
        ctx.body = reviews;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/usuario/:id' MOSTRAR TODAS LAS Review DE UN USUARIO
router.get('reviews.showByUsuario', '/usuario/:id', async (ctx) => {
    try {
        const reviews = await Review.findAll({ where: { usuarioId: ctx.params.id } })
        ctx.status = 200;
        ctx.body = reviews;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/usuario/:id/count' OBTENER NUMERO DE REVIEWS HECHAS POR UN USUARIO
router.get('reviews.countByUsuario', '/usuario/:id/count', async (ctx) => {
    try {
        const count = await Review.count({ where: { usuarioId: ctx.params.id } });
        ctx.status = 200;
        ctx.body = { count };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
});


// PATCH '/:id' ACTUALIZAR Review
router.patch('reviews.update', '/:id', async (ctx) => {
    try {
        await Review.update(ctx.request.body, {
            where: { id: ctx.params.id },
        });

        const updatedReview = await Review.findByPk(ctx.params.id);

        if (updatedReview) {
            ctx.status = 200;
            ctx.body = updatedReview;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Review not found' };
        }

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
}
)

// DELETE '/:id' ELIMINAR 
router.delete('review.delete', '/:id', async (ctx) => {
    try {
        const review = await Review.findByPk(ctx.params.id);
        if (review) {
            await review.destroy();
            ctx.status = 204;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Review not found' };
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/reviews/count/:id' OBTENER NUMERO DE REVIEWS DE UNA PELICULA
router.get('reviews.countByPelicula', '/count/:id', async (ctx) => {
    try {
        const count = await Review.count({ where: { peliculaId: ctx.params.id } });
        ctx.status = 200;
        ctx.body = { count };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
});

module.exports = router;

