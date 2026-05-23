const db = require('../database');
const { validationResult } = require('express-validator');

// GET /registros - Obtener todos los registros
const getAll = (req, res) => {
  try {
    const registros = db.prepare('SELECT * FROM registro').all();
    res.json(registros);
  } catch (err) {
    res.status(500).json({ error: 'Error al obtener registros' });
  }
};

// GET /registros/:id - Obtener un registro por ID
const getOne = (req, res) => {
  try {
    const registro = db
      .prepare('SELECT * FROM registro WHERE id_registro = ?')
      .get(req.params.id);

    if (!registro) return res.status(404).json({ error: 'Registro no encontrado' });
    res.json(registro);
  } catch (err) {
    res.status(500).json({ error: 'Error al buscar registro' });
  }
};

// POST /registros - Crear un registro
const create = (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { nombre, correo, estado } = req.body;

  try {
    const result = db
      .prepare('INSERT INTO registro (nombre, correo, estado) VALUES (?, ?, ?)')
      .run(nombre, correo, estado);

    res.status(201).json({
      message: 'Registro creado',
      id_registro: result.lastInsertRowid
    });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'El correo ya está registrado' });
    }
    res.status(500).json({ error: 'Error al crear registro' });
  }
};

// PUT /registros/:id - Actualizar un registro
const update = (req, res) => {
  const errores = validationResult(req);
  if (!errores.isEmpty()) {
    return res.status(400).json({ errores: errores.array() });
  }

  const { nombre, correo, estado } = req.body;

  try {
    const result = db
      .prepare(`
        UPDATE registro
        SET nombre = ?, correo = ?, estado = ?
        WHERE id_registro = ?
      `)
      .run(nombre, correo, estado, req.params.id);

    if (result.changes === 0)
      return res.status(404).json({ error: 'Registro no encontrado' });

    res.json({ message: 'Registro actualizado' });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint')) {
      return res.status(409).json({ error: 'El correo ya está en uso' });
    }
    res.status(500).json({ error: 'Error al actualizar registro' });
  }
};

// DELETE /registros/:id - Eliminar un registro
const remove = (req, res) => {
  try {
    const result = db
      .prepare('DELETE FROM registro WHERE id_registro = ?')
      .run(req.params.id);

    if (result.changes === 0)
      return res.status(404).json({ error: 'Registro no encontrado' });

    res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Error al eliminar registro' });
  }
};

module.exports = { getAll, getOne, create, update, remove };