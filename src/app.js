//importamos todas la librerias para configurar nuestro proyecto
import express from "express";
import cors from "cors";

//crear instancia para express
const app = express();
//configura cors para permitir las peticiones desde el frontend
app.use(cors());
//configurar el express para que pueda recibir datos en formato json
app.use(express.json());

//"base de datos" en memoria
let tareas = [
    { id: 1, titulo: "Estudiar Node", completada: false },
    { id: 2, titulo: "Hacer la tarea de Express", completada: true },
    { id: 3, titulo: "Subir el proyecto a GitHub", completada: false },
];

//generacion de IDs: un contador que siempre avanza.
//Empieza en el id mas alto + 1 y nunca se reutiliza un id,
//aunque se elimine una tarea, asi no hay duplicados.
let siguienteId = Math.max(0, ...tareas.map((t) => t.id)) + 1;

function generarId() {
    return siguienteId++;
}

//---------------- funciones de validacion ----------------

//convierte el id de la url a numero; regresa null si no es un entero positivo
function obtenerId(idTexto) {
    if (!/^\d+$/.test(idTexto)) return null;
    const id = Number(idTexto);
    return id > 0 ? id : null;
}

//regresa un mensaje de error si el titulo no es valido, o null si esta bien
function validarTitulo(titulo) {
    if (titulo === undefined) return "El titulo es obligatorio";
    if (typeof titulo !== "string") return "El titulo debe ser texto";
    if (titulo.trim().length === 0) return "El titulo no puede estar vacio";
    if (titulo.trim().length > 100) return "El titulo no puede tener mas de 100 caracteres";
    return null;
}

//---------------- rutas ----------------

app.get("/", (req, res) => {
    res.send("Hola mundo desde mi servidor de express");
});

//consultar todas las tareas
app.get("/tareas", (req, res) => {
    res.json(tareas);
});

//consultar una tarea por ID
app.get("/tareas/:id", (req, res) => {
    const id = obtenerId(req.params.id);
    if (id === null) {
        return res.status(400).json({ mensaje: "El id debe ser un numero entero positivo" });
    }

    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ mensaje: `No existe la tarea con id ${id}` });
    }

    res.json(tarea);
});

//registrar una tarea (solo recibe el titulo, completada es false por default)
app.post("/tareas", (req, res) => {
    const body = req.body ?? {};
    const error = validarTitulo(body.titulo);
    if (error) {
        return res.status(400).json({ mensaje: error });
    }

    const nuevaTarea = {
        id: generarId(),
        titulo: body.titulo.trim(),
        completada: false,
    };
    tareas.push(nuevaTarea);

    res.status(201).json({ mensaje: "Tarea registrada", tarea: nuevaTarea });
});

//actualizar una tarea (se puede mandar titulo, completada o ambos)
app.put("/tareas/:id", (req, res) => {
    const id = obtenerId(req.params.id);
    if (id === null) {
        return res.status(400).json({ mensaje: "El id debe ser un numero entero positivo" });
    }

    const tarea = tareas.find((t) => t.id === id);
    if (!tarea) {
        return res.status(404).json({ mensaje: `No existe la tarea con id ${id}` });
    }

    const { titulo, completada } = req.body ?? {};
    if (titulo === undefined && completada === undefined) {
        return res.status(400).json({ mensaje: "Debes enviar titulo y/o completada" });
    }
    if (titulo !== undefined) {
        const error = validarTitulo(titulo);
        if (error) return res.status(400).json({ mensaje: error });
    }
    if (completada !== undefined && typeof completada !== "boolean") {
        return res.status(400).json({ mensaje: "completada debe ser true o false" });
    }

    if (titulo !== undefined) tarea.titulo = titulo.trim();
    if (completada !== undefined) tarea.completada = completada;

    res.json({ mensaje: "Tarea actualizada", tarea });
});

//eliminar una tarea
app.delete("/tareas/:id", (req, res) => {
    const id = obtenerId(req.params.id);
    if (id === null) {
        return res.status(400).json({ mensaje: "El id debe ser un numero entero positivo" });
    }

    const indice = tareas.findIndex((t) => t.id === id);
    if (indice === -1) {
        return res.status(404).json({ mensaje: `No existe la tarea con id ${id}` });
    }

    const [eliminada] = tareas.splice(indice, 1);
    res.json({ mensaje: "Tarea eliminada", tarea: eliminada });
});

//manejo de JSON mal formado en el body
app.use((err, req, res, next) => {
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({ mensaje: "El cuerpo de la peticion no es un JSON valido" });
    }
    res.status(500).json({ mensaje: "Error interno del servidor" });
});

export default app;
