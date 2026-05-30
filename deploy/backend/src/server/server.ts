import express from 'express';
import cors from 'cors';
import { pool, initDBUtils } from './db';

const app = express();
app.use(cors());
app.use(express.json());

// Database initialization state
let isDbInitialized = false;
const dbInitPromise = initDBUtils().then(() => { isDbInitialized = true; });

// Middleware to ensure DB is initialized
app.use(async (req, res, next) => {
  if (!isDbInitialized) {
    try {
      await dbInitPromise;
    } catch (err) {
      return res.status(500).json({ error: 'Database initialization failed', details: err.message });
    }
  }
  next();
});

// ─── DEBUG API ────────────────────────────────────────────────────────────────
app.get('/api/debug', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    env: {
      has_host: !!process.env.DB_HOST,
      has_user: !!process.env.DB_USER,
      has_pass: !!process.env.DB_PASSWORD,
      has_db: !!process.env.DB_NAME,
      node_env: process.env.NODE_ENV,
      vercel: !!process.env.VERCEL
    }
  });
});

// ─── CANDIDATES API ─────────────────────────────────────────────────────────────

app.get('/api/candidates', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM candidates ORDER BY created_at DESC');
    
    // Normalize snake_case/different casing from DB to camelCase for Frontend
    const normalizedRows = (rows as any[]).map(row => {
      // Create a case-insensitive row getter
      const get = (key: string) => {
        const lowerKey = key.toLowerCase().replace(/_/g, '');
        const foundKey = Object.keys(row).find(k => k.toLowerCase().replace(/_/g, '') === lowerKey);
        return foundKey ? row[foundKey] : undefined;
      };

      return {
        id: get('id'),
        name: get('name'),
        position: get('position'),
        interviewDate: get('interviewdate'),
        interviewTime: get('interviewtime'),
        interviewer: get('interviewer'),
        status: get('status'),
        cvLink: get('cvlink'),
        phone: get('phone'),
        source: get('source'),
        createdAt: get('createdat')
      };
    });
    
    console.log(`GET /api/candidates - Returned ${normalizedRows.length} candidates`);
    res.json(normalizedRows);
  } catch (error) {
    console.error('❌ Error fetching candidates:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch candidates' });
  }
});

app.post('/api/candidates', async (req, res) => {
  try {
    const { id, name, position, interviewDate, interviewTime, interviewer, status, cvLink, phone, source } = req.body;
    
    await pool.query(
      `INSERT INTO candidates (id, name, position, interview_date, interview_time, interviewer, status, cv_link, phone, source)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
      [id, name, position, interviewDate, interviewTime, interviewer, status, cvLink, phone, source]
    );
    res.json({ success: true, message: 'Candidate added' });
  } catch (error) {
    console.error('Error adding candidate:', error);
    res.status(500).json({ error: 'Failed to add candidate' });
  }
});

app.put('/api/candidates/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    await pool.query('UPDATE candidates SET status = $1 WHERE id = $2', [status, id]);
    res.json({ success: true, message: 'Status updated' });
  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ error: 'Failed to update status' });
  }
});

app.delete('/api/candidates/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM candidates WHERE id = $1', [id]);
    res.json({ success: true, message: 'Candidate deleted' });
  } catch (error) {
    console.error('Error deleting candidate:', error);
    res.status(500).json({ error: 'Failed to delete candidate' });
  }
});

// ─── EVALUATIONS API ────────────────────────────────────────────────────────────

app.get('/api/evaluations', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM evaluations');
    const evaluationsData: any = {};
    rows.forEach(row => {
      evaluationsData[row.candidate_id] = {
        scores: typeof row.scores === 'string' ? JSON.parse(row.scores) : row.scores,
        notes: typeof row.notes === 'string' ? JSON.parse(row.notes) : row.notes,
        totalScore: row.total_score,
        strengths: row.strengths,
        weaknesses: row.weaknesses,
        decision: row.decision,
        salaryNote: row.salary_note,
        submittedAt: row.submitted_at
      };
    });
    res.json(evaluationsData);
  } catch (error) {
    console.error('Error fetching evaluations:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch evaluations' });
  }
});

app.post('/api/evaluations', async (req, res) => {
  try {
    const { candidateId, scores, notes, totalScore, strengths, weaknesses, decision, salaryNote, submittedAt } = req.body;
    
    await pool.query(
      `INSERT INTO evaluations (candidate_id, scores, notes, total_score, strengths, weaknesses, decision, salary_note, submitted_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (candidate_id) DO UPDATE SET
       scores = EXCLUDED.scores, notes = EXCLUDED.notes, total_score = EXCLUDED.total_score,
       strengths = EXCLUDED.strengths, weaknesses = EXCLUDED.weaknesses, decision = EXCLUDED.decision,
       salary_note = EXCLUDED.salary_note, submitted_at = EXCLUDED.submitted_at`,
      [candidateId, JSON.stringify(scores), JSON.stringify(notes), totalScore, strengths, weaknesses, decision, salaryNote, submittedAt]
    );
    res.json({ success: true, message: 'Evaluation saved' });
  } catch (error) {
    console.error('Error saving evaluation:', error);
    res.status(500).json({ error: 'Failed to save evaluation' });
  }
});

// ─── CV DATA API ────────────────────────────────────────────────────────────

app.get('/api/cvs', async (req, res) => {
  try {
    console.log('GET /api/cvs - Fetching CV data...');
    const { rows } = await pool.query('SELECT * FROM cv_data');
    const cvDetails: any = {};
    
    rows.forEach(row => {
      // Normalize row keys to camelCase to match frontend CVData interface
      const normalizedRow: any = {
        candidateId: row.candidate_id,
        fullName: row.full_name,
        email: row.email,
        phone: row.phone,
        dateOfBirth: row.date_of_birth,
        address: row.address,
        education: row.education,
        experience: row.experience,
        skills: row.skills,
        certifications: row.certifications,
        languages: row.languages,
        cvLink: row.cv_link,
        notes: row.notes,
        interviewDate: row.interview_date,
        interviewTime: row.interview_time,
        interviewer: row.interviewer,
        position: row.position,
        status: row.status,
        hrNotes: typeof row.hr_notes === 'string' ? JSON.parse(row.hr_notes) : row.hr_notes,
        submittedAt: row.submitted_at
      };

      if (normalizedRow.candidateId) {
        cvDetails[normalizedRow.candidateId] = normalizedRow;
      }
    });
    
    console.log(`GET /api/cvs - Found ${Object.keys(cvDetails).length} CVs`);
    res.json(cvDetails);
  } catch (error) {
    console.error('❌ Error fetching CVs:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch CVs' });
  }
});

app.post('/api/cvs', async (req, res) => {
  try {
    const { candidateId, fullName, email, phone, dateOfBirth, address, education, experience, skills, certifications, languages, cvLink, notes, interviewDate, interviewTime, interviewer, position, status, hrNotes, submittedAt } = req.body;
    
    console.log(`POST /api/cvs - Saving CV for candidate ${candidateId} (${fullName})`);
    
    // 1. Ensure candidate exists in candidates table (for foreign key constraint)
    const { rows: candidates } = await pool.query('SELECT id FROM candidates WHERE id = $1', [candidateId]);
    if (candidates.length === 0) {
      console.log(`POST /api/cvs - Candidate ${candidateId} not in DB. Creating dummy record...`);
      await pool.query(
        'INSERT INTO candidates (id, name, position, status, interview_date, interview_time, interviewer, cv_link, phone) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        [candidateId, fullName, position || 'N/A', status || 'Chờ phỏng vấn', interviewDate || null, interviewTime || null, interviewer || 'N/A', cvLink || null, phone || null]
      );
    }

    // 2. Update cv_data table
    await pool.query(
      `INSERT INTO cv_data (candidate_id, full_name, email, phone, date_of_birth, address, education, experience, skills, certifications, languages, cv_link, notes, interview_date, interview_time, interviewer, position, status, hr_notes, submitted_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20)
       ON CONFLICT (candidate_id) DO UPDATE SET
       full_name = EXCLUDED.full_name, email = EXCLUDED.email, phone = EXCLUDED.phone, date_of_birth = EXCLUDED.date_of_birth,
       address = EXCLUDED.address, education = EXCLUDED.education, experience = EXCLUDED.experience, skills = EXCLUDED.skills,
       certifications = EXCLUDED.certifications, languages = EXCLUDED.languages, cv_link = EXCLUDED.cv_link, notes = EXCLUDED.notes,
       interview_date = EXCLUDED.interview_date, interview_time = EXCLUDED.interview_time, interviewer = EXCLUDED.interviewer,
       position = EXCLUDED.position, status = EXCLUDED.status, hr_notes = EXCLUDED.hr_notes, submitted_at = EXCLUDED.submitted_at`,
      [candidateId, fullName, email, phone, dateOfBirth, address, education, experience, skills, certifications, languages, cvLink, notes, interviewDate, interviewTime, interviewer, position, status, JSON.stringify(hrNotes || []), submittedAt]
    );

    // 3. Update basic candidate info in candidates table
    await pool.query(
      `UPDATE candidates SET name = $1, phone = $2, position = $3, status = $4, interview_date = $5, interview_time = $6, interviewer = $7, cv_link = $8 WHERE id = $9`,
      [fullName, phone, position, status, interviewDate, interviewTime, interviewer, cvLink, candidateId]
    );

    console.log(`POST /api/cvs - Success for ${candidateId}`);
    res.json({ success: true, message: 'CV saved and candidate updated' });
  } catch (error) {
    console.error('❌ Error saving CV:', error);
    res.status(500).json({ error: 'Failed to save CV: ' + error.message });
  }
});

// --- Authentication Endpoints ---

// 1. Verify user from database
app.get('/api/auth/verify', async (req: express.Request, res: express.Response) => {
  const email = (req.query.email as string)?.toLowerCase();
  const name = req.query.name as string;
  const picture = req.query.picture as string;
  
  if (!email) return res.status(400).json({ error: 'Email is required' });

  try {
    const { rows: users } = await pool.query('SELECT * FROM users WHERE email = $1', [email]);

    if (users.length > 0) {
      const user = users[0];
      // Update name/picture if they are empty in DB but provided by Google
      if ((!user.name && name) || (!user.picture && picture) || (name && user.name !== name && !user.name.includes('@'))) {
        await pool.query(
          'UPDATE users SET name = COALESCE(NULLIF($1, \'\'), name), picture = COALESCE(NULLIF($2, \'\'), picture) WHERE email = $3',
          [name || '', picture || '', email]
        );
        user.name = name || user.name;
        user.picture = picture || user.picture;
      }
      res.json({ authorized: true, user });
    } else {
      res.json({ authorized: false });
    }
  } catch (error) {
    console.error('❌ Error verifying user:', error);
    res.status(500).json({ error: 'Database error' });
  }
});



// 2. Sync users from Google Sheet CSV to Database
// This is an admin-only tool (could be triggered manually or via cron)
app.post('/api/auth/sync', async (req: express.Request, res: express.Response) => {
  const { csvUrl } = req.body;
  if (!csvUrl) return res.status(400).json({ error: 'csvUrl is required' });

  try {
    const fetch = (await import('node-fetch')).default;
    const response = await fetch(csvUrl);
    const csvData = await response.text();

    const lines = csvData.split('\n')
      .map(line => line.split(','))
      .filter(row => row[0] && row[0].includes('@'));

    let count = 0;
    for (const row of lines) {
      const email = row[0].trim().toLowerCase();
      const role = row[1]?.trim() || 'Thành viên';
      const name = email.split('@')[0]; // Default name from email

      await pool.query(
        'INSERT INTO users (email, name, role) VALUES ($1, $2, $3) ON CONFLICT (email) DO UPDATE SET role = EXCLUDED.role',
        [email, name, role]
      );
      count++;
    }

    res.json({ success: true, message: `Synced ${count} users to database` });
  } catch (error) {
    console.error('❌ Error syncing users:', error);
    res.status(500).json({ error: 'Sync failed: ' + error.message });
  }
});

// 3. User CRUD for Management
app.get('/api/users', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { email, name, role, permissions, manager_email, picture } = req.body;
    if (!email) return res.status(400).json({ error: 'Email is required' });
    
    await pool.query(
      'INSERT INTO users (email, name, role, permissions, manager_email, picture) VALUES ($1, $2, $3, $4, $5, $6)',
      [email.toLowerCase(), name || email.split('@')[0], role || 'Thành viên', JSON.stringify(permissions || []), manager_email || null, picture || null]
    );
    res.json({ success: true, message: 'User added' });
  } catch (error) {
    console.error('Error adding user:', error);
    res.status(500).json({ error: 'Failed to add user' });
  }
});

app.put('/api/users/:email', async (req, res) => {
  try {
    const { email } = req.params;
    const { name, role, permissions, manager_email, picture } = req.body;
    await pool.query(
      'UPDATE users SET name = $1, role = $2, permissions = $3, manager_email = $4, picture = $5 WHERE email = $6',
      [name, role, JSON.stringify(permissions || []), manager_email || null, picture || null, email.toLowerCase()]
    );
    res.json({ success: true, message: 'User updated' });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

app.delete('/api/users/:email', async (req, res) => {
  try {
    const { email } = req.params;
    await pool.query('DELETE FROM users WHERE email = $1', [email.toLowerCase()]);
    res.json({ success: true, message: 'User deleted' });
  } catch (error) {
    console.error('Error deleting user:', error);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

// 4. Role Permissions API
app.get('/api/role-permissions', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM role_permissions');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching role permissions:', error);
    res.status(500).json({ error: 'Failed to fetch role permissions' });
  }
});

app.post('/api/role-permissions', async (req, res) => {
  try {
    const { role, allowed_tabs } = req.body;
    await pool.query(
      'INSERT INTO role_permissions (role, allowed_tabs) VALUES ($1, $2) ON CONFLICT (role) DO UPDATE SET allowed_tabs = EXCLUDED.allowed_tabs',
      [role, JSON.stringify(allowed_tabs)]
    );
    res.json({ success: true });
  } catch (error) {
    console.error('Error saving role permissions:', error);
    res.status(500).json({ error: 'Failed to save role permissions' });
  }
});

// ─── RECRUITMENT PLANS API ────────────────────────────────────────────────────────
app.get('/api/recruitment-plans', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM recruitment_plans ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching recruitment plans:', error);
    res.status(500).json({ error: error.message || 'Failed to fetch plans' });
  }
});

app.post('/api/recruitment-plans', async (req, res) => {
  try {
    const { position, target_quantity, note, start_date, end_date } = req.body;
    await pool.query(
      'INSERT INTO recruitment_plans (position, target_quantity, note, start_date, end_date) VALUES ($1, $2, $3, $4, $5)',
      [position, target_quantity, note, start_date, end_date]
    );
    res.json({ success: true, message: 'Plan added' });
  } catch (error) {
    console.error('Error adding recruitment plan:', error);
    res.status(500).json({ error: 'Failed to add plan' });
  }
});

app.put('/api/recruitment-plans/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { position, target_quantity, note, status, start_date, end_date } = req.body;
    await pool.query(
      'UPDATE recruitment_plans SET position = $1, target_quantity = $2, note = $3, status = $4, start_date = $5, end_date = $6 WHERE id = $7',
      [position, target_quantity, note, status, start_date, end_date, id]
    );
    res.json({ success: true, message: 'Plan updated' });
  } catch (error) {
    console.error('Error updating recruitment plan:', error);
    res.status(500).json({ error: 'Failed to update plan' });
  }
});

app.delete('/api/recruitment-plans/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM recruitment_plans WHERE id = $1', [id]);
    res.json({ success: true, message: 'Plan deleted' });
  } catch (error) {
    console.error('Error deleting recruitment plan:', error);
    res.status(500).json({ error: 'Failed to delete plan' });
  }
});

// ─── TASKS API ────────────────────────────────────────────────────────
app.get('/api/tasks', async (req, res) => {
  try {
    const { email, role } = req.query;
    console.log(`[TASKS] Fetching tasks for: ${email} (${role})`);
    if (!email) return res.status(400).json({ error: 'Email query parameter is required' });
    
    let query = '';
    let params: any[] = [];

    if (role === 'Quản trị') {
      query = `SELECT t.*, 
        (SELECT string_agg(user_email, ',') FROM task_assignees WHERE task_id = t.id) as assignees_str 
       FROM tasks t 
       ORDER BY t.created_at DESC`;
    } else {
      const searchEmail = email.toString().toLowerCase();
      query = `SELECT t.*, 
        (SELECT string_agg(user_email, ',') FROM task_assignees WHERE task_id = t.id) as assignees_str 
       FROM tasks t 
       WHERE LOWER(t.assigner_email) = $1 
       OR t.id IN (SELECT task_id FROM task_assignees WHERE LOWER(user_email) = $2)
       ORDER BY t.created_at DESC`;
      params = [searchEmail, searchEmail];
    }

    const { rows } = await pool.query(query, params);
    
    const tasks = (rows as any[]).map(row => ({
      ...row,
      assignees: row.assignees_str ? row.assignees_str.split(',') : (row.assignee_email ? [row.assignee_email] : [])
    }));
    
    res.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

app.post('/api/tasks', async (req, res) => {
  try {
    const { title, description, assigner_email, assignees, status, due_date, task_group, parent_task_id } = req.body;
    
    // Support old API calls that only send assignee_email
    const rawAssignees = assignees || (req.body.assignee_email ? [req.body.assignee_email] : []);
    const finalAssignees = rawAssignees.map((e: string) => e.toLowerCase().trim());
    const finalAssignerEmail = assigner_email.toLowerCase().trim();
    
    if (!title || !finalAssignerEmail || !finalAssignees.length) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const assignee_email = finalAssignees[0];
    
    const { rows } = await pool.query(
      'INSERT INTO tasks (title, description, assigner_email, assignee_email, status, due_date, task_group, parent_task_id) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id',
      [title, description || '', finalAssignerEmail, assignee_email, status || 'Cần làm', due_date || null, task_group || null, parent_task_id || null]
    );
    const taskId = rows[0].id;
    
    if (finalAssignees.length > 0) {
      for (const email of finalAssignees) {
        await pool.query('INSERT INTO task_assignees (task_id, user_email) VALUES ($1, $2) ON CONFLICT DO NOTHING', [taskId, email]);
      }
    }
    
    res.json({ success: true, message: 'Task created', id: taskId });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Failed to create task' });
  }
});

app.put('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, assignees, status, due_date, result_handover, report_url, task_group, progress } = req.body;
    
    const rawAssignees = assignees || (req.body.assignee_email ? [req.body.assignee_email] : []);
    const finalAssignees = rawAssignees.map((e: string) => e.toLowerCase().trim());
    const assignee_email = finalAssignees.length > 0 ? finalAssignees[0] : null;

    await pool.query(
      'UPDATE tasks SET title = $1, description = $2, assignee_email = COALESCE($3, assignee_email), status = $4, due_date = $5, result_handover = $6, report_url = $7, task_group = $8, progress = COALESCE($9, progress) WHERE id = $10',
      [title, description, assignee_email, status, due_date, result_handover || null, report_url || null, task_group || null, progress !== undefined ? progress : null, id]
    );

    if (finalAssignees && finalAssignees.length > 0) {
      await pool.query('DELETE FROM task_assignees WHERE task_id = $1', [id]);
      for (const email of finalAssignees) {
        await pool.query('INSERT INTO task_assignees (task_id, user_email) VALUES ($1, $2) ON CONFLICT DO NOTHING', [id, email]);
      }
    }

    res.json({ success: true, message: 'Task updated' });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({ error: 'Failed to update task' });
  }
});

app.delete('/api/tasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
    res.json({ success: true, message: 'Task deleted' });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Failed to delete task' });
  }
});


// ─── SUBTASKS API ────────────────────────────────────────────────────
app.get('/api/tasks/:id/subtasks', async (req, res) => {
  try {
    const { id } = req.params;
    // Get child tasks (full tasks linked via parent_task_id)
    const { rows: childTasks } = await pool.query(
      `SELECT t.*, string_agg(ta.user_email, ',' ORDER BY ta.user_email) as assignees_str
       FROM tasks t
       LEFT JOIN task_assignees ta ON t.id = ta.task_id
       WHERE t.parent_task_id = $1
       GROUP BY t.id
       ORDER BY t.created_at DESC`,
      [id]
    );
    const tasks = (childTasks as any[]).map(row => ({
      ...row,
      type: 'full_task',
      assignees: row.assignees_str ? row.assignees_str.split(',') : []
    }));
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch subtasks' });
  }
});

app.post('/api/tasks/:id/subtasks', async (req, res) => {
  try {
    const { id } = req.params;
    const { title } = req.body;
    if (!title) return res.status(400).json({ error: 'Missing title' });
    const { rows: resultRows } = await pool.query('INSERT INTO task_subtasks (task_id, title) VALUES ($1, $2) RETURNING id', [id, title]);
    const { rows } = await pool.query('SELECT * FROM task_subtasks WHERE id = $1', [resultRows[0].id]);
    res.json({ success: true, subtask: rows[0] });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create subtask' });
  }
});

app.put('/api/tasks/subtasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { is_completed, title } = req.body;
    await pool.query('UPDATE task_subtasks SET is_completed = COALESCE($1, is_completed), title = COALESCE($2, title) WHERE id = $3', [is_completed !== undefined ? is_completed : null, title || null, id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update subtask' });
  }
});

app.delete('/api/tasks/subtasks/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM task_subtasks WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete subtask' });
  }
});

app.get('/api/tasks/:id/comments', async (req, res) => {
  try {
    const { id } = req.params;
    const { rows } = await pool.query(
      `SELECT c.*, u.name as user_name, u.picture as user_picture 
       FROM task_comments c 
       JOIN users u ON c.user_email = u.email 
       WHERE c.task_id = $1 
       ORDER BY c.created_at ASC`,
      [id]
    );
    res.json(rows);
  } catch (error) {
    console.error('Error fetching task comments:', error);
    res.status(500).json({ error: 'Failed to fetch task comments' });
  }
});

app.post('/api/tasks/:id/comments', async (req, res) => {
  try {
    const { id } = req.params;
    const { user_email, content } = req.body;
    if (!user_email || !content) {
      return res.status(400).json({ error: 'Missing user_email or content' });
    }
    const finalEmail = user_email.toLowerCase().trim();
    const { rows: resultRows } = await pool.query(
      'INSERT INTO task_comments (task_id, user_email, content) VALUES ($1, $2, $3) RETURNING id',
      [id, finalEmail, content]
    );

    
    // Fetch the newly created comment with user details
    const { rows: newCommentRows } = await pool.query(
      `SELECT c.*, u.name as user_name, u.picture as user_picture 
       FROM task_comments c 
       JOIN users u ON c.user_email = u.email 
       WHERE c.id = $1`,
      [resultRows[0].id]
    );
    
    res.json({ success: true, comment: newCommentRows[0] });
  } catch (error) {
    console.error('Error adding task comment:', error);
    res.status(500).json({ error: 'Failed to add task comment' });
  }
});

// ─── TEAMS API ────────────────────────────────────────────────────────────

app.get('/api/teams', async (req, res) => {
  try {
    const { email } = req.query;
    let query = 'SELECT * FROM teams ORDER BY created_at DESC';
    let params: any[] = [];
    
    if (email) {
      query = 'SELECT * FROM teams WHERE owner_email = $1 ORDER BY created_at DESC';
      params.push(email);
    }
    
    const { rows: teams } = await pool.query(query, params);
    const { rows: members } = await pool.query('SELECT * FROM team_members');
    
    const teamsData = teams.map(team => ({
      ...team,
      members: members.filter(m => m.team_id === team.id).map(m => m.user_email)
    }));
    
    res.json(teamsData);
  } catch (error) {
    console.error('Error fetching teams:', error);
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
});

app.post('/api/teams', async (req, res) => {
  try {
    const { name, members, owner_email } = req.body;
    if (!name) return res.status(400).json({ error: 'Name is required' });
    if (!owner_email) return res.status(400).json({ error: 'Owner email is required' });

    const { rows: resultRows } = await pool.query('INSERT INTO teams (name, owner_email) VALUES ($1, $2) RETURNING id', [name, owner_email]);
    const teamId = resultRows[0].id;

    if (members && members.length > 0) {
      for (const email of members) {
        await pool.query('INSERT INTO team_members (team_id, user_email) VALUES ($1, $2) ON CONFLICT DO NOTHING', [teamId, email]);
      }
    }

    res.json({ success: true, message: 'Team created', id: teamId });
  } catch (error) {
    console.error('Error creating team:', error);
    res.status(500).json({ error: 'Failed to create team' });
  }
});

app.put('/api/teams/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, members } = req.body;
    
    if (name) {
      await pool.query('UPDATE teams SET name = $1 WHERE id = $2', [name, id]);
    }
    
    if (members) {
      await pool.query('DELETE FROM team_members WHERE team_id = $1', [id]);
      if (members.length > 0) {
        for (const email of members) {
          await pool.query('INSERT INTO team_members (team_id, user_email) VALUES ($1, $2) ON CONFLICT DO NOTHING', [id, email]);
        }
      }
    }
    
    res.json({ success: true, message: 'Team updated' });
  } catch (error) {
    console.error('Error updating team:', error);
    res.status(500).json({ error: 'Failed to update team' });
  }
});

app.delete('/api/teams/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM teams WHERE id = $1', [id]);
    res.json({ success: true, message: 'Team deleted' });
  } catch (error) {
    console.error('Error deleting team:', error);
    res.status(500).json({ error: 'Failed to delete team' });
  }
});

// ─── ACCOUNTS API ─────────────────────────────────────────────────────────────
const normalizeApiCredentials = (apiCredentials: any, apiKey?: string, apiSecret?: string) => {
  let rawCredentials = apiCredentials;
  if (typeof rawCredentials === 'string') {
    try {
      rawCredentials = JSON.parse(rawCredentials);
    } catch {
      rawCredentials = [];
    }
  }

  const normalized = (Array.isArray(rawCredentials) ? rawCredentials : [])
    .map((item: any) => ({
      key: String(item?.key || '').trim(),
      secret: String(item?.secret || '').trim(),
      service: String(item?.service || '').trim(),
    }))
    .filter((api: any) => api.key || api.secret || api.service);

  if (normalized.length > 0) return normalized;
  if (apiKey || apiSecret) {
    return [{ key: apiKey || '', secret: apiSecret || '', service: '' }];
  }
  return [];
};

app.get('/api/accounts', async (req, res) => {
  try {
    const { rows } = await pool.query('SELECT * FROM accounts ORDER BY created_at DESC');
    const accounts = rows.map((r: any) => ({
      ...r,
      backup_codes: typeof r.backup_codes === 'string' ? JSON.parse(r.backup_codes) : (r.backup_codes || []),
      api_credentials: normalizeApiCredentials(r.api_credentials, r.api_key, r.api_secret),
    }));
    res.json(accounts);
  } catch (error) {
    console.error('Error fetching accounts:', error);
    res.status(500).json({ error: 'Failed to fetch accounts' });
  }
});

app.post('/api/accounts', async (req, res) => {
  try {
    const { name, account_type, login_url, username, password, twofa_secret, recovery_email, recovery_email_password, recovery_phone, backup_codes, api_key, api_secret, api_credentials, notes, category } = req.body;
    const apiCredentials = normalizeApiCredentials(api_credentials, api_key, api_secret);
    const primaryApi = apiCredentials[0] || { key: '', secret: '', service: '' };
    const { rows } = await pool.query(
      `INSERT INTO accounts (name, account_type, login_url, username, password, twofa_secret, recovery_email, recovery_email_password, recovery_phone, backup_codes, api_key, api_secret, api_credentials, notes, category)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15) RETURNING id`,
      [name || '', account_type || null, login_url || null, username || '', password ?? '', twofa_secret || null, recovery_email || null, recovery_email_password || null, recovery_phone || null, JSON.stringify(backup_codes || []), primaryApi.key || null, primaryApi.secret || null, JSON.stringify(apiCredentials), notes || null, category || 'other']
    );
    res.json({ success: true, id: rows[0].id });
  } catch (error) {
    console.error('Error creating account:', error);
    res.status(500).json({ error: 'Failed to create account', details: error.message });
  }
});

app.put('/api/accounts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, account_type, login_url, username, password, twofa_secret, recovery_email, recovery_email_password, recovery_phone, backup_codes, api_key, api_secret, api_credentials, notes, category } = req.body;
    const apiCredentials = normalizeApiCredentials(api_credentials, api_key, api_secret);
    const primaryApi = apiCredentials[0] || { key: '', secret: '', service: '' };
    await pool.query(
      `UPDATE accounts SET name=$1, account_type=$2, login_url=$3, username=$4, password=$5, twofa_secret=$6, recovery_email=$7, recovery_email_password=$8, recovery_phone=$9, backup_codes=$10, api_key=$11, api_secret=$12, api_credentials=$13, notes=$14, category=$15, updated_at=CURRENT_TIMESTAMP WHERE id=$16`,
      [name || '', account_type || null, login_url || null, username || '', password ?? '', twofa_secret || null, recovery_email || null, recovery_email_password || null, recovery_phone || null, JSON.stringify(backup_codes || []), primaryApi.key || null, primaryApi.secret || null, JSON.stringify(apiCredentials), notes || null, category || 'other', id]
    );
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating account:', error);
    res.status(500).json({ error: 'Failed to update account', details: error.message });
  }
});

app.delete('/api/accounts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM accounts WHERE id = $1', [id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting account:', error);
    res.status(500).json({ error: 'Failed to delete account' });
  }
});

// Global Error Handler
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('💥 Unhandled Error:', err);
  res.status(500).json({ 
    error: err.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// ─── EXPORT/START ──────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 3001;
// Chỉ chạy app.listen nếu không phải môi trường Vercel
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`🚀 API Server running on http://localhost:${PORT}`);
  });
}

export default app;
