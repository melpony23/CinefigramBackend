const dotenv = require('dotenv');
const app = require('./app.js');
const db = require('./models');
const { server: websocketServer } = require('./websocket'); // Importa el servidor WebSocket

dotenv.config();

const PORT = process.env.PORT || 10000;
const WS_PORT = process.env.WS_PORT || 1001; // Puerto para WebSocket

db.sequelize
  .authenticate()
  .then(() => {
    console.log('Connection to the database has been established successfully.');

    app.listen(PORT, (err) => {
      if (err) {
        return console.error('Failed', err);
      }
      console.log(`HTTP server listening on port ${PORT}`);
      return app;
    });

    // Configuración del servidor WebSocket
    websocketServer.listen(WS_PORT, (err) => {
      if (err) {
        return console.error('Failed to start WebSocket server', err);
      }
      console.log(`WebSocket server listening on port ${WS_PORT}`);
    });

  })
  .catch((err) => console.error('Unable to connect to the database:', err));
