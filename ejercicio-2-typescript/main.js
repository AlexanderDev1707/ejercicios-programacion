"use strict";
/*
  ================================================
  Ejercicio 2: Enumeraciones en TypeScript
  ================================================
*/
// Paso 1: Definimos las enumeraciones para los catalogos.
// Usamos "String Enums" para que al imprimirlos muestren un texto claro.
// Catalogo de Generos de peliculas.
var GeneroPelicula;
(function (GeneroPelicula) {
    GeneroPelicula["Accion"] = "Accion";
    GeneroPelicula["Drama"] = "Drama";
    GeneroPelicula["Comedia"] = "Comedia";
    GeneroPelicula["Terror"] = "Terror";
    GeneroPelicula["CienciaFiccion"] = " Ciencia Ficci\u00F3n";
})(GeneroPelicula || (GeneroPelicula = {}));
// Catalogo de Paises de Origen
var PaisOrigen;
(function (PaisOrigen) {
    PaisOrigen["Venezuela"] = "Venezuela";
    PaisOrigen["Mexico"] = "Mexico";
    PaisOrigen["EstadosUnidos"] = "Estados Unidos";
    PaisOrigen["Francia"] = "Francia";
    PaisOrigen["Japon"] = "Japon";
})(PaisOrigen || (PaisOrigen = {}));
// Paso 3: Crear una funcion para mostrar la informacion de la pelicula en la consola.
// El tipo de retorno es "void" porque no devuelve ningun valor, solo imprime.
function mostrarInfoPelicula(peli) {
    console.log("---------------------------------------");
    console.log(`Detalles de la Película: "${peli.titulo}"`);
    console.log(`Genero: ${peli.genero}`);
    console.log(`Pais de Origen: ${peli.pais}`);
    console.log("---------------------------------------");
}
// Paso 4: Creamos y montamos ejemplos
const pelicula1 = {
    titulo: "Mad Max: Fury Road",
    genero: GeneroPelicula.Accion,
    pais: PaisOrigen.EstadosUnidos,
};
const pelicula2 = {
    titulo: "Papita, Maní, Tostón",
    genero: GeneroPelicula.Comedia,
    pais: PaisOrigen.Venezuela,
};
// Mostramos los resultados
console.log("=== EJECUTANDO EL EJERCICIO 2 ===\n");
mostrarInfoPelicula(pelicula1);
mostrarInfoPelicula(pelicula2);
