const Router = require('koa-router');
var jwt = require('jsonwebtoken');
const { Usuario } = require('../models');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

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
    try {
        let user = await Usuario.findOne({ where: { username: authinfo.username } });
        if (user) {
            ctx.body = `El usuario '${authinfo.username}' ya existe`;
            ctx.status = 400;
            return;
        }

        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(authinfo.contraseña, saltRounds);

        user = await Usuario.create({
            username: authinfo.username,
            contraseña: hashPassword,
            email: authinfo.email,
            fotoPerfil: authinfo.fotoPerfil,
            descripcion: authinfo.descripcion
        });

        ctx.body = {
            username: user.username,
            email: user.email
        };

        ctx.status = 201;
    } catch (error) {
        console.error('Error al crear usuario:', error);
        ctx.body = error.message || 'Error al crear usuario';
        ctx.status = 400;
    }
});

router.post("authentication.login", "/login", async (ctx) => {
    let user;
    const authinfo = ctx.request.body;
    try {
        user = await Usuario.findOne({ where: { username: authinfo.username } });
    } 
    catch (error) {
        ctx.body = error;
        ctx.status = 400;
        return
    }
    if (!user) {
        ctx.body = `el usuario '${authinfo.username}' no fue encontrado`;
        ctx.status = 400;
        return;
    }

    const validPassword = await bcrypt.compare(authinfo.contraseña, user.contraseña)

    if (validPassword) {
        ctx.body = {
            username: authinfo.username,
            email: authinfo.email,
            fotoPerfil: authinfo.fotoPerfil,
            descripcion: authinfo.descripcion 
        };
        ctx.status = 200;
     }else {
        ctx.body = "contraseña incorrecta";
        ctx.status = 400;
        return;
    }

    //Aqui creamos el token de autenticacion JWT

    const expirationSeconds = 1 * 60 * 60 * 24; //Dura un dia
    const JWT_PRIVATE_KEY = process.env.JWT_SECRET;
    var token = jwt.sign(
        { scope: ['user'] },
        JWT_PRIVATE_KEY,
        { subject: user.id.toString() },
        { expiresIn: expirationSeconds }
    );

    ctx.body = {
        "access token": token,
        "token_type": "Bearer",
        "expires_in": expirationSeconds
    }
    ctx.status = 200;
})


module.exports = router;