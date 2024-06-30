const Koa = require('koa');
const KoaLogger = require('koa-logger');
const { koaBody } = require('koa-body');
const router = require('./routes.js');
const orm = require('./models');
const cors = require('@koa/cors');

const app = new Koa();

app.context.orm = orm;

// cors para poder hacer peticiones desde el frontend
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT','PATCH', 'DELETE'], // Métodos HTTP permitidos
    allowedHeaders: ['Content-Type', 'Authorization'], // Cabeceras permitidas
    credentials: true, // Habilita el intercambio de credenciales (cookies, tokens, etc.)
  }));

app.use(KoaLogger());
app.use(koaBody());

app.use(router.routes());

// middleware personalizado
// app.use((ctx, next) => {
//    ctx.body = 'hola mundo :)'
// });

module.exports = app;