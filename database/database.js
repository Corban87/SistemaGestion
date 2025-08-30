const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database/inventario.db');

db.serialize(() => {
    // Crear tabla de productos si no existe
    db.run("CREATE TABLE IF NOT EXISTS productos (id INTEGER PRIMARY KEY, nombre TEXT, cantidad INTEGER, precio REAL)");
});

module.exports = db;
