import { notFound } from "next/navigation";
import { obtenerClientePorId } from "@/lib/db";
import FormularioCliente from "@/components/FormularioCliente";

export const dynamic = "force-dynamic";

export default async function EditarClientePage({ params }) {
  const cliente = await obtenerClientePorId(params.id);

  if (!cliente) {
    notFound();
  }

  return (
    <>
      <a href="/clientes" className="back-link">
        ← Volver al listado
      </a>
      <div className="page-header">
        <div>
          <h1>Editar cliente</h1>
          <p>{cliente.nombre}</p>
        </div>
      </div>
      <FormularioCliente clienteInicial={cliente} />
    </>
  );
}
