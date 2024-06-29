'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Peliculas', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      titulo: {
        type: Sequelize.STRING,
      },
      imagen: {
        type: Sequelize.STRING,
      },
      sinopsis: {
        type: Sequelize.TEXT,
      },
      fechaEstreno: {
        type: Sequelize.DATE,
      },
      ranking: {
        type: Sequelize.FLOAT,
      },
      genero: {
        type: Sequelize.STRING,
      },
      director: {
        type: Sequelize.STRING,
      },
      cast: {
        type: Sequelize.STRING,
      },
      clasificacion: {
        type: Sequelize.STRING,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Peliculas');
  },
};
