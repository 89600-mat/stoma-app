// připojení k Postgres (Supabase)
// pokud není DATABASE_URL nastavené, pool se nevytvoří (umožní lokální test bez DB)
const { Pool } = require('pg');
require('dotenv').config();

let pool = null;
if (process.env.DATABASE_URL) {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: {
      rejectUnauthorized: false
    }
  });
}

module.exports = {
  query: async (text, params) => {
    if (!pool) throw new Error('DATABASE_URL není nastaveno. Připojte databázi v .env.');
    return pool.query(text, params);
  },
  pool
};
