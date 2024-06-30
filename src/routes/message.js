const Router = require('koa-router');
const router = new Router();

const { Message, Usuario } = require('../models'); // Importa tus modelos Sequelize

// GET /api/messages - Obtener todos los mensajes
router.get('/', async (ctx) => {
  const chatId = ctx.params.chatId;
  try {
    const messages = await Message.findAll({
      where: { chatId },
      include: [
        {
          model: Usuario,
          as: 'usuario',
          attributes: ['id', 'username'],
        },
      ],
      order: [['timestamp', 'ASC']],
    });
    ctx.body = messages;
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: 'Error al obtener los mensajes' };
  }
});

// POST /api/messages - Crear un nuevo mensaje
router.post('/', async (ctx) => {
  const { contenido, usuarioId, chatId } = ctx.request.body;

  try {
    const newMessage = await Message.create({ contenido, usuarioId, chatId });
    ctx.body = newMessage;
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: 'Error al crear el mensaje' };
  }
});

// GET /api/messages/:id - Obtener detalles de un mensaje por ID
router.get('/:id', async (ctx) => {
  const { id } = ctx.params;

  try {
    const message = await Message.findByPk(id, {
      include: [{ model: Usuario, attributes: ['id', 'username'] }], // Incluir información del usuario que envió el mensaje
    });

    if (!message) {
      ctx.status = 404;
      ctx.body = { error: 'Mensaje no encontrado' };
      return;
    }

    ctx.body = message;
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: 'Error al obtener el mensaje' };
  }
});

module.exports = router;
