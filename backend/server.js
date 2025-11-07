import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { pool } from './db.js';

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ ok: true, msg: 'API OK' });
});

// Ruta de login
app.post('/api/login', async (req, res) => {
  try {
    console.log('BODY RECIBIDO:', req.body); // 🔍 para verificar el contenido recibido

    const correo = req.body.correo;
    const contrasena = req.body.contrasena;

    if (!correo || !contrasena) {
      return res.status(400).json({ ok: false, msg: 'Faltan campos' });
    }

    const query = `
      SELECT id, nombre, correo
      FROM usuarios
      WHERE LOWER(correo) = LOWER($1)
      AND contrasena = $2
      LIMIT 1
    `;

    const { rows } = await pool.query(query, [correo, contrasena]);

    if (rows.length === 0) {
      return res.status(401).json({ ok: false, msg: 'Correo o contrasena incorrectos' });
    }

    // Si todo bien, devolvemos el usuario
    return res.json({ ok: true, user: rows[0] });

  } catch (err) {
    console.error('LOGIN ERROR:', err);
    return res.status(500).json({ ok: false, msg: 'Error del servidor' });
  }
});

// Puerto del servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`✅ API escuchando en http://localhost:${PORT}`));

