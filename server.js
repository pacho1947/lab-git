
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
// Conexion con la base de datos SQLite.
// Permite almacenar los personajes de forma persistente.
// Conectar con SQLite
const db = new sqlite3.Database(
    path.join(__dirname, 'database.db')
);

// Permitir acceso
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/:archivo', (req, res, next) => {
   const permitidos = [
    'index.html',
    'personajes.html',
    'crud.html',
    'crud.js',
    'style.css',
    'mapa.html'
];

    if (!permitidos.includes(req.params.archivo)) {
        return next();
    }

    res.sendFile(path.join(__dirname, req.params.archivo));
});

app.use('/img', express.static(path.join(__dirname, 'img')));
// Creacion automatica de la tabla personajes.
// Cada personaje tiene un identificador unico.
// Crear tabla de personajes
db.run(`
    CREATE TABLE IF NOT EXISTS personajes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nombre TEXT NOT NULL,
        rol TEXT NOT NULL,
        descripcion TEXT NOT NULL
    )
`, (err) => {
    if (err) {
        console.error(err.message);
        return;
    }

    app.listen(PORT, () => {
        console.log('Conectado a SQLite');
        console.log('Servidor en http://localhost:3000');
    });
});
// READ: consultar los personajes almacenados en SQLite.
app.get('/api/personajes', (req, res) => {
    db.all('SELECT * FROM personajes ORDER BY id', [], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// CREATE: registrar un nuevo personaje en la base de datos.
app.post('/api/personajes', (req, res) => {
    const { nombre, rol, descripcion } = req.body;

    if (![nombre, rol, descripcion].every(
        v => typeof v === 'string' && v.trim()
    )) {
        return res.status(400).json({
            error: 'Completa todos los campos'
        });
    }

    db.run(
        'INSERT INTO personajes (nombre, rol, descripcion) VALUES (?, ?, ?)',
        [nombre, rol, descripcion],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            res.status(201).json({
                id: this.lastID,
                mensaje: 'Personaje agregado'
            });
        }
    );
});

// UPDATE: modificar un personaje existente mediante su ID.
app.put('/api/personajes/:id', (req, res) => {
    const { nombre, rol, descripcion } = req.body;
    const id = req.params.id;

    if (![nombre, rol, descripcion].every(
        v => typeof v === 'string' && v.trim()
    )) {
        return res.status(400).json({
            error: 'Completa todos los campos'
        });
    }

    db.run(
        'UPDATE personajes SET nombre = ?, rol = ?, descripcion = ? WHERE id = ?',
        [nombre, rol, descripcion, id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (!this.changes) {
                return res.status(404).json({ error: 'Personaje no encontrado' });
            }
            res.json({ mensaje: 'Personaje actualizado' });
        }
    );
});

// DELETE: eliminar un personaje de la base de datos mediante su ID.
app.delete('/api/personajes/:id', (req, res) => {
    const id = req.params.id;

    db.run(
        'DELETE FROM personajes WHERE id = ?',
        [id],
        function (err) {
            if (err) {
                return res.status(500).json({ error: err.message });
            }
            if (!this.changes) {
                return res.status(404).json({ error: 'Personaje no encontrado' });
            }
            res.json({ mensaje: 'Personaje eliminado' });
        }
    );
});
