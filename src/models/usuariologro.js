'use strict';

const {
  Model,
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class UsuarioLogro extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      UsuarioLogro.belongsTo(models.Usuario, { foreignKey: 'usuarioId' });
      UsuarioLogro.belongsTo(models.Logro, { foreignKey: 'logroId' });
    }
  }
  UsuarioLogro.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      references: {
        model: 'Usuarios',
        key: 'id',
      },
    },
    logroId:
    {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'Logros',
        key: 'id',
      },
    },

  }, {
    sequelize,
    modelName: 'UsuarioLogro',
  });
  return UsuarioLogro;
};
