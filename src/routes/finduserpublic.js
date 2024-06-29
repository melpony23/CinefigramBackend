const { Usuario } = require('../models');
const Router = require('koa-router');
const { Op } = require('sequelize');

const router = new Router();



router.get("user.showById", "/:id", async (ctx) => {

    try {
        const user = await Usuario.findByPk(ctx.params.id)
        if (!user) {
            ctx.status = 404;
            ctx.body = { error: "Usuario no encontrado" };
            return;
        }
        ctx.body = user;
        ctx.status = 200;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 400;
    }
});

router.get("users.list", "/list/:id", async (ctx) => {
    try {
        const users = await Usuario.findAll({
            where: {
                id: {
                    [Op.not]: ctx.params.id
                }
            },
            limit: 8
        });
        ctx.body = users;
        ctx.status = 200;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 400;
    }
});

router.get("user.showByUsername", "/username/:username", async (ctx) => {
    const username = ctx.params.username;
    
    try {
        const user = await Usuario.findOne({ where: { username } });
        if (!user) {
            ctx.status = 404;
            ctx.body = { error: "Usuario no encontrado" };
            return;
        }
        ctx.body = user;
        ctx.status = 200;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 400;
    }
});


module.exports = router;
