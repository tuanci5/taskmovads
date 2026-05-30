import pg from 'pg';
const { Pool } = pg;
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
if (!process.env.VERCEL) {
  // Load standard .env first
  dotenv.config();
  // Then load .env.local (overriding standard .env if present)
  dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });
  
  console.log('📝 Loaded environment variables from .env or .env.local');
}

export const pool = new Pool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '5432'),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // Tắt SSL vì server của bạn không hỗ trợ
  ssl: false, 
});



export async function initDBUtils() {
  let client;
  try {
    const dbConfig = {
      host: process.env.DB_HOST || '127.0.0.1',
      port: process.env.DB_PORT || '5432',
      user: process.env.DB_USER,
      database: process.env.DB_NAME,
    };
    
    console.log('📡 Attempting to connect to PostgreSQL with config:', {
      ...dbConfig,
      password: process.env.DB_PASSWORD ? '****' : 'MISSING'
    });
    
    client = await pool.connect();
    
    // Ensure candidates table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS candidates (
        id VARCHAR(50) PRIMARY KEY,
        name VARCHAR(255),
        position VARCHAR(255),
        interview_date VARCHAR(50),
        interview_time VARCHAR(50),
        interviewer VARCHAR(255),
        status VARCHAR(255),
        cv_link TEXT,
        phone VARCHAR(50),
        source VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure evaluations table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS evaluations (
        candidate_id VARCHAR(50) PRIMARY KEY REFERENCES candidates(id) ON DELETE CASCADE,
        scores JSONB,
        notes JSONB,
        total_score INT,
        strengths TEXT,
        weaknesses TEXT,
        decision VARCHAR(50),
        salary_note TEXT,
        submitted_at VARCHAR(100)
      )
    `);

    // Ensure cv_data table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS cv_data (
        candidate_id VARCHAR(50) PRIMARY KEY REFERENCES candidates(id) ON DELETE CASCADE,
        full_name VARCHAR(255),
        email VARCHAR(255),
        phone VARCHAR(50),
        date_of_birth VARCHAR(50),
        address TEXT,
        education TEXT,
        experience TEXT,
        skills TEXT,
        certifications TEXT,
        languages TEXT,
        cv_link TEXT,
        notes TEXT,
        interview_date VARCHAR(50),
        interview_time VARCHAR(50),
        interviewer VARCHAR(255),
        position VARCHAR(255),
        status VARCHAR(255),
        hr_notes JSONB,
        submitted_at VARCHAR(100)
      )
    `);

    // Ensure users table exists for authentication
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        email VARCHAR(255) PRIMARY KEY,
        manager_email VARCHAR(255),
        name VARCHAR(255),
        role VARCHAR(100),
        permissions JSONB,
        picture TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure role_permissions table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS role_permissions (
        role VARCHAR(100) PRIMARY KEY,
        allowed_tabs JSONB,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure recruitment_plans table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS recruitment_plans (
        id SERIAL PRIMARY KEY,
        position VARCHAR(255),
        target_quantity INT,
        start_date VARCHAR(50),
        end_date VARCHAR(50),
        note TEXT,
        status VARCHAR(50) DEFAULT 'Active',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure tasks table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title VARCHAR(255) NOT NULL,
        task_group VARCHAR(255),
        description TEXT,
        assigner_email VARCHAR(255) NOT NULL REFERENCES users(email) ON DELETE CASCADE,
        assignee_email VARCHAR(255) REFERENCES users(email) ON DELETE CASCADE,
        status VARCHAR(50) DEFAULT 'Cần làm',
        due_date VARCHAR(50),
        result_handover TEXT,
        report_url VARCHAR(255),
        progress INT DEFAULT 0,
        parent_task_id INT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure task_comments table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS task_comments (
        id SERIAL PRIMARY KEY,
        task_id INT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
        user_email VARCHAR(255) NOT NULL REFERENCES users(email) ON DELETE CASCADE,
        content TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure task_assignees table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS task_assignees (
        task_id INT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
        user_email VARCHAR(255) NOT NULL REFERENCES users(email) ON DELETE CASCADE,
        PRIMARY KEY (task_id, user_email)
      )
    `);

    // Ensure task_subtasks table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS task_subtasks (
        id SERIAL PRIMARY KEY,
        task_id INT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
        title VARCHAR(500) NOT NULL,
        is_completed BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure teams table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS teams (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        owner_email VARCHAR(255) NOT NULL REFERENCES users(email) ON DELETE CASCADE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Ensure team_members table exists
    await client.query(`
      CREATE TABLE IF NOT EXISTS team_members (
        team_id INT NOT NULL REFERENCES teams(id) ON DELETE CASCADE,
        user_email VARCHAR(255) NOT NULL REFERENCES users(email) ON DELETE CASCADE,
        PRIMARY KEY (team_id, user_email)
      )
    `);

    // Ensure accounts table exists for credential management
    await client.query(`
      CREATE TABLE IF NOT EXISTS accounts (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) DEFAULT '',
        account_type VARCHAR(100),
        login_url TEXT,
        username VARCHAR(255) DEFAULT '',
        password TEXT DEFAULT '',
        twofa_secret TEXT,
        recovery_email VARCHAR(255),
        recovery_phone VARCHAR(100),
        backup_codes JSONB DEFAULT '[]',
        api_key TEXT,
        api_secret TEXT,
        api_credentials JSONB DEFAULT '[]',
        notes TEXT,
        category VARCHAR(50) DEFAULT 'other',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await client.query(`ALTER TABLE accounts ALTER COLUMN password DROP NOT NULL`);
    await client.query(`ALTER TABLE accounts ALTER COLUMN password SET DEFAULT ''`);
    await client.query(`ALTER TABLE accounts ALTER COLUMN name DROP NOT NULL`);
    await client.query(`ALTER TABLE accounts ALTER COLUMN name SET DEFAULT ''`);
    await client.query(`ALTER TABLE accounts ALTER COLUMN username DROP NOT NULL`);
    await client.query(`ALTER TABLE accounts ALTER COLUMN username SET DEFAULT ''`);
    await client.query(`ALTER TABLE accounts ADD COLUMN IF NOT EXISTS login_url TEXT`);
    await client.query(`ALTER TABLE accounts ADD COLUMN IF NOT EXISTS api_credentials JSONB DEFAULT '[]'`);
    await client.query(`
      UPDATE accounts
      SET api_credentials = jsonb_build_array(jsonb_build_object(
        'key', COALESCE(api_key, ''),
        'secret', COALESCE(api_secret, ''),
        'service', ''
      ))
      WHERE (api_credentials IS NULL OR api_credentials = '[]'::jsonb)
        AND (COALESCE(api_key, '') <> '' OR COALESCE(api_secret, '') <> '')
    `);

    console.log('✅ PostgreSQL schema verified.');
  } catch (err) {
    console.error('❌ Database Initialization Failed:', err.message);
  } finally {
    if (client) client.release();
  }
}

