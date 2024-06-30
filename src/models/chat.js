'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Chat extends Model {
    static associate(models) {
      Chat.belongsToMany(models.Usuario, {
        through: 'ChatUsuario',
        as: 'participantes',
        foreignKey: 'chatId',
        otherKey: 'usuarioId',
      });

      Chat.hasMany(models.Message, {
        foreignKey: 'chatId',
        as: 'messages',
      });
    }
  }

  Chat.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  }, {
    sequelize,
    modelName: 'Chat',
  });

  return Chat;
};
