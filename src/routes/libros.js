import express from "express";
import Libro from "../models/Libro.js";
const router = express.Router();

//crear nuevo libro
router.post("/new", async (req, res) => {
  const libro = new Libro({
    titulo: req.body.titulo,
    autor: req.body.autor,
    paginas: req.body.paginas,
  });
  try {
    await libro.save();
    res.json(libro);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al guardar el libro");
  }
});


//listar todos los libros
router.get("/list", async (req, res) => {
  try {
    const libros = await Libro.find();
    res.json(libros);
  } catch (error) {
    res.status(500).send("Error al obtener los libros");
    console.error(error);
  }
});


//Obtener un libro por id
router.get("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const libro = await Libro.findById(id);
    if (libro) {
      res.json(libro);
    } else {
      res.status(404).send("Libro no encontrado");
    }
  } catch (error) {
    res.status(500).send("Error al buscar el libro");
    console.error(error);
  }
});

//Actualizar un libro

router.put("/:id", async (req, res) => {
  const id = req.params.id;
  try {
    const libro = await Libro.findByIdAndUpdate(
      id,
      {
        titulo: req.body.titulo,
        autor: req.body.autor,
        paginas: req.body.paginas,
      },
      { new: true },
    );
    if (libro) {
      res.json(libro);
    } else {
      res.status(404).send("Libro no encontrado");
    }
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al actualizar el libro");
  }
});

//Eliminar un libro

 
router.delete("/:id", async (req, res) => {
    try {
        const libro = await Libro.findByIdAndDelete(req.params.id);

        if (libro) {
            res.status(204).send();
        } else {
            res.status(404).send("Libro no encontrado");
        }

    } catch (error) {
        console.error("ERROR AL ELIMINAR:", error);

        res.status(500).json({
            mensaje: "Error al eliminar el libro",
            error: error.message
        });
    }
});

//Buscar un libro por su titulo


 // BUSCAR LIBRO POR TITULO

router.get("/busqueda/:titulo", async (req, res) => {
    try {
        const libro = await Libro.find({
      titulo: req.params.titulo
      });

        if (libro.length > 0) {
            res.status(200).json(libro);
        } else {
            res.status(404).json({
                mensaje: "Libro no encontrado"
            });
        }

    } catch (error) {
        res.status(500).json({
            mensaje: "Error al buscar el libro",
            error: error.message
        });
    }
});

export default router;

