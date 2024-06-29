const Koa = require('koa');
const http = require('http');
const socketIo = require('socket.io');
const { Message } = require('./models'); // Asegúrate de importar el modelo Message

const app = new Koa();
const server = http.createServer(app.callback());

const io = socketIo(server, {
  cors: {
    origin: '*', // Ajusta según tu dominio de frontend en Netlify
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization'], // Cabeceras permitidas
    credentials: true // Si necesitas enviar cookies o credenciales
  }
});

io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);

  socket.on('joinRoom', (roomId) => {
    socket.join(roomId);
    console.log(`Usuario ${socket.id} se unió a la sala ${roomId}`);
  });

  socket.on('sendMessage', async (data) => {
    try {
      const newMessage = await Message.create({
        contenido: data.contenido,
        usuarioId: data.usuarioId,
        chatId: data.chatId,
      });

      socket.emit('message', {
        id: newMessage.id,
        contenido: newMessage.contenido,
        usuarioId: newMessage.usuarioId,
        chatId: newMessage.chatId,
        timestamp: newMessage.timestamp,
      });

      console.log('Nuevo mensaje guardado y emitido:', newMessage);
    } catch (error) {
      console.error('Error al guardar el mensaje:', error);
    }
  });

  socket.on('disconnect', () => {
    console.log('Usuario desconectado:', socket.id);
  });
});

module.exports = {
  server,
  io
};
