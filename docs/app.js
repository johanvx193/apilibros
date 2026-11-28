
import {  crearLibro,obtenerLibros,buscarLibro,buscarLibroTitulo,actualizarLibro,eliminarLibro} from "./api.js";


const form = document.getElementById("form-libro");
const listaLibros = document.getElementById("lista-libros");

const buscarId = document.getElementById("buscar-id");
const btnBuscar = document.getElementById("btn-buscar");
const resultadoBusqueda = document.getElementById("resultado-busqueda");

const buscarTitulo = document.getElementById("buscar-titulo");
const btnBuscarTitulo = document.getElementById("btn-buscar-titulo");
const resultadoTitulo = document.getElementById("resultado-titulo");

const formActualizar = document.getElementById("form-actualizar");
const resultadoActualizar = document.getElementById("resultado-actualizar");

const formEliminar = document.getElementById("form-eliminar");
const resultadoEliminar = document.getElementById("resultado-eliminar");


// Vista crear libro

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const autor = document.getElementById("autor").value.trim();
  const paginas = Number(document.getElementById("paginas").value);

  try {
    await crearLibro(titulo, autor, paginas);

    alert("Libro creado correctamente");

    form.reset();
    await cargarLibros();

  } catch (error) {
    alert("Error al crear el libro: " + error.message);
  }
});


// Vista listar libro

async function cargarLibros() {
  try {
    const libros = await obtenerLibros();

    listaLibros.innerHTML = "";

    if (libros.length === 0) {
      listaLibros.innerHTML = "<li>No hay libros registrados</li>";
      return;
    }

    libros.forEach((libro) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <strong>Título:</strong> ${libro.titulo} <br>
        <strong>Autor:</strong> ${libro.autor} <br>
        <strong>Páginas:</strong> ${libro.paginas} <br>
        <strong>ID:</strong> ${libro._id}
        <hr>
      `;

      listaLibros.appendChild(li);
    });

  } catch (error) {
    listaLibros.innerHTML = "<li>Error al cargar los libros</li>";
    console.error(error);
  }
}

cargarLibros();


// Vista buscar libro por id

btnBuscar.addEventListener("click", async () => {

  const id = buscarId.value.trim();

  if (!id) {
    alert("Ingresa un ID");
    return;
  }

  try {
    const libro = await buscarLibro(id);

    resultadoBusqueda.innerHTML = `
      <p><strong>Título:</strong> ${libro.titulo}</p>
      <p><strong>Autor:</strong> ${libro.autor}</p>
      <p><strong>Páginas:</strong> ${libro.paginas}</p>
      <p><strong>ID:</strong> ${libro._id}</p>
    `;

  } catch (error) {
    resultadoBusqueda.innerHTML = `
      <p style="color:red">${error.message}</p>
    `;
  }
});

// Vista buscar libro por titulo o nombre

btnBuscarTitulo.addEventListener("click", async () => {

  const titulo = buscarTitulo.value.trim();

  if (!titulo) {
    alert("Ingresa el título del libro");
    return;
  }

  try {
    const libros = await buscarLibroTitulo(titulo);

    resultadoTitulo.innerHTML = "";

    if (libros.length === 0) {
      resultadoTitulo.innerHTML = "<li>No se encontraron libros</li>";
      return;
    }

    libros.forEach((libro) => {
      const li = document.createElement("li");

      li.innerHTML = `
        <strong>Título:</strong> ${libro.titulo} <br>
        <strong>Autor:</strong> ${libro.autor} <br>
        <strong>Páginas:</strong> ${libro.paginas} <br>
        <strong>ID:</strong> ${libro._id}
        <hr>
      `;

      resultadoTitulo.appendChild(li);
    });

  } catch (error) {
    resultadoTitulo.innerHTML = `
      <li style="color:red">${error.message}</li>
    `;
  }
});


// Vista actualizar libro

formActualizar.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = document.getElementById("id-actualizar").value.trim();
  const titulo = document.getElementById("nuevo-titulo").value.trim();
  const autor = document.getElementById("nuevo-autor").value.trim();
  const paginas = Number(document.getElementById("nuevo-paginas").value);

  if (!id || !titulo || !autor || !Number.isInteger(paginas) || paginas <= 0) {
    alert("Ingresa todos los datos correctamente");
    return;
  }

  try {
    await actualizarLibro(id, titulo, autor, paginas);

    resultadoActualizar.innerHTML = `
      <p>Libro actualizado correctamente</p>
    `;

    formActualizar.reset();

    await cargarLibros();

  } catch (error) {
    resultadoActualizar.innerHTML = `
      <p style="color:red">${error.message}</p>
    `;
  }
});


// Vista eliminar libro

formEliminar.addEventListener("submit", async (event) => {
  event.preventDefault();

  const id = document.getElementById("id-eliminar").value.trim();

  if (!id) {
    alert("Ingresa el ID del libro");
    return;
  }

  if (!confirm("¿Estás seguro de que deseas eliminar este libro?")) {
    return;
  }

  try {
    await eliminarLibro(id);

    resultadoEliminar.innerHTML = `
      <p>Libro eliminado correctamente</p>
    `;

    formEliminar.reset();

    await cargarLibros();

  } catch (error) {
    resultadoEliminar.innerHTML = `
      <p style="color:red">${error.message}</p>
    `;
  }
});





