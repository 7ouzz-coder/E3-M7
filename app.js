const { pool } = require("./db");

// Inserta una nueva tarea en la base de datos
const insertarTarea = async (titulo, descripcion) => {
  try {
    const resultado = await pool.query({
      text: "INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2)",
      values: [titulo, descripcion],
    });
    console.log(`Tarea "${titulo}" insertada con exito. Filas afectadas: ${resultado.rowCount}`);
  } catch (error) {
    console.error("Error al insertar tarea:", error.message);
  } finally {
    console.log("INSERT finalizado");
  }
};

// Actualiza una tarea existente en la base de datos
const actualizarTarea = async (id, nuevoTitulo, nuevaDescripcion) => {
  try {
    const resultado = await pool.query({
      text: "UPDATE tareas SET titulo = $1, descripcion = $2 WHERE id = $3",
      values: [nuevoTitulo, nuevaDescripcion, id],
    });
    console.log(`Tarea con ID ${id} actualizada. Filas afectadas: ${resultado.rowCount}`);
  } catch (error) {
    console.error("Error al actualizar tarea:", error.message);
  } finally {
    console.log("UPDATE finalizado");
  }
};

// Elimina una tarea de la base de datos
const eliminarTarea = async (id) => {
  try {
    const resultado = await pool.query({
      text: "DELETE FROM tareas WHERE id = $1",
      values: [id],
    });
    console.log(`Tarea con ID ${id} eliminada. Filas afectadas: ${resultado.rowCount}`);
  } catch (error) {
    console.error("Error al eliminar tarea:", error.message);
  } finally {
    console.log("DELETE finalizado");
  }
};

// Función principal para ejecutar las operaciones
const app = async () => {
  await insertarTarea("Nueva Tarea", "Descripcion de la nueva tarea.");
  await actualizarTarea(1, "Aprender PostgreSQL", "Completar todos los ejercicios de la guia de base de datos.");
  await eliminarTarea(2);

  await pool.end();
};

app();