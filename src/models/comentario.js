'use strict';

const {
  Model,
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Comentario extends Model {
    static associate(models) {
      // ASOCIACIONES
      Comentario.belongsTo(models.Usuario, {
        foreignKey: 'usuarioId',
        as: 'usuario',
      });
      Comentario.belongsTo(models.Review, {
        foreignKey: 'reviewId',
        as: 'review',
      });
    }
  }
  Comentario.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    texto: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    likes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    dislikes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    estado: DataTypes.STRING,
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Usuarios',
        key: 'id',
      },
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Usuarios',
        key: 'id',
      },
    },
    reviewId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Reviews',
        key: 'id',
      },
    },
  }, {
    sequelize,
    modelName: 'Comentario',
  });
  return Comentario;
};
