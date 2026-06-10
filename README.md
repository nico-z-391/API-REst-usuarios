# API REST de Usuarios

API REST de usuarios con autenticación JWT, construida con Node.js, Express, TypeScript y PostgreSQL mediante Prisma ORM.

## Tecnologías

- **Node.js** + **TypeScript**
- **Express 5**
- **Prisma 7** con adapter para PostgreSQL (`pg`)
- **JWT** para autenticación
- **bcrypt** para hash de contraseñas
- **dotenv** para variables de entorno

## Estructura del proyecto

```
src/
├── controllers/
├── models/
├── routes/
├── services/
├── app.ts
└── server.ts
prisma/
└── schema.prisma
```

## Endpoints

### Autenticación

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/auth/register` | Registrar nuevo usuario |
| POST | `/auth/login` | Iniciar sesión, devuelve JWT |

### Usuarios (requieren JWT)

| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | `/users/` | Crear usuario |
| GET | `/users/` | Obtener todos los usuarios |
| GET | `/users/:id` | Obtener usuario por ID |
| PUT | `/users/:id` | Actualizar usuario |
| DELETE | `/users/:id` | Eliminar usuario |

## Instalación y uso

### 1. Clonar el repositorio

```bash
git clone https://github.com/nico-z-391/API-REst-usuarios
cd API-REst-usuarios
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz:

```env
DATABASE_URL="postgresql://usuario:contraseña@localhost:5432/nombre_db"
JWT_SECRET="tu_secreto"
PORT=3000
```

### 4. Generar cliente Prisma y migrar la base de datos

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Iniciar el servidor

```bash
npm run dev
```

## Autor

**Nicolas Zuñiga** — [GitHub](https://github.com/nico-z-391)
