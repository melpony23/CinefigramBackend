const Router = require('koa-router');
const router = new Router();

const { Chat, Usuario, ChatUsuario } = require('../models'); // Importa tus modelos Sequelize

// GET /api/chats - Obtener todos los chats (donde el usuario es participante o no)
router.get('/', async (ctx) => {
    const { usuarioId } = ctx.query;
  
    try {
      let chats;
      if (usuarioId) {
        chats = await Chat.findAll({
          include: [{
            model: Usuario,
            as: 'participantes',
            attributes: ['id', 'username'],
            through: {
              model: ChatUsuario,
              where: { usuarioId: usuarioId }
            }
          }]
        });
      } else {
        chats = await Chat.findAll({
          include: [{ model: Usuario, as: 'participantes', attributes: ['id', 'username'] }]
        });
      }
  
      console.log(chats.toString()); // Imprime la consulta SQL generada
  
      ctx.body = chats;
    } catch (err) {
      ctx.status = 500;
      ctx.body = { error: 'Error al obtener los chats' };
      console.error('Error al obtener los chats:', err);
    }
  });
  
// POST /api/chats - Crear un nuevo chat
router.post('/', async (ctx) => {
  const { nombre, descripcion, participantes } = ctx.request.body;

  try {
    const newChat = await Chat.create({ nombre, descripcion });

    // Agregar participantes al chat si se proporcionan
    if (participantes && participantes.length > 0) {
      await newChat.addParticipantes(participantes); // Asumiendo que addParticipantes es un método generado por Sequelize
    }

    ctx.body = newChat;
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: 'Error al crear el chat' };
  }
});

// GET /api/chats/:id - Obtener detalles de un chat por ID
router.get('/:id', async (ctx) => {
  const { id } = ctx.params;

  try {
    const chat = await Chat.findByPk(id, {
      include: [{ model: Usuario, as: 'participantes', attributes: ['id', 'username'] }]
    });

    if (!chat) {
      ctx.status = 404;
      ctx.body = { error: 'Chat no encontrado' };
      return;
    }

    ctx.body = chat;
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: 'Error al obtener el chat' };
  }
});

module.exports = router;
