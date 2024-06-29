const Router = require('koa-router');
const router = new Router();

const { Comentario } = require('../models');


// POST '/' CREAR comentatrio
router.post('comments.create', '/', async (ctx) => {
    try {
        const comment = await Comentario.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = comment;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})


//GET '/:id' Muestra el Comentario de ese Id 
router.get("comments.showById", "/:id", async (ctx) => {

    try {
        const comment = await Comentario.findByPk(ctx.params.id)
        if (!comment) {
            ctx.status = 404;
            ctx.body = { error: "Comentario no encontrado" };
            return;
        }
        ctx.body = comment;
        ctx.status = 200;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 400;
    }
});


// GET '/review/:id' MOSTRAR TODAS Los COMENTARIOS DE UNA Review
router.get('comments.showByReview', '/review/:id', async (ctx) => {
    try {
        const comments = await Comentario.findAll({ where: { reviewId: ctx.params.id } })
        ctx.status = 200;
        ctx.body = comments;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/usuario/:id' MOSTRAR TODAS Los COMENTARIOS DE UN USUARIO
router.get('comments.showByUsuario', '/usuario/:id', async (ctx) => {
    try {
        const comments = await Comentario.findAll({ where: { usuarioId: ctx.params.id } })
        ctx.status = 200;
        ctx.body = comments;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})



// PATCH '/:id' ACTUALIZAR COMENTARIO
router.patch('comments.update', '/:id', async (ctx) => {
    try {
        await Comentario.update(ctx.request.body, {
            where: { id: ctx.params.id },
        });

        const updatedComment = await Comentario.findByPk(ctx.params.id);

        if (updatedComment) {
            ctx.status = 200;
            ctx.body = updatedComment;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Comentario not found' };
        }

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
}
)

// DELETE '/:id' ELIMINAR 
router.delete('comments.delete', '/:id', async (ctx) => {
    try {
        const comment = await Comentario.findByPk(ctx.params.id);
        if (comment) {
            await comment.destroy();
            ctx.status = 204;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Comentario not found' };
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

module.exports = router;

