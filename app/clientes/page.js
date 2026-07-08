import { obtenerClientes } from "@/lib/db";
import TablaClientes from "@/components/TablaClientes";

export const dynamic = "force-dynamic";

export default async function ClientesPage() {
  const clientes = await obtenerClientes();

  return (
    <>
      <div className="page-header">
        <div>
          <h1>Clientes</h1>
          <p>{clientes.length} en tu cartera</p>
        </div>
        <a href="/clientes/nuevo" className="btn btn-primary">
          + Nuevo cliente
        </a>
      </div>
      <TablaClientes clientesIniciales={clientes} />
    </>
  );
}
