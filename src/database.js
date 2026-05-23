// Variables de entorno
require('dotenv').config();
const Database = require('better-sqlite3');
const path = require('path');

// Base de datos desde la variable de entorno
const db = new Database(path.resolve(process.env.DB_PATH));

// Tabla registro 
db.exec(`
  CREATE TABLE IF NOT EXISTS registro (
    id_registro    INTEGER PRIMARY KEY AUTOINCREMENT, -- ID único autoincrementable
    nombre         TEXT    NOT NULL,                  -- Nombre obligatorio
    correo         TEXT    NOT NULL UNIQUE,           -- Correo único, evita duplicados
    fecha_registro DATETIME DEFAULT (datetime('now')),-- Fecha automática
    estado         TEXT    NOT NULL                   -- Estado obligatorio
  )
`);

module.exports = db;