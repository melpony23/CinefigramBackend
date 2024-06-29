// websocket.js
const http = require('http');
const socketIo = require('socket.io');
const { Message } = require('./models'); // Asegúrate de importar el modelo Message
const app = require('./app'); // Asegúrate de importar tu aplicación Koa

// Crear el servidor HTTP que también manejará las conexiones WebSocket
const server = http.createServer(app.callback());

const io = socketIo(server, {
  cors: {
    origin: '*', // Ajusta según tu dominio de frontend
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

      // Emitir el mensaje a todos los clientes en la misma sala
      io.to(data.chatId).emit('message', {
        id: newMessage.id,
        contenido: newMessage.contenido,
        usuarioId: newMessage.usuarioId,
        chatId: newMessage.chatId,
        timestamp: newMessage.createdAt,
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

module.exports = { server, io };
