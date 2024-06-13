const Koa = require('koa');
const KoaLogger = require('koa-logger');
const { koaBody } = require('koa-body');
const cors = require('@koa/cors')
const router = require('./routes.js');

const app = new Koa();

app.use(cors());

app.use(KoaLogger());
app.use(koaBody());

app.use(router.routes());

//middleware personalizado
app.use((ctx, next) => {
    ctx.body = 'hola mundo :)'
});

module.exports = app;
