const Router = require('koa-router');
var jwt = require('jsonwebtoken');
const { Usuario } = require('../models')

const router = new Router();

// {
//     "username: username",
//     "contraseña: 12345",
//     "mail: micorreo@uc.cl"
//     "fotoPerfil: https://st2.depositphotos.com/6840962/10388/i/450/depositphotos_103880126-stock-illustration-moscow-russia-march-23-2015.jpg"
//     "descripcion: hola"
// }

router.post("authentication.signup", "/signup", async (ctx) => {
    const authinfo = ctx.request.body;
    let user = await Usuario.findOne({ where: { username: authinfo.username } });
    if (user) {
        ctx.body = `The username '${authinfo.username}' already exist`;
        ctx.status = 400;
        return;
    }
    try {
        user = await ctx.orm.User.create({
            username: authinfo.username,
            contraseña: authinfo.contraseña,
            mail: authinfo.mail,
            fotoPerfil: authinfo.fotoPerfil,
            descripcion: authinfo.descripcion
        })
    } catch (error) {
        ctx.body = error;
        ctx.status = 400;
        return
    }

    ctx.body = {
        username: user.username,
        mail: user.mail
    };

    ctx.status = 201;
})

module.exports = router;