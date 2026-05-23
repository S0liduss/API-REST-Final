const express = require('express');
const router  = express.Router();
const ctrl    = require('../controllers/registrosController');
const { body } = require('express-validator');

// Reglas de validación
const validarRegistro = [
  body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio'),
  body('correo')
    .notEmpty().withMessage('El correo es obligatorio')
    .isEmail().withMessage('El correo no tiene formato válido'),
  body('estado')
    .notEmpty().withMessage('El estado es obligatorio')
];

// Rutas conectadas al controlador
router.get('/',      ctrl.getAll);
router.get('/:id',   ctrl.getOne);
router.post('/',     validarRegistro, ctrl.create);
router.put('/:id',   validarRegistro, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;