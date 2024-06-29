const { Logro, Usuario, UsuarioLogro } = require('../models');

const getLogros = async (usuarioId) => {
    try {
        const usuario = await Usuario.findByPk(usuarioId);
        console.log(`id usuario en get logros: ${usuario.id}`)
        const usuariologros = await UsuarioLogro.findAll({ where: { usuarioId: usuario.id } });
        const logrosId = usuariologros.map(UsuarioLogro => UsuarioLogro.logroId);
        const logros = await Logro.findAll({ where: { id: logrosId } });
        return logros;
    } catch (error) {

    }
}

module.exports = getLogros;