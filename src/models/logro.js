'use strict';

const {
  Model,
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Logro extends Model {
    static associate(models) {
      // ASOCIACIONES
      Logro.belongsToMany(models.Usuario, {
        through: 'UsuarioLogros',
        as: 'usuarios',
        foreignKey: 'logroId',
      });
    }

    //  METODOS
    static async agregarLogro(usuarioId, logroId) {
      const { Usuario } = sequelize.models;
      try {
        const usuario = await Usuario.findByPk(usuarioId);
        const logro = await Logro.findByPk(logroId);

        if (!usuario) {
          throw new Error('Usuario no encontrado');
        }
        if (!logro) {
          throw new Error('Logro no encontrado');
        }
        // Agregar el logro al usuario
        await usuario.addLogro(logro);
        console.log(`Logro "${logro.titulo}" agregado al usuario "${usuario.username}".`);
      } catch (error) {
        console.error('Error al agregar el logro al usuario:', error);
        throw error;
      }
    }
    
    // async countUsuarios() {
    //   const count = await UsuarioLogro.count({ where: { logroId: this.id } });
    //   return count;
    // }

    // async calcularRareza() {
    //   const usuariosConLogro = await this.countUsuarios();
    //   const totalUsuarios = await sequelize.models.Usuario.count();
    //   console.log(usuariosConLogro);
    //   return (usuariosConLogro / totalUsuarios);

    // }

    calcularRareza(){
      return "aa";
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
        const rareza = this.calcularRareza();
        return rareza;
      },
    },
  }, {
    sequelize,
    modelName: 'Logro',
  });
  return Logro;
};
