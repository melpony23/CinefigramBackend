const Koa = require('koa');
const KoaLogger = require('koa-logger');
const { koaBody } = require('koa-body');
const router = require('./routes.js');
const orm = require('./models');
const cors = require('@koa/cors');

const app = new Koa();

app.context.orm = orm;

// Configuración básica de CORS para permitir acceso desde todos los dominios (o ajusta según necesites)
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos HTTP permitidos
    allowedHeaders: ['Content-Type', 'Authorization'], // Cabeceras permitidas
    credentials: true, // Habilita el intercambio de credenciales (cookies, tokens, etc.)
  }));

app.use(KoaLogger());
app.use(koaBody());

app.use(router.routes());

//middleware personalizado
//app.use((ctx, next) => {
//    ctx.body = 'hola mundo :)'
//});

module.exports = app;
