const { Logro, Usuario, UsuarioLogro } = require('../models');

const getLogros = async (usuarioId) => {
    try {
        real_logros = [];
        const usuario = await Usuario.findByPk(usuarioId);
        console.log(`id usuario en get logros: ${usuario.id}`)
        const usuariologros = await UsuarioLogro.findAll({ where: { usuarioId: usuario.id } });
        const logrosId = usuariologros.map(UsuarioLogro => UsuarioLogro.logroId);
        console.log(`logrosid ${logrosId}`);
        const logros = await Logro.findAll({ where: { id: logrosId } });
        console.log(`un logros:${logros}`);
        return logros;
    } catch (error) {

    }
}

module.exports = getLogros;