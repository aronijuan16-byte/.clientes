# Clientes CRUD

CRUD de clientes hecho con **Next.js 14 (App Router)** y **React 18**, pensado para ser
liviano: sin base de datos externa, sin librerías de UI pesadas y con muy pocas
dependencias (`next`, `react`, `react-dom`). El repositorio pesa unos pocos KB —
lo único "pesado" es `node_modules`, que **no se sube a GitHub** (está en `.gitignore`).

## Funcionalidad

- **Crear** clientes (`/clientes/nuevo`)
- **Leer** listado de clientes (`/clientes`)
- **Actualizar** un cliente (`/clientes/[id]`)
- **Eliminar** un cliente (con confirmación)

Los datos se guardan en `data/clientes.json` a través de rutas API de Next.js
(`app/api/clientes`). No requiere instalar ni configurar ninguna base de datos.

> ⚠️ Nota: como los datos se guardan en un archivo del sistema de ficheros,
> esta solución funciona muy bien en local o en un servidor propio (VPS, Docker),
> pero **no en plataformas serverless de solo lectura** (como Vercel en producción).
> Para producción real, reemplaza `lib/db.js` por una base de datos (SQLite, Postgres, etc.).

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y uso

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) — redirige automáticamente a `/clientes`.

Para producción:

```bash
npm run build
npm run start
```

## Estructura del proyecto

```
app/
  api/clientes/          # Rutas API: GET, POST, PUT, DELETE
  clientes/               # Páginas: listado, nuevo, editar
  layout.js, globals.css # Layout y estilos globales
components/
  TablaClientes.js        # Tabla con eliminar
  FormularioCliente.js    # Formulario reutilizable (crear/editar)
lib/db.js                 # Acceso a datos (lee/escribe JSON)
data/clientes.json         # "Base de datos" en archivo plano
```

## Flujo de trabajo con Git Flow

Este repo está preparado para trabajar con [git flow](https://github.com/nvie/gitflow):

```bash
# instalar la extensión (Debian/Ubuntu)
sudo apt-get install git-flow

# inicializar en el repo (ramas main/develop, prefijos por defecto)
git flow init -d
```

Ramas principales:

- `main` → versiones estables/publicadas
- `develop` → integración de features

Trabajo del día a día:

```bash
# nueva funcionalidad
git flow feature start nombre-de-la-feature
# ...commits...
git flow feature finish nombre-de-la-feature

# preparar una version
git flow release start 1.0.0
git flow release finish 1.0.0

# arreglo urgente sobre produccion
git flow hotfix start 1.0.1
git flow hotfix finish 1.0.1
```

Al finalizar un `release` o `hotfix`, git flow hace merge a `main` y a `develop`
y crea el tag correspondiente automáticamente.

## Subir a GitHub

```bash
git remote add origin https://github.com/tu-usuario/clientes-crud.git
git push -u origin develop
git push -u origin main
git push origin --tags
```

## Licencia

Uso libre para fines de aprendizaje y como base de proyectos propios.
