# 📚 API Biblioteca IU Digital de Antioquia

API REST construida con **Node.js + Express + MySQL + JWT**.

---

## Requisitos

- Node.js 18+
- MySQL 8+

---

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Edita .env con tu usuario y contraseña de MySQL

# 3. Crear la base de datos (en MySQL Workbench o terminal)
mysql -u root -p < database.sql

# 4. Iniciar el servidor
npm run dev
```

El servidor queda disponible en `http://localhost:3000`

---

## Estructura del proyecto

```
biblioteca-api/
├── src/
│   ├── config/
│   │   └── db.js                  # Conexión a MySQL
│   ├── controllers/
│   │   ├── authController.js      # Login
│   │   ├── usuariosController.js  # CRUD usuarios
│   │   ├── inventariosController.js
│   │   └── catalogoController.js  # Marcas, tipos, estados
│   ├── middlewares/
│   │   └── auth.js                # Verificación JWT y roles
│   ├── routes/
│   │   ├── auth.js
│   │   ├── usuarios.js
│   │   ├── inventarios.js
│   │   └── catalogo.js
│   └── index.js                   # Punto de entrada
├── database.sql                   # Script SQL
├── .env                           # Variables de entorno (NO subir a Git)
├── .env.example
└── package.json
```

---

## Endpoints

### 🔐 Autenticación

| Método | Ruta | Descripción | Token |
|--------|------|-------------|-------|
| POST | `/api/auth/login` | Iniciar sesión | No |

**Body login:**
```json
{
  "email": "admin@iudigital.edu.co",
  "password": "Admin123"
}
```

**Respuesta:**
```json
{
  "token": "eyJhbGci...",
  "usuario": { "id": 1, "nombre": "Administrador", "rol": "administrador" }
}
```

---

### 👥 Usuarios (solo administrador)

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/api/usuarios` | Listar usuarios |
| GET | `/api/usuarios/:id` | Ver usuario |
| POST | `/api/usuarios` | Crear usuario |
| PUT | `/api/usuarios/:id` | Actualizar usuario |
| DELETE | `/api/usuarios/:id` | Eliminar usuario |

**Body crear usuario:**
```json
{
  "nombre": "Ana Torres",
  "email": "ana@iudigital.edu.co",
  "password": "MiPassword123",
  "rol": "docente"
}
```

---

### 📦 Inventarios

| Método | Ruta | Roles | Descripción |
|--------|------|-------|-------------|
| GET | `/api/inventarios` | admin, docente | Listar |
| GET | `/api/inventarios/:id` | admin, docente | Ver uno |
| POST | `/api/inventarios` | admin | Crear |
| PUT | `/api/inventarios/:id` | admin | Actualizar |
| DELETE | `/api/inventarios/:id` | admin | Eliminar |

---

### 🏷️ Marcas, Tipos de Equipos, Estados de Equipos

Los tres recursos siguen la misma estructura:

| Ruta base | Recurso |
|-----------|---------|
| `/api/marcas` | Marcas |
| `/api/tipos-equipos` | Tipos de equipos |
| `/api/estados-equipos` | Estados de equipos |

| Método | Roles |
|--------|-------|
| GET | admin, docente |
| POST / PUT / DELETE | solo admin |

---

## Cómo usar el token

En cada petición protegida agrega el header:

```
Authorization: Bearer <token_obtenido_en_login>
```

---

## Usuarios de prueba

| Email | Password | Rol |
|-------|----------|-----|
| admin@iudigital.edu.co | Admin123 | administrador |
| docente@iudigital.edu.co | Docente123 | docente |
