/**
 * ALLURI WONDERS - Database Connection & Pool
 * Integrates pg with resilient fallback for local development
 */

const { Pool } = require('pg');
require('dotenv').config();

let pool = null;
let isConnected = false;

try {
  pool = new Pool({
    connectionString: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/alluri_wonders',
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    connectionTimeoutMillis: 3000
  });

  pool.on('error', (err) => {
    console.warn('⚠️ PostgreSQL pool idle error (resilient fallback active):', err.message);
  });
} catch (e) {
  console.warn('⚠️ PostgreSQL client initialization error:', e.message);
}

module.exports = {
  query: async (text, params) => {
    if (pool) {
      try {
        return await pool.query(text, params);
      } catch (err) {
        console.warn(`[DB QUERY FALLBACK] ${err.message}`);
        throw err;
      }
    }
    throw new Error('Database pool not initialized');
  },
  pool
};
