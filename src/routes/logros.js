const Router = require('koa-router');
const router = new Router();

const { Logro, Usuario } = require('../models');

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
});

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
});

// GET '/:id' MOSTRAR UN LOGRO
router.get('logro.showOne', '/:id', async (ctx) => {
  try {
    const logro = await Logro.findByPk(ctx.params.id);
    if (logro) {
      ctx.status = 200;
      ctx.body = logro;
    } else {
      ctx.status = 404;
      ctx.body = { error: 'Logro not found' };
    }
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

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
});

// Obtener los logros de un Usuario
router.get('/usuarios/:id', async (ctx) => {
  try {
    const usuario = await Usuario.findByPk(ctx.params.id, {
      include: {
        model: Logro,
        as: 'logros',
        through: { attributes: [] },
      },
    });

    if (!usuario) {
      ctx.status = 404;
      ctx.body = { error: 'Logro not found' };
    } else {
      ctx.status = 200;
      ctx.body = usuario.logros;
    }
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

router.post('/usuarios/:usuarioId/:logroId', async (ctx) => {
  const logroId = ctx.params.logroId;
  const usuarioId = ctx.params.usuarioId;
  try {
    const response = await Logro.agregarALogro(usuarioId, logroId);
    ctx.status = 200;
    ctx.body = { message: 'Logro agregado al usuario exitosamente.' };
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: 'Error al agregar el logro al usuario.' };
  }
});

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
});

module.exports = router;
