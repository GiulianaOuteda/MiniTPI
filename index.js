const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Conectar con la base de datos 
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'base_de_datos' 
});

db.connect(err => {
  if (err) {
    console.error(' Error de conexión a MySQL:', err);
  } else {
    console.log(' Conectado a MySQL');
  }
});

// Ruta para insertar datos
app.post('/api/tickets', (req, res) => {
  const { nombre, apellido, telefono, fecha_ingreso, computadora, observaciones, estado } = req.body;

  const sql = `
    INSERT INTO tickets (nombre, apellido, telefono, fecha_ingreso, computadora, observaciones, estado)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [nombre, apellido, telefono, fecha_ingreso, computadora, observaciones, estado], (err, result) => {
    if (err) {
      console.error('Error al insertar:', err);
      res.status(500).json({ error: 'Error al guardar el ticket' });
    } else {
      res.status(200).json({ message: 'Ticket registrado correctamente' });
    }
  });
});

// Iniciar servidor
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
});