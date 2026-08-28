const express = require('express');
const db = require('../db');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /patients - seznam pacientů (chráněné)
router.get('/', auth(), async (req, res) => {
  try {
    const { rows } = await db.query('select * from patients order by last_name, first_name limit 100');
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Chyba při načítání pacientů' });
  }
});

// POST /patients - vytvořit pacienta (sestra i lékař)
router.post('/', auth(), async (req, res) => {
  const { first_name, last_name, birthdate, phone, email, address, allergies, medications, notes } = req.body;
  try {
    const { rows } = await db.query(
      `insert into patients (first_name, last_name, birthdate, phone, email, address, allergies, medications, notes)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9) returning *`,
      [first_name, last_name, birthdate, phone, email, address, allergies, medications, notes]
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Chyba při vytváření pacienta' });
  }
});

// GET /patients/:id - detail pacienta
router.get('/:id', auth(), async (req, res) => {
  try {
    const { rows } = await db.query('select * from patients where id = $1', [req.params.id]);
    if (!rows[0]) return res.status(404).json({ error: 'Pacient nenalezen' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Chyba při načítání pacienta' });
  }
});

module.exports = router;
