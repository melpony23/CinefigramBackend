'use strict';

const {
  Model,
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Review extends Model {
    static associate(models) {
      // ASOCIACIONES
      Review.hasMany(models.Comentario, {
        foreignKey: 'reviewId',
        as: 'comentarios',
      });

      Review.belongsTo(models.Usuario, {
        foreignKey: 'usuarioId',
        as: 'usuario',
      });
      Review.belongsTo(models.Pelicula, {
        foreignKey: 'peliculaId',
        as: 'pelicula',
      });
    }

    static async checkLogros(usuarioId) {
      const { Logro } = sequelize.models;
      const logros = await Logro.findAll();
      const primerReview = logros.find(logro => logro.titulo === 'Tu primera Review');
      const reviewerExperto = logros.find(logro => logro.titulo === 'Reviewer Experto');
      const logrosOtorgados = [];

      const reviewsCount = await Review.count({ where: { usuarioId } });

      if (reviewsCount === 1 && primerReview) {
        await Logro.agregarLogro(usuarioId, primerReview.id);
        logrosOtorgados.push(primerReview);
      }

      if (reviewsCount === 10 && reviewerExperto) {
        await Logro.agregarLogro(usuarioId, reviewerExperto.id);
        logrosOtorgados.push(reviewerExperto);
      }
      return logrosOtorgados;
    }
  }
  Review.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    texto: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    likes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    calificacion: {
      type: DataTypes.INTEGER,
      allowNull: false,
      validate: {
        min: 1,
        max: 5,
      },
      dislikes: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
      },
      estado: DataTypes.STRING,
      fecha: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
      },
      usuarioId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Usuarios',
          key: 'id',
        },
      },
      peliculaId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: 'Peliculas',
          key: 'id',
        },
      },

    },
  }, {
    sequelize,
    modelName: 'Review',
  });
  return Review;
};
