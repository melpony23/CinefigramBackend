const dotenv = require('dotenv');
const app = require('./app'); // Archivo principal de configuración de Koa
const db = require('./models'); // Archivo de configuración de la base de datos
const { server } = require('./websocket'); // Archivo de configuración de WebSocket

dotenv.config();

const HTTP_PORT = process.env.PORT || 10000; // Puerto para el servidor HTTP
const WS_PORT = process.env.WS_PORT || 10001; // Puerto para el servidor WebSocket

db.sequelize
  .authenticate()
  .then(() => {
    console.log('Connection to the database has been established successfully.');

    // Inicia el servidor HTTP
    app.listen(HTTP_PORT, (err) => {
      if (err) {
        return console.error('Failed to start HTTP server', err);
      }
      console.log(`HTTP server listening on port ${HTTP_PORT}`);
    });

    // Inicia el servidor WebSocket
    server.listen(WS_PORT, (err) => {
      if (err) {
        return console.error('Failed to start WebSocket server', err);
      }
      console.log(`WebSocket server listening on port ${WS_PORT}`);
    });

  })
  .catch((err) => console.error('Unable to connect to the database:', err));
