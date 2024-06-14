'use strict';
const axios = require('axios');

function adult(adulto) {
  if (adulto) {
    return '+18';
  } else {
    return 'No +18';
  }
}

function ajustar_info(bulk_info) {
  const peliculas = []
  for (const elem of bulk_info) {
    const pelicula = {
      id: elem.id,
      titulo: elem.original_title,
      imagen: 'https://image.tmdb.org/t/p/original/' + elem.poster_path,
      sinopsis: elem.overview,
      fechaEstreno: new Date(elem.release_date),
      ranking: elem.vote_average,
      genero: '',
      director: '',
      cast: '',
      clasificacion: adult(elem.adult),
      createdAt: new Date(),
      updatedAt: new Date()
    }
    peliculas.push(pelicula);
  }
  return peliculas;
}

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

    const instancia_axios = axios.create({
      headers: {
        accept: 'application/json',
        Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhMzllNzk0ZDY3NTQ5MDM3MzVkNGZjNjdmZDNlZDRhMSIsInN1YiI6IjY2NmIzOWYyN2QzOTFlMDBiNTcwYWNkYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.ebupYoPNS4naJtD6VhGatzKhlq0V7ER350Whacpy3YQ'
      }
    })

    const info_total = [];
    for (let i = 1; i < 4; i++) {
      await instancia_axios.get(`https://api.themoviedb.org/3/movie/popular?language=en-US&page=${i}`)
        .then(response => {
          const movies = (response.data.results);
          const Info = ajustar_info(movies);
          info_total.push(Info);
        })
        .catch(error => console.error(error));
    }
    const info_final = info_total.flat()
    console.log(info_final);
    queryInterface.bulkInsert('Peliculas', info_final, {});
  },
  /**
   * 
   * Add seed commands here.
   *
   * Example:
   * await queryInterface.bulkInsert('People', [{
   *   name: 'John Doe',
   *   isBetaMember: false
   * }], {});
  */

  async down(queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
