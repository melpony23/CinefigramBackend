'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class ChatUsuario extends Model {
    static associate(models) {
      // Definir asociaciones si es necesario
    }
  }

  ChatUsuario.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    chatId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Chat',
        key: 'id',
      },
      allowNull: false,
      onDelete: 'CASCADE',
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Usuario',
        key: 'id',
      },
      allowNull: false,
      onDelete: 'CASCADE',
    },
  }, {
    sequelize,
    modelName: 'ChatUsuario',
  });

  return ChatUsuario;
};
