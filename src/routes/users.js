const { Usuario } = require('../models');
const Router = require('koa-router');
const getLogros = require('../controllers/getLogrosByUsuarioId');

const router = new Router();

router.get('users.list', '/', async (ctx) => {
  try {
    const users = await Usuario.findAll();
    ctx.body = users;
    ctx.status = 200;
  } catch (error) {
    ctx.body = { error: error.message };
    ctx.status = 400;
  }
});

router.get('user.showByUsername', '/:username', async (ctx) => {
  const username = ctx.params.username;

  try {
    const user = await Usuario.findOne({ where: { username } });
    if (!user) {
      ctx.status = 404;
      ctx.body = { error: 'Usuario no encontrado' };
      return;
    }
    ctx.body = user;
    ctx.status = 200;
  } catch (error) {
    ctx.body = { error: error.message };
    ctx.status = 400;
  }
});

// Obtener logros del usuario
router.get('user.showLogros', '/:id/logros', async (ctx) => {
  try {
    const logros = await getLogros(ctx.params.id);
    ctx.status = 200;
    ctx.body = logros;
    console.log('Llamaste a la ruta get logros');
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Actualizar información de usuario ayuda chat GPT
router.put('user.update', '/:username', async (ctx) => {
  const username = ctx.params.username;
  const { email, descripcion, fotoPerfil } = ctx.request.body;

  if (!email || !descripcion || !fotoPerfil) {
    ctx.status = 400;
    ctx.body = { error: 'Todos los campos son obligatorios' };
    return;
  }

  // Validar formato de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    ctx.status = 400;
    ctx.body = { error: 'Formato de email no válido' };
    return;
  }

  try {
    const user = await Usuario.findOne({ where: { username } });
    if (!user) {
      ctx.status = 404;
      ctx.body = { error: 'Usuario no encontrado' };
      return;
    }

    // Actualizar el usuario con los nuevos datos
    user.email = email;
    user.descripcion = descripcion;
    user.fotoPerfil = fotoPerfil;

    await user.save(); // Guardar los cambios en la base de datos

    ctx.body = { message: 'Usuario actualizado exitosamente', user };
    ctx.status = 200;
  } catch (error) {
    ctx.body = { error: error.message };
    ctx.status = 500;
  }
});

// Eliminar usuario por username ayuda chat GPT
router.delete('user.delete', '/:username', async (ctx) => {
  const username = ctx.params.username;

  try {
    const user = await Usuario.findOne({ where: { username } });
    if (!user) {
      ctx.status = 404;
      ctx.body = { error: 'Usuario no encontrado' };
      return;
    }

    await user.destroy(); // Eliminar el usuario de la base de datos

    ctx.body = { message: 'Usuario eliminado exitosamente' };
    ctx.status = 200;
  } catch (error) {
    ctx.body = { error: error.message };
    ctx.status = 500;
  }
});

module.exports = router;
