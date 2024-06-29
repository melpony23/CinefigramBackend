const { Pelicula, Playlist, PlaylistPelicula } = require('../models');

const getPeliculas = async (PlaylistId) => {
    try {
        const playlist = await Playlist.findByPk(PlaylistId);
        const tuplas = await PlaylistPelicula.findAll({ where: { playlistId: playlist.id } });
        const peliculas_id = tuplas.map(tupla => tupla.peliculaId);
        const peliculas = await Pelicula.findAll({ where: { id: peliculas_id } });
        return peliculas;
    } catch (error) {

    }
}



module.exports = getPeliculas;