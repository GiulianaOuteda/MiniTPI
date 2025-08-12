const express = require('express');
const cors = require('cors');
const db = require('./db'); 

const app = express();
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
    res.send('Servidor funcionando correctamente.');
});

// Obtener todos los tickets
app.get('/tickets', (req, res) => {
    db.query('SELECT * FROM tickets', (err, results) => {
        if (err) {
            console.error('Error al obtener tickets:', err);
            return res.status(500).json({ error: 'Error al obtener tickets' });
        }
        res.json(results);
    });
});

// Crear un nuevo ticket
app.post('/api/tickets', (req, res) => {
  const { nombre, apellido, telefono, fecha_ingreso, computadora, observaciones, estado } = req.body;
  
  console.log('Datos recibidos:', req.body);

  const sql = `INSERT INTO tickets (nombre, apellido, telefono, fecha_ingreso, computadora, observaciones, estado)
               VALUES (?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [nombre, apellido, telefono, fecha_ingreso, computadora, observaciones, estado], (err, result) => {
    if (err) {
      console.error('Error al insertar ticket:', err);
      return res.status(500).json({ error: 'Error al insertar ticket', details: err.message });
    }
    res.json({ message: 'Ticket creado correctamente', id: result.insertId });
  });
});

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});