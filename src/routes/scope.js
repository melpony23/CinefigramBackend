const Router = require('koa-router');
const authUtils = require('../lib/auth/jwt');

const router = new Router();

// scope para manejar acceso de los users
router.get('/protecteduser', authUtils.isUser, async (ctx) => {
    ctx.body = {
        message: "Bienvenido a la ruta protegida scope user", user: ctx.state.user
    }
});

// scope para manejar acceso de los admins
router.get('/protectedadmin', authUtils.isAdmin, async (ctx) => {
    ctx.body = {
        message: "Bienvenido a la ruta protegida scope admin", user: ctx.state.user
    }
});

module.exports = router;