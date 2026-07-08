import FormularioCliente from "@/components/FormularioCliente";

export default function NuevoClientePage() {
  return (
    <>
      <a href="/clientes" className="back-link">
        ← Volver al listado
      </a>
      <div className="page-header">
        <div>
          <h1>Nuevo cliente</h1>
          <p>Se agregará a tu cartera al guardar.</p>
        </div>
      </div>
      <FormularioCliente />
    </>
  );
}
