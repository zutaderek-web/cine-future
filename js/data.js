/* Datos del sitio usados por la reserva de butacas.
   Para pasar una película de "Próximos estrenos" a cartelera cambia  estado: "proximo"  por  "cartelera"
   y mueve su tarjeta en peliculas.html a la pestaña "En cartelera". */
const PELICULAS = [
  {
    "id": "godzilla",
    "titulo": "Godzilla Minus Zero",
    "genero": "Acción",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/godzilla.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "ratoncitos",
    "titulo": "Ratoncitos en apuros",
    "genero": "Familiar",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/ratoncitos.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "ebenezer",
    "titulo": "Ebenezer: Los fantasmas de Navidad",
    "genero": "Fantasía",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/ebenezer.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "gato-sombrero",
    "titulo": "El gato con sombrero",
    "genero": "Animación",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/gato-sombrero.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "migrantes",
    "titulo": "Migrantes",
    "genero": "Drama",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "En español",
        "poster": "img/posters/migrantes.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "juegos-hambre",
    "titulo": "Los juegos del hambre: Amanecer en la cosecha",
    "genero": "Ciencia ficción",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/juegos-hambre-dob.jpg"
      },
      {
        "nombre": "Subtitulada",
        "poster": "img/posters/juegos-hambre-sub.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "gran-sangre",
    "titulo": "La gran sangre: Ojo x ojo",
    "genero": "Acción",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "En español",
        "poster": "img/posters/gran-sangre.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "casa-galletas",
    "titulo": "La casa de las galletas",
    "genero": "Drama",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "En español",
        "poster": "img/posters/casa-galletas.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "corazon-bestia",
    "titulo": "El corazón de la bestia",
    "genero": "Aventura",
    "estado": "cartelera",
    "versiones": [
      {
        "nombre": "Subtitulada",
        "poster": "img/posters/corazon-bestia.jpg"
      }
    ],
    "estreno": null,
    "textoEstreno": null
  },
  {
    "id": "hechizo",
    "titulo": "Hechizo: Bienvenidos a Hexe",
    "genero": "Animación",
    "estado": "proximo",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/hechizo.jpg"
      }
    ],
    "estreno": "2026-11-26",
    "textoEstreno": "Estreno: 26 de noviembre"
  },
  {
    "id": "nueva-focker",
    "titulo": "La nueva Focker",
    "genero": "Comedia",
    "estado": "proximo",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/focker-dob.jpg"
      },
      {
        "nombre": "Subtitulada",
        "poster": "img/posters/focker-sub.jpg"
      }
    ],
    "estreno": "2026-11-26",
    "textoEstreno": "Estreno: 26 de noviembre"
  },
  {
    "id": "spiderman",
    "titulo": "Spider-Man: Un nuevo nuevo día",
    "genero": "Superhéroes",
    "estado": "proximo",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/spiderman.jpg"
      }
    ],
    "estreno": "2026-12-03",
    "textoEstreno": "Estreno: 3 de diciembre"
  },
  {
    "id": "yo-soy-rocky",
    "titulo": "Yo soy Rocky",
    "genero": "Drama",
    "estado": "proximo",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/rocky-dob.jpg"
      },
      {
        "nombre": "Subtitulada",
        "poster": "img/posters/rocky-sub.jpg"
      }
    ],
    "estreno": "2026-12-10",
    "textoEstreno": "Próximamente"
  },
  {
    "id": "duna",
    "titulo": "Duna: Parte tres",
    "genero": "Ciencia ficción",
    "estado": "proximo",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/duna-dob.jpg"
      },
      {
        "nombre": "Subtitulada",
        "poster": "img/posters/duna-sub.jpg"
      }
    ],
    "estreno": "2026-12-17",
    "textoEstreno": "Estreno: 17 de diciembre"
  },
  {
    "id": "avengers",
    "titulo": "Avengers: Doomsday",
    "genero": "Superhéroes",
    "estado": "proximo",
    "versiones": [
      {
        "nombre": "Doblada",
        "poster": "img/posters/avengers-dob.jpg"
      },
      {
        "nombre": "Subtitulada",
        "poster": "img/posters/avengers-sub.jpg"
      }
    ],
    "estreno": "2026-12-17",
    "textoEstreno": "Estreno: 17 de diciembre"
  }
];

const SEDES = [
  {
    "id": "miraflores",
    "nombre": "CineFuture Miraflores"
  },
  {
    "id": "san-isidro",
    "nombre": "CineFuture San Isidro"
  },
  {
    "id": "san-miguel",
    "nombre": "CineFuture San Miguel"
  },
  {
    "id": "surco",
    "nombre": "CineFuture Surco"
  },
  {
    "id": "los-olivos",
    "nombre": "CineFuture Los Olivos"
  },
  {
    "id": "arequipa",
    "nombre": "CineFuture Arequipa"
  },
  {
    "id": "trujillo",
    "nombre": "CineFuture Trujillo"
  }
];

// Precios en soles según el estado de la película y el tipo de día
const PRECIOS = {
  cartelera: { normal: 12, especial: 15 },  // especial = domingo o feriado
  proximo:   { normal: 15, especial: 20 }
};

// Feriados nacionales del Perú (año-mes-día)
const FERIADOS = [
  "2026-01-01", "2026-04-02", "2026-04-03", "2026-05-01", "2026-06-07", "2026-06-29", "2026-07-23",
  "2026-07-28", "2026-07-29", "2026-08-06", "2026-08-30", "2026-10-08", "2026-11-01", "2026-12-08",
  "2026-12-09", "2026-12-25",
  "2027-01-01", "2027-03-25", "2027-03-26", "2027-05-01", "2027-06-07", "2027-06-29", "2027-07-23",
  "2027-07-28", "2027-07-29", "2027-08-06", "2027-08-30", "2027-10-08", "2027-11-01", "2027-12-08",
  "2027-12-09", "2027-12-25"
];
