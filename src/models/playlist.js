'use strict';

const {
  Model,
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Playlist extends Model {
    static associate(models) {
      // ASOCIACIONES
      Playlist.belongsTo(models.Usuario, {
        foreignKey: 'usuarioId',
        as: 'usuario',
      });

      Playlist.belongsToMany(models.Usuario, {
        through: 'PlaylistUsuarios',
        as: 'likedUsers',
        foreignKey: 'playlistId',
      });

      Playlist.belongsToMany(models.Pelicula, {
        through: 'PlaylistPeliculas',
        as: 'peliculas',
        foreignKey: 'playlistId',
      });
    }
  }
  Playlist.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING,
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
    descripcion: DataTypes.TEXT,
    esPublica: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Usuarios',
        key: 'id',
      },
    },
  }, {
    sequelize,
    modelName: 'Playlist',
  });
  return Playlist;
};
