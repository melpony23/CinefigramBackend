const Koa = require('koa');
const KoaLogger = require('koa-logger');
const { koaBody } = require('koa-body');
const cors = require('@koa/cors')
const router = require('./routes.js');
const orm = require('./models');

const app = new Koa();

app.context.orm = orm;

// cors para poder hacer peticiones desde el frontend
app.use(cors());

app.use(KoaLogger());
app.use(koaBody());

// app.use((req, res, next) => {
//     res.setHeader("Access-Control-Allow-Origin", "*");
//     res.setHeader("Access-Control-Allow-Methods", "POST, GET, PUT , PATCH, DELETE");
//     res.setHeader("Access-Control-Allow-Headers", "Content-Type");
//     next();
//})

app.use(router.routes());

//middleware personalizado
app.use((ctx, next) => {
    ctx.body = 'hola mundo :)'
});

module.exports = app;
