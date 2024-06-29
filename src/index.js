const dotenv = require('dotenv');
const db = require('./models');
const { server } = require('./websocket'); // Asegúrate que server incluye configuración de Socket.IO

dotenv.config();

const HTTP_PORT = process.env.PORT || 10000; // Puerto para el servidor HTTP

db.sequelize
  .authenticate()
  .then(() => {
    console.log('Connection to the database has been established successfully.');

    // Inicia el servidor HTTP que incluye Socket.IO
    server.listen(HTTP_PORT, (err) => {
      if (err) {
        return console.error('Failed to start HTTP server', err);
      }
      console.log(`HTTP server listening on port ${HTTP_PORT}`);
    });

  })
  .catch((err) => console.error('Unable to connect to the database:', err));


