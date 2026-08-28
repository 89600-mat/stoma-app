const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../db');
require('dotenv').config();

const router = express.Router();

// POST /auth/login
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Zadejte uživatelské jméno a heslo' });
  }
  try {
    const { rows } = await db.query('select id, username, password_hash, role from users where username = $1', [username]);
    const user = rows[0];
    if (!user) return res.status(401).json({ error: 'Špatné přihlašovací údaje' });

    const ok = await bcrypt.compare(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: 'Špatné přihlašovací údaje' });

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      message: 'Přihlášení úspěšné',
      token,
      user: { id: user.id, username: user.username, role: user.role }
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Chyba serveru při přihlášení' });
  }
});

module.exports = router;
