import "./globals.css";

export const metadata = {
  title: "Clientes · Panel",
  description: "CRUD liviano de clientes con Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <div className="app-shell">
          <header className="topbar">
            <a href="/clientes" className="brand">
              <span className="brand-mark">C·</span>
              Clientes
            </a>
            <span className="topbar-hint">Panel de gestión</span>
          </header>
          <main className="app-main">{children}</main>
        </div>
      </body>
    </html>
  );
}
