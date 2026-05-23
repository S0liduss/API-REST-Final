require('dotenv').config();
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.use(express.json());

// Router
const registrosRouter = require('./routes/registros');
app.use('/registros', registrosRouter);

// Ruta raíz de verificación
app.get('/', (req, res) => {
  res.json({ message: 'API Registros funcionando ✅' });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});