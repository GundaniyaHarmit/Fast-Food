const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function initializeDatabase() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        multipleStatements: true
    });

    console.log('Connected to MySQL server.');

    try {
        const schemaPath = path.join(__dirname, 'schema.sql');
        const sql = fs.readFileSync(schemaPath, 'utf8');

        console.log('Executing schema.sql...');
        await connection.query(sql);

        console.log('Database and tables initialized successfully!');
        
        const [rows] = await connection.query('SELECT * FROM fast_food_db.admins');
        console.log('Admins table contents:', rows);

    } catch (error) {
        console.error('Error initializing database:', error);
    } finally {
        await connection.end();
        process.exit();
    }
}

initializeDatabase();
