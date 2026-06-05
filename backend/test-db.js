const mysql = require('mysql2/promise');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('Testing database connection...');
    
    // First, connect without database to create it if needed
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || ''
    });

    console.log('Connected to MySQL server');

    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'SMS'}\``);
    console.log('Database SMS created or already exists');

    await connection.end();

    // Now connect to the specific database
    const dbConnection = await mysql.createConnection({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'SMS'
    });

    console.log('Connected to SMS database');

    // Test query
    const [rows] = await dbConnection.query('SHOW TABLES');
    console.log('Tables in database:', rows);

    await dbConnection.end();
    console.log('Database connection test successful!');

  } catch (error) {
    console.error('Database connection failed:', error.message);
    console.error('Please ensure MySQL is running and credentials are correct');
    process.exit(1);
  }
}

testConnection();