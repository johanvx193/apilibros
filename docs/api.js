
const API_URL = "http://localhost:3000/libros";

// Crear un nuevo libro
export async function crearLibro(titulo, autor, paginas) {
  const res = await fetch(`${API_URL}/new`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ titulo, autor, paginas }),
  });

  return res.json();
}

// Listar libros
export async function obtenerLibros() {
  const res = await fetch(`${API_URL}/list`);
  return res.json();
}

// Buscar libro por ID
export async function buscarLibro(id) {
  const res = await fetch(`${API_URL}/${id}`);

  if (!res.ok) throw new Error("Libro no encontrado");

  return res.json();
}

// Buscar libro por título
export async function buscarLibroTitulo(titulo) {
  const res = await fetch(`${API_URL}/busqueda/${titulo}`);

  if (!res.ok) throw new Error("Libro no encontrado");

  return res.json();
}

// Actualizar libro
export async function actualizarLibro(id, titulo, autor, paginas) {

    const response = await fetch(`http://localhost:3000/libros/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            titulo,
            autor,
            paginas
        })
    });

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || "No se pudo actualizar el libro");
    }

    return await response.json();
}
// Eliminar libro
export async function eliminarLibro(id) {
    const response = await fetch(`http://localhost:3000/libros/${id}`, {
        method: "DELETE"
    });

    if (!response.ok) {
        const mensaje = await response.text();
        throw new Error(mensaje || "No se pudo eliminar el libro");
    }

    return true;
}
