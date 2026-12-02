# API de tareas (Node + Express)

## Uso
```bash
npm install
npm run dev   # http://localhost:3000
```

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | `/tareas` | Consultar todas las tareas |
| GET | `/tareas/:id` | Consultar una tarea por ID |
| POST | `/tareas` | Registrar una tarea. Body: `{ "titulo": "..." }` (completada = false por default) |
| PUT | `/tareas/:id` | Actualizar una tarea. Body: `{ "titulo": "...", "completada": true }` (uno o ambos) |
| DELETE | `/tareas/:id` | Eliminar una tarea |

## Validaciones
- El id debe ser un entero positivo (400) y la tarea debe existir (404).
- `titulo` es obligatorio al registrar, debe ser texto, no vacío y máximo 100 caracteres.
- `completada` debe ser booleano.
- Un JSON mal formado responde 400.

## Generación de IDs
Se usa un contador (`siguienteId`) que empieza en el id más alto + 1 y solo aumenta.
Los ids de tareas eliminadas nunca se reutilizan, así se evitan duplicados.
