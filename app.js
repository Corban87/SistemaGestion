const express = require('express');
const path = require('path');
const db = require('./database/database.js');
const app = express();

app.use(express.static(path.join(__dirname, 'public'))); // Para servir los archivos estáticos (HTML, CSS, JS)
app.use(express.json()); // Para manejar peticiones con cuerpo JSON

// Ruta para ver los productos
app.get('/api/productos', (req, res) => {
    db.all("SELECT * FROM productos", (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json({ productos: rows });
    });
});

// Ruta para agregar un nuevo producto
app.post('/api/productos', (req, res) => {
    const { nombre, cantidad, precio } = req.body;
    const stmt = db.prepare("INSERT INTO productos (nombre, cantidad, precio) VALUES (?, ?, ?)");
    stmt.run(nombre, cantidad, precio, function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.status(201).json({ id: this.lastID });
    });
    stmt.finalize();
});

// Configurar el puerto del servidor
const port = 3000;
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});
