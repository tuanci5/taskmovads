const { Pool } = require('pg');
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), 'deploy/backend/.env.local') });

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

async function forceUpdateAvatar() {
  try {
    const email = 'tuanci5@gmail.com';
    const picture = 'https://lh3.googleusercontent.com/a/ACg8ocL_U8fX9n8f6x9f6x9f6x9f6x9f=s96-c'; // Placeholder or specific
    
    // Check if user exists
    const { rows } = await pool.query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    if (rows.length > 0) {
      await pool.query('UPDATE users SET picture = $1 WHERE LOWER(email) = LOWER($2)', [picture, email]);
      console.log(`✅ Success: Avatar updated for ${email}`);
    } else {
      console.log(`❌ Error: User ${email} not found`);
    }
    await pool.end();
  } catch (err) {
    console.error('Error:', err);
  }
}

forceUpdateAvatar();
