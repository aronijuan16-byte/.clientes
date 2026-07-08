import { NextResponse } from "next/server";
import { obtenerClientes, crearCliente } from "@/lib/db";

export async function GET() {
  const clientes = await obtenerClientes();
  return NextResponse.json(clientes);
}

export async function POST(request) {
  const datos = await request.json();

  if (!datos.nombre || !datos.email) {
    return NextResponse.json(
      { error: "Nombre y email son obligatorios." },
      { status: 400 }
    );
  }

  const nuevoCliente = await crearCliente(datos);
  return NextResponse.json(nuevoCliente, { status: 201 });
}
