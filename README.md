API REST desarrollada con Node.js, Express y SQLite para gestionar
registros, aplicando operaciones CRUD y buenas prácticas de
desarrollo backend.

Tecnologías utilizadas

- Node.js
- Express
- better-sqlite3 (SQLite)
- dotenv (variables de entorno)
- express-validator (validación de datos)

Requisitos previos

- Tener instalado Node.js

Instalación

1. Clonar el repositorio

2. Entra a la carpeta del proyecto

3. Instala las dependencias con el comando "npm install"

4. Crear el archivo .env en la raíz del proyecto con las siguientes líneas:

PORT=3000
DB_PATH=./registros.db

5. Iniciar el servidor

El servidor quedará corriendo en `http://localhost:3000`

Endpoints disponibles

- GET | /registros | Obtener todos los registros 
- GET | /registros/:id | Obtener un registro por ID 
- POST | /registros | Crear un nuevo registro 
- PUT | /registros/:id | Actualizar un registro 
- DELETE | /registros/:id | Eliminar un registro 

Ejemplo de body para POST y PUT

{
  "nombre": "Juan Pérez",
  "correo": "juan@test.com",
  "estado": "activo"
}

Validaciones aplicadas

- nombre: obligatorio
- correo: obligatorio y formato válido
- estado: obligatorio

Códigos de respuesta

- 200 | OK 
- 201 | Registro creado exitosamente 
- 204 | Eliminación exitosa 
- 400 | Datos inválidos o campos faltantes 
- 404 | Registro no encontrado 
- 409 | El correo ya está registrado 
- 500 | Error interno del servidor 