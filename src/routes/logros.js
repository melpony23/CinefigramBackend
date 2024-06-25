const Router = require('koa-router');
const router = new Router();

const {Logro} = require('../models');

// POST '/' CREAR LOGRO
router.post('logro.create', '/', async (ctx) => {
    try {
        const logro = await Logro.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = logro;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/' MOSTRAR LOGROS
router.get('logros.showAll', '/', async (ctx) => {
    try {
        const logros = await Logro.findAll();
        ctx.status = 200;
        ctx.body = logros;
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// GET '/:id' MOSTRAR UN LOGRO
router.get('logro.showOne', '/:id', async (ctx) => {
    try {
        const logro = await Logro.findByPk(ctx.params.id)
        if (logro) {
            ctx.status = 200;
            ctx.body = logro;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Logro not found' };
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message }
    }
})

// GET MOSTRAR LOGROS DE UN USUARIO
// A través de función en modelo usuario



// PATCH '/:id' ACTUALIZAR LOGRO
router.patch('logro.udpate', '/:id', async (ctx) => {
    try {
        await Logro.update(ctx.request.body, {
            where: { id: ctx.params.id },
        });

        const updatedLogro = await Logro.findByPk(ctx.params.id);

        if (updatedLogro) {
            ctx.status = 200;
            ctx.body = updatedLogro;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Logro not found' };
        }

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

// DELETE '/:id' ELIMINAR LOGRO
router.delete('logro.delete', '/:id', async (ctx) => {
    try {
        const logro = await Logro.findByPk(ctx.params.id);
        if (logro) {
            await logro.destroy();
            ctx.status = 204;
        } else {
            ctx.status = 404;
            ctx.body = { error: 'Logro nos found' };
        }

    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
})

module.exports = router;
