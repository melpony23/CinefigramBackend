'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class PlaylistPelicula extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      PlaylistPelicula.belongsTo(models.Playlist, { foreignKey: 'playlistId' });
      PlaylistPelicula.belongsTo(models.Pelicula, { foreignKey: 'peliculaId' }
      )
    }
  }
  PlaylistPelicula.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },

    playlistId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Playlist',
        key: 'id',
      },
    },

    peliculaId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Pelicula',
        key: 'id',
      },
    }
  }, {
    sequelize,
    modelName: 'PlaylistPelicula',
  });
  return PlaylistPelicula;
};