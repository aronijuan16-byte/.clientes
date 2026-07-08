import { NextResponse } from "next/server";
import {
  obtenerClientePorId,
  actualizarCliente,
  eliminarCliente,
} from "@/lib/db";

export async function GET(_request, { params }) {
  const cliente = await obtenerClientePorId(params.id);
  if (!cliente) {
    return NextResponse.json(
      { error: "Cliente no encontrado." },
      { status: 404 }
    );
  }
  return NextResponse.json(cliente);
}

export async function PUT(request, { params }) {
  const datos = await request.json();

  if (!datos.nombre || !datos.email) {
    return NextResponse.json(
      { error: "Nombre y email son obligatorios." },
      { status: 400 }
    );
  }

  const clienteActualizado = await actualizarCliente(params.id, datos);
  if (!clienteActualizado) {
    return NextResponse.json(
      { error: "Cliente no encontrado." },
      { status: 404 }
    );
  }
  return NextResponse.json(clienteActualizado);
}

export async function DELETE(_request, { params }) {
  const eliminado = await eliminarCliente(params.id);
  if (!eliminado) {
    return NextResponse.json(
      { error: "Cliente no encontrado." },
      { status: 404 }
    );
  }
  return NextResponse.json({ ok: true });
}
