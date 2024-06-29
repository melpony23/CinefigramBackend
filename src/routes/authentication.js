const Router = require('koa-router');
const jwt = require('jsonwebtoken');
const { Usuario } = require('../models');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');

const router = new Router();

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
            descripcion: authinfo.descripcion,
            verificacion: authinfo.verificacion, 
            esAdmin: authinfo.esAdmin 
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

    const saltRounds = 10;
    const hashPassword = await bcrypt.hash(authinfo.contraseña, saltRounds);

    user = await Usuario.create({
      username: authinfo.username,
      contraseña: hashPassword,
      email: authinfo.email,
      fotoPerfil: authinfo.fotoPerfil,
      descripcion: authinfo.descripcion,
    });

    ctx.body = {
      username: user.username,
      email: user.email,
    };

    ctx.status = 201;
  } catch (error) {
    console.error('Error al crear usuario:', error);
    ctx.body = error.message || 'Error al crear usuario';
    ctx.status = 400;
  }
});

router.post('authentication.login', '/login', async (ctx) => {
  const { username, contraseña } = ctx.request.body;

  if (!username || !contraseña) {
    ctx.status = 400;
    ctx.body = 'Usuario y contraseña son requeridos';
    return;
  }

    try {
        const user = await Usuario.findOne({ where: { username } });
        if (!user) {
            ctx.status = 400;
            ctx.body = `El usuario '${username}' no fue encontrado`;
            return;
        }

        const validPassword = await bcrypt.compare(contraseña, user.contraseña);
        if (!validPassword) {
            ctx.status = 400;
            ctx.body = 'Contraseña incorrecta';
            return;
        }

        const expirationSeconds = 1 * 60 * 60 * 24; // 1 día
        const JWT_PRIVATE_KEY = process.env.JWT_SECRET;

        // Definir el scope inicial como 'user'
        let scope = ['user'];

        // Si el usuario es administrador, agregar 'admin' al scope
        if (user.esAdmin) {
            scope.push('admin');
        }

        const token = jwt.sign(
            { scope: scope },
            JWT_PRIVATE_KEY,
            {
                subject: user.id.toString(),
                expiresIn: expirationSeconds
            }
        );

        ctx.status = 200;
        ctx.body = {
            "access_token": token,
            "token_type": "Bearer",
            "expires_in": expirationSeconds
        };
    } catch (error) {
        console.error('Error durante el inicio de sesión:', error);
        ctx.status = 500;
        ctx.body = 'Error interno del servidor';
    }
});

module.exports = router;
