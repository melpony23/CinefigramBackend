'use strict';

const {
  Model
} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Pelicula extends Model {

    static associate(models) {
      //ASOCIACIONES
      Pelicula.hasMany(models.Review, {
        foreignKey: 'peliculaId',
        as: 'reviews',
      });

      Pelicula.belongsToMany(models.Playlist, {
        through: 'PlaylistPeliculas',
        as: 'playlists',
        foreignKey: 'peliculaId'
      });
    }
    // METODOS DE INSTANCIA
    
  }
  Pelicula.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    imagen: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    sinopsis: DataTypes.TEXT,
    fechaEstreno: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    ranking: {
      type: DataTypes.FLOAT,
      defaultValue: 0,
    },
    genero: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    director: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    cast: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    clasificacion: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  }, {
    sequelize,
    modelName: 'Pelicula',
  });
  return Pelicula;
};