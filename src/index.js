// server.js
const dotenv = require('dotenv');
const { server } = require('./websocket'); // Importa el servidor configurado
const db = require('./models');

dotenv.config();

const HTTP_PORT = process.env.PORT || 10000;

db.sequelize
  .authenticate()
  .then(() => {
    console.log('Conexión a la base de datos establecida correctamente.');

    // Inicia el servidor HTTP que incluye WebSocket
    server.listen(HTTP_PORT, (err) => {
      if (err) {
        return console.error('Error al iniciar el servidor HTTP', err);
      }
      console.log(`Servidor HTTP y WebSocket escuchando en el puerto ${HTTP_PORT}`);
    });
  })
  .catch((err) => console.error('No se puede conectar a la base de datos:', err));

// const dotenv = require('dotenv');
// const app = require('./app.js');
// const db = require('./models');
// const { server: websocketServer } = require('./websocket'); // Importa el servidor WebSocket

// dotenv.config();

// const PORT = process.env.PORT || 10000;
// const WS_PORT = process.env.WS_PORT || 3000; // Puerto para WebSocket

// db.sequelize
//   .authenticate()
//   .then(() => {
//     console.log('Connection to the database has been established successfully.');

//     app.listen(PORT, (err) => {
//       if (err) {
//         return console.error('Failed', err);
//       }
//       console.log(`HTTP server listening on port ${PORT}`);
//       return app;
//     });

//     // Configuración del servidor WebSocket
//     websocketServer.listen(WS_PORT, (err) => {
//       if (err) {
//         return console.error('Failed to start WebSocket server', err);
//       }
//       console.log(`WebSocket server listening on port ${WS_PORT}`);
//     });

//   })
//   .catch((err) => console.error('Unable to connect to the database:', err));
