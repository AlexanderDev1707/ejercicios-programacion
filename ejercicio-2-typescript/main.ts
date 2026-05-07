/*
  ================================================
  Ejercicio 2: Enumeraciones en TypeScript
  ================================================
*/

// Paso 1: Definimos las enumeraciones para los catalogos.
// Usamos "String Enums" para que al imprimirlos muestren un texto claro.

// Catalogo de Generos de peliculas.
enum GeneroPelicula {
  Accion = "Accion",
  Drama = "Drama",
  Comedia = "Comedia",
  Terror = "Terror",
  CienciaFiccion = " Ciencia Ficción",
}

// Catalogo de Paises de Origen
enum PaisOrigen {
  Venezuela = "Venezuela",
  Mexico = "Mexico",
  EstadosUnidos = "Estados Unidos",
  Francia = "Francia",
  Japon = "Japon",
}

// Paso 2: Creamos una interfaz para dar estructura a los datos de una pelicula.
// Esto nos asegura que cada objeto "Pelicula" tenga las propiedades correctas.
interface Pelicula {
  titulo: string;
  genero: GeneroPelicula;
  pais: PaisOrigen;
}

// Paso 3: Crear una funcion para mostrar la informacion de la pelicula en la consola.
// El tipo de retorno es "void" porque no devuelve ningun valor, solo imprime.
function mostrarInfoPelicula(peli: Pelicula): void {
  console.log("---------------------------------------");
  console.log(`Detalles de la Película: "${peli.titulo}"`);
  console.log(`Genero: ${peli.genero}`);
  console.log(`Pais de Origen: ${peli.pais}`);
  console.log("---------------------------------------");
}

// Paso 4: Creamos y montamos ejemplos
const pelicula1: Pelicula = {
  titulo: "Mad Max: Fury Road",
  genero: GeneroPelicula.Accion,
  pais: PaisOrigen.EstadosUnidos,
};

const pelicula2: Pelicula = {
  titulo: "Papita, Maní, Tostón",
  genero: GeneroPelicula.Comedia,
  pais: PaisOrigen.Venezuela,
};

// Mostramos los resultados
console.log("=== EJECUTANDO EL EJERCICIO 2 ===\n");
mostrarInfoPelicula(pelicula1);
mostrarInfoPelicula(pelicula2);
