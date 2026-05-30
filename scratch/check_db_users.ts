import pg from 'pg';
const { Pool } = pg;
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), 'deploy/backend/.env.local') });

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function checkUsers() {
  try {
    const { rows } = await pool.query('SELECT email, name, picture FROM users');
    console.log('--- USERS IN DATABASE ---');
    console.table(rows);
    await pool.end();
  } catch (err) {
    console.error('Error:', err);
  }
}

checkUsers();
