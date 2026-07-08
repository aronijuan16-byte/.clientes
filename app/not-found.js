export default function NotFound() {
  return (
    <div className="card">
      <div className="empty-state">
        <h3>No encontramos esto</h3>
        <p>El cliente que buscas no existe o fue eliminado.</p>
        <a href="/clientes" className="btn btn-primary" style={{ marginTop: "1rem" }}>
          Volver al listado
        </a>
      </div>
    </div>
  );
}
