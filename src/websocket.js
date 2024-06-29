// websocket.js
const Koa = require('koa');
const http = require('http');
const socketIo = require('socket.io');
const { Message } = require('./models'); // Asegúrate de importar el modelo Message

const app = new Koa();
const server = http.createServer(app.callback()); 

const io = socketIo(server, {
  path: '/socket.io', // Asegúrate de que este path coincida con el cliente
  cors: {
    origin: '*', // Permite solicitudes desde esta URL
    methods: ['GET', 'POST'],
    credentials: true // Si necesitas enviar cookies o credenciales
  }
});

io.on('connection', (socket) => {
  console.log('Usuario conectado:', socket.id);

  socket.on('joinRoom', (roomId) => {
    socket.join(roomId);
    console.log(`Usuario ${socket.id} se unió a la sala ${roomId}`);
  });

    // En tu controlador de mensajes o en el manejo de eventos de Socket.io
  socket.on('sendMessage', async (data) => {
    try {
      // Guardar el mensaje en la base de datos usando el modelo Sequelize
      const newMessage = await Message.create({
        contenido: data.contenido,
        usuarioId: data.usuarioId,
        chatId: data.chatId,
      });

      // Emitir el mensaje a todos los clientes en la sala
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
      // Maneja el error según sea necesario (por ejemplo, enviar un mensaje de error al cliente)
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
