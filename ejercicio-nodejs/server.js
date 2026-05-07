// Paso 3 - Crear el servidor para procesar las peticiones

// Importaciones necesarias
const http = require("http"); // Módulo para crear el servidor
const fs = require("fs"); // Módulo para leer archivos
const querystring = require("querystring"); // Módulo para procesar consultas

// Creamos el servidor
const server = http.createServer((req, res) => {
  // Lógica para mostrar la primera página (index.html)
  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(fs.readFileSync("index.html"));
  }

  // Lógica de la interceptación de datos
  if (req.method === "POST" && req.url === "/procesar") {
    let cuerpoData = "";

    // Escuchamos la llegada de los datos por fragmentos
    req.on("data", (fragmento) => {
      cuerpoData += fragmento.toString();
    });

    // Una vez recibimos todo, procesamos e interceptamos
    req.on("end", () => {
      // Extraemos el nombre del animal del formulario
      const formulario = querystring.parse(cuerpoData);
      const animal = formulario.animal;

      // Leemos la segunda página y reemplazamos el marcador antes de enviar
      let contenidoPagina = fs.readFileSync("resultado.html", "utf-8");
      const paginaFinal = contenidoPagina.replace("{{nombreAnimal}}", animal);

      // Respondemos en el navegador cargando la nueva vista con el dato interceptado
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(paginaFinal);
    });
  }
});

server.listen(3000, () => {
  console.log(`Servidor corriendo en http://localhost:3000`);
});
