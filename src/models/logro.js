'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Logro extends Model {

    static associate(models) {
      // ASOCIACIONES
      Logro.belongsToMany(models.Usuario, {
        through: 'UsuarioLogros',
        as: 'usuarios',
        foreignKey: 'logroId'
      });
    }
    //  METODOS
    async countUsuarios() {
      const { UsuarioLogros } = require('./index'); 
      const count = await UsuarioLogros.count({ where: { logroId: this.id } });
      return count;
    }

    async calcularRareza() {
      const usuariosConLogro = await this.countUsuarios();
      const totalUsuarios = await sequelize.models.Usuario.count();
      return usuariosConLogro / totalUsuarios;
    }
    

  }
  Logro.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    logo: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    rareza: {
      type: DataTypes.VIRTUAL, 
      get() {
        return this.calcularRareza();
      }
    }
  }, {
    sequelize,
    modelName: 'Logro',
  });
  return Logro;
};