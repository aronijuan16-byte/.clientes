import fs from "fs/promises";
import path from "path";

const DB_PATH = path.join(process.cwd(), "data", "clientes.json");

async function leerClientes() {
  try {
    const contenido = await fs.readFile(DB_PATH, "utf-8");
    return JSON.parse(contenido);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

async function guardarClientes(clientes) {
  await fs.writeFile(DB_PATH, JSON.stringify(clientes, null, 2), "utf-8");
}

export async function obtenerClientes() {
  const clientes = await leerClientes();
  return clientes.sort(
    (a, b) => new Date(b.creadoEn) - new Date(a.creadoEn)
  );
}

export async function obtenerClientePorId(id) {
  const clientes = await leerClientes();
  return clientes.find((c) => c.id === id) || null;
}

export async function crearCliente(datos) {
  const clientes = await leerClientes();
  const nuevoCliente = {
    id: Date.now().toString(),
    nombre: datos.nombre?.trim() || "",
    email: datos.email?.trim() || "",
    telefono: datos.telefono?.trim() || "",
    empresa: datos.empresa?.trim() || "",
    creadoEn: new Date().toISOString(),
  };
  clientes.push(nuevoCliente);
  await guardarClientes(clientes);
  return nuevoCliente;
}

export async function actualizarCliente(id, datos) {
  const clientes = await leerClientes();
  const indice = clientes.findIndex((c) => c.id === id);
  if (indice === -1) return null;

  clientes[indice] = {
    ...clientes[indice],
    nombre: datos.nombre?.trim() ?? clientes[indice].nombre,
    email: datos.email?.trim() ?? clientes[indice].email,
    telefono: datos.telefono?.trim() ?? clientes[indice].telefono,
    empresa: datos.empresa?.trim() ?? clientes[indice].empresa,
  };

  await guardarClientes(clientes);
  return clientes[indice];
}

export async function eliminarCliente(id) {
  const clientes = await leerClientes();
  const clientesFiltrados = clientes.filter((c) => c.id !== id);
  const eliminado = clientesFiltrados.length !== clientes.length;
  if (eliminado) await guardarClientes(clientesFiltrados);
  return eliminado;
}
