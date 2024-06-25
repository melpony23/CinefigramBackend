'use strict';

const { Model } = require('sequelize');
const { UsuarioLogros, UsuarioSeguidores } = require('./index');

module.exports = (sequelize, DataTypes) => {
  class Usuario extends Model {
    static associate(models) {
      // Definición de asociaciones
      Usuario.hasMany(models.Playlist, {
        foreignKey: 'usuarioId',
        as: 'playlists',
      });

      Usuario.hasMany(models.Review, {
        foreignKey: 'usuarioId',
        as: 'reviews',
      });

      Usuario.hasMany(models.Comentario, {
        foreignKey: 'usuarioId',
        as: 'comentarios',
      });

      Usuario.belongsToMany(models.Playlist, {
        through: 'PlaylistUsuarios',
        as: 'likedPlaylists',
        foreignKey: 'usuarioId',
      });

      Usuario.belongsToMany(models.Logro, {
        through: 'UsuarioLogros',
        as: 'logros',
        foreignKey: 'usuarioId',
      });

      Usuario.belongsToMany(models.Usuario, {
        through: 'UsuarioSeguidores',
        as: 'seguidores',
        foreignKey: 'usuarioId',
        otherKey: 'seguidorId',
      });

      Usuario.belongsToMany(models.Usuario, {
        through: 'UsuarioSeguidores',
        as: 'seguidos',
        foreignKey: 'seguidorId',
        otherKey: 'usuarioId',
      });
    }

    // REVISAR ESTOS METODOS QUE DABAN ERROR PARA LOGIN Y REGISTRO DE USUARIOS
    // Métodos personalizados que estaban causando errores
    // async countSeguidos() {
    //   const { UsuarioSeguidores } = require('./index');
    //   const count = await UsuarioSeguidores.count({ where: { usuarioId: this.id } });
    //   return count;
    // }

    // async countSeguidores() {
    //   const { UsuarioSeguidores } = require('./index');
    //   const count = await UsuarioSeguidores.count({ where: { seguidorId: this.id } });
    //   return count;
    // }

    // async actualizarSeguidosYSeguidores() {
    //   const seguidosAntiguos = this.seguidos;
    //   const seguidoresAntiguos = this.seguidores;
    //   const seguidos = await this.countSeguidos();
    //   const seguidores = await this.countSeguidores();
    //   if (seguidos !== seguidosAntiguos || seguidores !== seguidoresAntiguos) {
    //     this.seguidos = seguidos;
    //     this.seguidores = seguidores;
    //     await this.save();
    //   }
    // }

    async getLogros() {
      const usuarioId = this.id;
      const logros = await UsuarioLogros.findAll({ where: { usuarioId: usuarioId } });
      return logros;
    }
  }

  Usuario.init({
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true,
      },
    },
    contraseña: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fotoPerfil: DataTypes.STRING,
    descripcion: DataTypes.TEXT,
    verificacion: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    esAdmin: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
  }, {
    sequelize,
    modelName: 'Usuario',
  });

  // Hook para ejecutar después de guardar un usuario
  Usuario.afterSave(async (usuario, options) => {
    // await usuario.actualizarSeguidosYSeguidores();
  });

  return Usuario;
};
