'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Message extends Model {
    static associate(models) {
      Message.belongsTo(models.Usuario, {
        foreignKey: 'usuarioId',
        as: 'usuario',
      });

      Message.belongsTo(models.Chat, {
        foreignKey: 'chatId',
        as: 'chat',
      });
    }
  }

  Message.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    contenido: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    timestamp: {
      type: DataTypes.DATE,
      defaultValue: DataTypes.NOW,
      allowNull: false,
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
    chatId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Chat',
        key: 'id',
      },
      allowNull: false,
      onDelete: 'CASCADE',
    },
  }, {
    sequelize,
    modelName: 'Message',
  });

  return Message;
};
