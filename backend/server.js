const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 5000;

// ✅ ПРАВИЛЬНАЯ НАСТРОЙКА CORS
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', 'http://localhost:3000');
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    
    // Обработка preflight запросов
    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }
    
    next();
});

app.use(express.json());

const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Создаем таблицу если ее нет
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS palettes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        colors TEXT,
        harmony_type TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`, (err) => {
        if (err) {
            console.error('Error creating table:', err);
        } else {
            console.log('Database table ready');
        }
    });
});

app.post('/palettes', (req, res) => {
    console.log('Received POST /palettes:', req.body);
    
    const { name, colors, harmonyType } = req.body;
    
    if (!name || !colors || !harmonyType) {
        return res.status(400).json({ error: 'Missing required fields: name, colors, harmonyType' });
    }
    
    const query = `INSERT INTO palettes (name, colors, harmony_type) VALUES (?, ?, ?)`;
    
    db.run(query, [name, JSON.stringify(colors), harmonyType], function(err) {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        
        console.log('Palette saved with ID:', this.lastID);
        res.json({
            id: this.lastID,
            name,
            colors,
            harmonyType,
            message: 'Палитра успешно создана'
        });
    });
});

app.get('/palettes', (req, res) => {
    console.log('Received GET /palettes');
    
    db.all(`SELECT * FROM palettes ORDER BY created_at DESC`, [], (err, rows) => {
        if (err) {
            console.error('Database error:', err);
            return res.status(500).json({ error: 'Database error' });
        }
        
        const palettes = rows.map(row => ({
            id: row.id,
            name: row.name,
            colors: JSON.parse(row.colors),
            harmonyType: row.harmony_type,
            createdAt: row.created_at
        }));
        
        res.json(palettes);
    });
});

app.get('/palettes/:id', (req, res) => {
    const id = req.params.id;
    
    db.get(`SELECT * FROM palettes WHERE id = ?`, [id], (err, row) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        if (!row) {
            return res.status(404).json({ error: 'Palette not found' });
        }
        
        res.json({
            id: row.id,
            name: row.name,
            colors: JSON.parse(row.colors),
            harmonyType: row.harmony_type,
            createdAt: row.created_at
        });
    });
});

app.get('/', (req, res) => {
    res.json({ 
        message: 'Tinty Backend Server is running',
        timestamp: new Date().toISOString(),
        endpoints: [
            'GET  /',
            'POST /palettes',
            'GET  /palettes',
            'GET  /palettes/:id'
        ]
    });
});

app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log(`Backend Server running on port ${PORT}`);
    console.log(`URL: http://localhost:${PORT}`);
    console.log('='.repeat(50));
    console.log('CORS enabled for: http://localhost:3000');
    console.log('Ready to accept requests from frontend');
    console.log('='.repeat(50));
});

process.on('SIGINT', () => {
    console.log('\nShutting down server...');
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err);
        } else {
            console.log('Database connection closed');
        }
        process.exit(0);
    });
});