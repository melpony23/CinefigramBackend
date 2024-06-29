// index.js
const dotenv = require('dotenv');
const app = require('./app.js');
const db = require('./models');
const { server: websocketServer } = require('./websocket'); // Importa el servidor combinado HTTP/WebSocket

dotenv.config();

const PORT = process.env.PORT || 10000; // Usa el puerto proporcionado por OnRender o un puerto por defecto

db.sequelize
  .authenticate()
  .then(() => {
    console.log('Connection to the database has been established successfully.');

    websocketServer.listen(PORT, (err) => { // Usa websocketServer para manejar tanto HTTP como WebSocket
      if (err) {
        return console.error('Failed to start server', err);
      }
      console.log(`Server (HTTP and WebSocket) listening on port ${PORT}`);
    });

  })
  .catch((err) => console.error('Unable to connect to the database:', err));
