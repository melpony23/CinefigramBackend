const { Usuario } = require('../models')
const Router = require('koa-router');

const router = new Router();

router.get("users.list", "/", async (ctx) => {
    try {
        const users =  await Usuario.findAll();
        ctx.body = users;
        ctx.status = 200;
    }
    catch(error) {
        ctx.body = {error: error.message};
        ctx.status = 400;
    }
})

router.get("user.show", "/:id", async(ctx) => {
    try {
        const user =  await Usuario.findOne();
        ctx.body = user;
        ctx.status = 200;
    }
    catch(error) {
        ctx.body = {error: error.message};
        ctx.status = 400;
    }
})

module.exports = router;
