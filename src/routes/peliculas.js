const Router = require('koa-router');
const router = new Router();
const { Op } = require('sequelize');
const { Pelicula } = require('../models');

// POST '/' CREAR PELICULA
router.post('pelicula.create', '/', async (ctx) => {
  try {
    const pelicula = await Pelicula.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = pelicula;
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// GET '/' MOSTRAR TODAS LAS PELICULAS
router.get('peliculas.showAll', '/', async (ctx) => {
  try {
    const peliculas = await Pelicula.findAll();
    ctx.status = 200;
    ctx.body = peliculas;
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// GET '/:id' MOSTRAR 1 PELICULA
router.get('pelicula.showOne', '/unica/:id', async (ctx) => {
  try {
    const pelicula = await Pelicula.findByPk(ctx.params.id);
    if (pelicula) {
      ctx.status = 200;
      ctx.body = pelicula;
    } else {
      ctx.status = 404;
      ctx.body = { error: 'Pelicula not found' };
    }
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// GET '/populares' MOSTRAR PELICULAS CON MEJOR RANKING
router.get('peliculas.populares', '/populares', async (ctx) => {
  try {
    const peliculas = await Pelicula.findAll({ limit: 10, order: [['ranking', 'DESC']] });
    ctx.status = 200;
    ctx.body = peliculas;
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// PATCH '/:id' ACTUALIZAR PELICULA
router.patch('peliculas.update', '/:id', async (ctx) => {
  try {
    await Pelicula.update(ctx.request.body, {
      where: { id: ctx.params.id },
    });

    const updatedPelicula = await Pelicula.findByPk(ctx.params.id);

    if (updatedPelicula) {
      ctx.status = 200;
      ctx.body = updatedPelicula;
    } else {
      ctx.status = 404;
      ctx.body = { error: 'Pelicula not found' };
    }
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// DELETE '/:id' ELIMINAR
router.delete('Pelicula.delete', '/:id', async (ctx) => {
  try {
    const pelicula = await Pelicula.findByPk(ctx.params.id);
    if (pelicula) {
      await pelicula.destroy();
      ctx.status = 204;
    } else {
      ctx.status = 404;
      ctx.body = { error: 'Pelicula not found' };
    }
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// GET '/search' BUSCAR PELICULAS POR TITULO
router.get('peliculas.search', '/search', async (ctx) => {
  const { search } = ctx.query;

  try {
    if (!search) {
      ctx.status = 400;
      ctx.body = { error: 'Parámetro de búsqueda "search" requerido' };
      return;
    }

    // Ajustar la búsqueda para utilizar la columna "titulo"
    const peliculas = await Pelicula.findAll({
      where: {
        titulo: {
          [Op.iLike]: `%${search}%`
        }
      }
    });

    ctx.status = 200;
    ctx.body = peliculas;
  } catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// GET '/search' BUSCAR  VARIAS PELICULAS POR TITULO
router.get('peliculas.search2', '/find_peliculas', async (ctx) => {
  const id_peliculas = [];
  const { search } = ctx.query;
  const queries = search.split(',')
  for (const element of queries) {
    try {
      if (!element) {
        ctx.status = 400;
        ctx.body = { error: 'Parámetro de búsqueda "search" requerido' };
        return;
      }

      // Ajustar la búsqueda para utilizar la columna "titulo"
      const pelicula = await Pelicula.findOne({
        where: {
          titulo: {
            [Op.iLike]: `%${element}%`
          }
        }
      }
      );
      const id = pelicula.getDataValue('id')
      id_peliculas.push(id);

    } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
    }
  };
  ctx.status = 200;
  ctx.body = id_peliculas;


});

module.exports = router;
