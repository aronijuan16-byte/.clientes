"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

function codigoDe(clientes, id) {
  // El código refleja el orden real de alta del cliente (el más antiguo es 001).
  const ordenAscendente = [...clientes].sort(
    (a, b) => new Date(a.creadoEn) - new Date(b.creadoEn)
  );
  const posicion = ordenAscendente.findIndex((c) => c.id === id) + 1;
  return String(posicion).padStart(3, "0");
}

export default function TablaClientes({ clientesIniciales }) {
  const [clientes, setClientes] = useState(clientesIniciales);
  const [eliminandoId, setEliminandoId] = useState(null);
  const router = useRouter();

  async function handleEliminar(id, nombre) {
    const confirmado = window.confirm(
      `¿Eliminar a "${nombre}"? Esta acción no se puede deshacer.`
    );
    if (!confirmado) return;

    setEliminandoId(id);
    try {
      const res = await fetch(`/api/clientes/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("No se pudo eliminar el cliente.");
      setClientes((prev) => prev.filter((c) => c.id !== id));
      router.refresh();
    } catch (error) {
      alert(error.message);
    } finally {
      setEliminandoId(null);
    }
  }

  if (clientes.length === 0) {
    return (
      <div className="card">
        <div className="empty-state">
          <h3>Todavía no hay clientes</h3>
          <p>Crea el primero para empezar a construir tu cartera.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <table className="table">
        <thead>
          <tr>
            <th>Código</th>
            <th>Nombre</th>
            <th>Empresa</th>
            <th>Contacto</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <tr key={cliente.id}>
              <td>
                <span className="codigo">
                  {codigoDe(clientesIniciales, cliente.id)}
                </span>
              </td>
              <td className="nombre-cell">{cliente.nombre}</td>
              <td className="empresa-cell">{cliente.empresa || "—"}</td>
              <td>
                <div>{cliente.email}</div>
                <div style={{ color: "var(--muted)", fontSize: "0.8rem" }}>
                  {cliente.telefono || "—"}
                </div>
              </td>
              <td>
                <div className="row-actions">
                  <a
                    className="link-btn"
                    href={`/clientes/${cliente.id}`}
                  >
                    Editar
                  </a>
                  <button
                    className="link-btn"
                    style={{ color: "var(--danger)" }}
                    onClick={() => handleEliminar(cliente.id, cliente.nombre)}
                    disabled={eliminandoId === cliente.id}
                  >
                    {eliminandoId === cliente.id ? "Eliminando…" : "Eliminar"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
