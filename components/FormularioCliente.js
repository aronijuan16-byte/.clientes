"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function FormularioCliente({ clienteInicial = null }) {
  const esEdicion = Boolean(clienteInicial);
  const router = useRouter();

  const [valores, setValores] = useState({
    nombre: clienteInicial?.nombre || "",
    email: clienteInicial?.email || "",
    telefono: clienteInicial?.telefono || "",
    empresa: clienteInicial?.empresa || "",
  });
  const [error, setError] = useState("");
  const [guardando, setGuardando] = useState(false);

  function handleChange(campo) {
    return (evento) => {
      setValores((prev) => ({ ...prev, [campo]: evento.target.value }));
    };
  }

  async function handleSubmit(evento) {
    evento.preventDefault();
    setError("");

    if (!valores.nombre.trim() || !valores.email.trim()) {
      setError("Nombre y email son obligatorios.");
      return;
    }

    setGuardando(true);
    try {
      const url = esEdicion
        ? `/api/clientes/${clienteInicial.id}`
        : "/api/clientes";
      const metodo = esEdicion ? "PUT" : "POST";

      const res = await fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(valores),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Ocurrió un error al guardar.");
      }

      router.push("/clientes");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setGuardando(false);
    }
  }

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {error && <div className="error-banner">{error}</div>}

      <div className="field">
        <label htmlFor="nombre">Nombre completo</label>
        <input
          id="nombre"
          value={valores.nombre}
          onChange={handleChange("nombre")}
          placeholder="Ej. Ana Torres"
          autoFocus
        />
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={valores.email}
          onChange={handleChange("email")}
          placeholder="ana.torres@example.com"
        />
      </div>

      <div className="field">
        <label htmlFor="telefono">Teléfono</label>
        <input
          id="telefono"
          value={valores.telefono}
          onChange={handleChange("telefono")}
          placeholder="+51 999 999 999"
        />
      </div>

      <div className="field">
        <label htmlFor="empresa">Empresa</label>
        <input
          id="empresa"
          value={valores.empresa}
          onChange={handleChange("empresa")}
          placeholder="Opcional"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={guardando}>
          {guardando
            ? "Guardando…"
            : esEdicion
            ? "Guardar cambios"
            : "Crear cliente"}
        </button>
        <a href="/clientes" className="btn btn-secondary">
          Cancelar
        </a>
      </div>
    </form>
  );
}
