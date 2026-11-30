import * as repo from '../repositories/usuariosRepository';

function validarDatos(nombre, edad) {
  if (!nombre || nombre.trim().length < 3) {
    throw new Error('El nombre debe tener al menos 3 caracteres');
  }
  const edadNum = Number(edad);
  if (String(edad).trim() === '' || !Number.isInteger(edadNum) || edadNum < 1 || edadNum > 120) {
    throw new Error('La edad debe ser un número entero entre 1 y 120');
  }
  return { nombre: nombre.trim(), edad: edadNum };
}
export async function listarUsuarios() {
  return await repo.obtenerUsuarios();
}
export async function obtenerUsuario(id) {
  const usuario = await repo.obtenerUsuarioPorId(Number(id));
  if (!usuario) throw new Error('Usuario no encontrado');
  return usuario;
}
export async function crearUsuario(nombre, edad) {
  const datos = validarDatos(nombre, edad);
  return await repo.insertarUsuario(datos.nombre, datos.edad);
}
export async function editarUsuario(id, nombre, edad) {
  const datos = validarDatos(nombre, edad);
  const cambios = await repo.actualizarUsuario(Number(id), datos.nombre, datos.edad);
  if (cambios === 0) throw new Error('No se encontró el usuario a actualizar');
}
export async function borrarUsuario(id) {
  const cambios = await repo.eliminarUsuario(Number(id));
  if (cambios === 0) throw new Error('No se encontró el usuario a eliminar');
}
