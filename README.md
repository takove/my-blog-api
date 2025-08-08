# My Blog API (NestJS)

API en NestJS creada en vivo durante una semana de streams (curso de Platzi) con audiencia en español. Proyecto en progreso (WIP).

## Stack
- NestJS 11 + TypeScript
- Validación con class-validator y ValidationPipe global
- Configuración por variables de entorno (PORT)
- Almacenamiento en memoria (sin base de datos, por ahora)

## Estructura
- Módulo de usuarios:
  - Controlador: [src/users/users.controller.ts](src/users/users.controller.ts)
  - Servicio: [src/users/users.service.ts](src/users/users.service.ts)
  - DTOs: [src/users/user.dto.ts](src/users/user.dto.ts)
  - Modelo: [src/users/user.model.ts](src/users/user.model.ts)
- Bootstrap y configuración:
  - AppModule: [src/app.module.ts](src/app.module.ts)
  - Main (ValidationPipe): [src/main.ts](src/main.ts)

Servicios y símbolos relevantes:
- [`UsersService.findAll`](src/users/users.service.ts)
- [`UsersService.getUserById`](src/users/users.service.ts)
- [`UsersService.create`](src/users/users.service.ts)
- [`UsersService.update`](src/users/users.service.ts)
- [`UsersService.delete`](src/users/users.service.ts)

## Requisitos
- Node.js 18+
- npm

## Variables de entorno
- Ver [.env.example](.env.example)
- PORT (opcional, por defecto 3000)

Ejemplo .env:
```
PORT=3000
```

## Instalación
```bash
npm install
```

## Correr el proyecto
- Desarrollo (watch):
```bash
npm run start:dev
```

- Producción (compilado):
```bash
npm run build
npm run start:prod
```

El servidor escucha en http://localhost:3000 (o el PORT configurado).

## Endpoints (Usuarios)

Base: /users

- GET /users
  Lista todos los usuarios (memoria).

- GET /users/:id
  Obtiene un usuario por id.

- POST /users
  Crea un usuario.
  Body (JSON):
  ```json
  { "name": "Juan", "email": "juan@example.com" }
  ```

- PUT /users/:id
  Actualiza un usuario (parcial o total).
  Body (JSON):
  ```json
  { "name": "Nuevo Nombre", "email": "nuevo@example.com" }
  ```

- DELETE /users/:id
  Elimina un usuario.

Ejemplos con curl:
```bash
# Listar
curl http://localhost:3000/users

# Crear
curl -X POST http://localhost:3000/users ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Juan\", \"email\": \"juan@example.com\" }"

# Actualizar
curl -X PUT http://localhost:3000/users/1 ^
  -H "Content-Type: application/json" ^
  -d "{ \"name\": \"Juan Mod\" }"
```

Validación:
- Se usa ValidationPipe global con whitelist y forbidNonWhitelisted en [src/main.ts](src/main.ts).
- Reglas en DTOs: [src/users/user.dto.ts](src/users/user.dto.ts).

## Scripts útiles
- Lint: `npm run lint`
- Test unitarios: `npm test`
- Test e2e: `npm run test:e2e`

Config de Jest: [package.json](package.json), e2e: [test/jest-e2e.json](test/jest-e2e.json)

## Estado del proyecto
- WIP: almacenamiento en memoria, sin persistencia.
- Próximos pasos:
  - Persistencia (DB y repositorios)
  - Documentación OpenAPI/Swagger
  - Autenticación/autorización
  - Mejorar pruebas e2e y CI

## Licencia
UNLICENSED (uso educativo y de aprendizaje en stream).
