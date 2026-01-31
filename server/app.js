const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const axios = require('axios');
const cheerio = require('cheerio');

const app = express();

/* =======================
   MIDDLEWARES
======================= */
app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header(
        'Access-Control-Allow-Headers',
        'Authorization, X-API-KEY, Origin, X-Requested-With, Content-Type, Accept'
    );
    res.header(
        'Access-Control-Allow-Methods',
        'GET, POST, OPTIONS, PUT, DELETE'
    );
    next();
});

// Middleware de autenticación
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) return res.sendStatus(403);
        req.user = user;
        next();
    });
};

// Middleware de rol admin
const requireAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Acceso denegado: Se requiere rol de administrador' });
    }
    next();
};

/* =======================
   BASE DE DATOS
======================= */
const conexion = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

conexion.connect(err => {
    if (err) {
        console.error('Error de conexión:', err);
        return;
    }
    console.log('✅ Conexión exitosa a la base de datos');
});

/* =======================
   RUTAS
======================= */
app.get('/', (req, res) => {
    res.send('Ruta INICIO');
});

/* ---- Wikipedia ---- */
app.get('/api/descripcion/:producto', async (req, res) => {
    const { producto } = req.params;
    const url = `https://es.wikipedia.org/wiki/${encodeURIComponent(producto)}`;
        try {
            const { data } = await axios.get(url, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                }
            });
            const $ = cheerio.load(data);
            const desc = $('#mw-content-text .mw-parser-output > p').first().text().trim();
            res.json({ descripcion: desc || 'No se encontró descripción.' });
        } catch (e) {
            console.error('Error scraping Wikipedia:', e);
            res.status(500).json({ descripcion: 'No se pudo obtener información.' });
            descripcion: 'No se pudo obtener información.'
        };
    });

/* ---- ARTÍCULOS ---- */

// Obtener todos
app.get('/api/articulos', (req, res) => {
    conexion.query('SELECT * FROM articulos', (err, filas) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(filas);
    });
});

// Obtener por ID
app.get('/api/articulos/:id', (req, res) => {
    const { id } = req.params;

    conexion.query(
        'SELECT * FROM articulos WHERE id = ?',
        [id],
        (err, filas) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json(filas[0] || {});
        }
    );
});

// Crear
app.post('/api/articulos', authenticateToken, requireAdmin, (req, res) => {
    const { producto, categoria, stock, precio, img } = req.body;

    const sql = `
        INSERT INTO articulos (producto, categoria, stock, precio, img)
        VALUES (?, ?, ?, ?, ?)
    `;

    conexion.query(
        sql,
        [producto, categoria, stock, precio, img],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.status(201).json(result);
        }
    );
});

// Actualizar
app.put('/api/articulos/:id', authenticateToken, requireAdmin, (req, res) => {
    const { id } = req.params;
    const { producto, categoria, stock, precio, img } = req.body;

    const sql = `
        UPDATE articulos
        SET producto = ?, categoria = ?, stock = ?, precio = ?, img = ?
        WHERE id = ?
    `;

    conexion.query(
        sql,
        [producto, categoria, stock, precio, img, id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json(result);
        }
    );
});

// Eliminar
app.delete('/api/articulos/:id', authenticateToken, requireAdmin, (req, res) => {
    const { id } = req.params;

    conexion.query(
        'DELETE FROM articulos WHERE id = ?',
        [id],
        (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            res.json(result);
        }
    );
});

// Registro de usuario
app.post('/api/register', async (req, res) => {
    const { username, email, password, adminSecret } = req.body;
    if (!username || !email || !password) {
        return res.status(400).json({ message: 'Faltan campos requeridos' });
    }
    // Determinar rol: Si el código secreto coincide, es admin. Si no, es cliente.
    // Usamos trim() para evitar errores por espacios y aseguramos que exista el secreto
    const envSecret = process.env.ADMIN_SECRET ? process.env.ADMIN_SECRET.trim() : '';
    const role = (envSecret && adminSecret && adminSecret.trim() === envSecret) ? 'admin' : 'client';
    const hashedPassword = await bcrypt.hash(password, 10);
    conexion.query('INSERT INTO usuarios (username, email, password, role) VALUES (?, ?, ?, ?)', [username, email, hashedPassword, role], (error, results) => {
        if (error) {
            if (error.code === 'ER_DUP_ENTRY') {
                return res.status(409).json({ message: 'Usuario o email ya existe' });
            }
            return res.status(500).json({ message: 'Error en el registro' });
        }
        res.json({ message: 'Usuario registrado correctamente' });
    });
});

// Obtener datos del usuario
app.get('/api/usuarios/:id', authenticateToken, (req, res) => {
    const { id } = req.params;
    conexion.query('SELECT id, username, email, role FROM usuarios WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ message: 'Error al obtener usuario' });
        if (results.length === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json(results[0]);
    });
});

// Actualizar usuario (Perfil)
app.put('/api/usuarios/:id', authenticateToken, async (req, res) => {
    const { id } = req.params;
    const { username, email, password } = req.body;
    
    try {
        let sql, params;
        if (password && password.trim() !== '') {
            const hashedPassword = await bcrypt.hash(password, 10);
            sql = 'UPDATE usuarios SET username = ?, email = ?, password = ? WHERE id = ?';
            params = [username, email, hashedPassword, id];
        } else {
            sql = 'UPDATE usuarios SET username = ?, email = ? WHERE id = ?';
            params = [username, email, id];
        }

        conexion.query(sql, params, (err, result) => {
            if (err) return res.status(500).json({ message: 'Error al actualizar usuario', error: err });
            res.json({ message: 'Usuario actualizado correctamente' });
        });
    } catch (error) {
        res.status(500).json({ message: 'Error en el servidor', error });
    }
});

// Login de usuario
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: 'Faltan campos requeridos' });
    }
    conexion.query('SELECT * FROM usuarios WHERE email = ?', [email], async (error, results) => {
        if (error) return res.status(500).json({ message: 'Error en la consulta' });
        if (results.length === 0) return res.status(401).json({ message: 'Usuario no encontrado' });
        const user = results[0];
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(401).json({ message: 'Contraseña incorrecta' });
        const token = jwt.sign({ id: user.id, username: user.username, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: '2h' });
        res.json({ message: 'Login exitoso', token, user: { id: user.id, username: user.username, email: user.email, role: user.role } });
    });
});

/* =======================
   SERVIDOR
======================= */
const puerto = process.env.PUERTO || 3001;

app.listen(puerto, () => {
    console.log(`🚀 Servidor corriendo en puerto ${puerto}`);
});
