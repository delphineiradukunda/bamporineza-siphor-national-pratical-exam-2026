const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
};

const createConnection = async () => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    return connection;
  } catch (error) {
    console.error('Database connection error:', error);
    throw error;
  }
};

const initDatabase = async () => {
  let connection;
  try {
    // First connection without database to create it
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      multipleStatements: true
    });

    // Create database using query instead of execute
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``);
    console.log('Database created or already exists');
    
    // Close first connection
    await connection.end();

    // Create new connection with database
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      multipleStatements: true
    });

    // Create Users table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS Users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        User_Name VARCHAR(255) UNIQUE NOT NULL,
        Password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Create StockIn table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS StockIn (
        id INT AUTO_INCREMENT PRIMARY KEY,
        ItemName VARCHAR(255) NOT NULL,
        Description TEXT,
        QuantityIn INT NOT NULL,
        TotalQuantityIn INT NOT NULL,
        SupplierName VARCHAR(255) NOT NULL,
        StockInDate DATE NOT NULL,
        User_Name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_item_name (ItemName),
        INDEX idx_supplier (SupplierName),
        INDEX idx_stock_date (StockInDate)
      )
    `);

    // Create StockOut table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS StockOut (
        id INT AUTO_INCREMENT PRIMARY KEY,
        ItemName VARCHAR(255) NOT NULL,
        QuantityOut INT NOT NULL,
        TotalQuantityOut INT NOT NULL,
        StockOutDate DATE NOT NULL,
        User_Name VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_item_name (ItemName),
        INDEX idx_stock_date (StockOutDate)
      )
    `);

    // Check if admin user exists, if not create it
    const [existingUser] = await connection.query('SELECT * FROM Users WHERE User_Name = ?', ['admin']);
    
    if (existingUser.length === 0) {
      // Insert default admin user (password: admin123)
      const bcrypt = require('bcrypt');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await connection.query(
        'INSERT INTO Users (User_Name, Password) VALUES (?, ?)',
        ['admin', hashedPassword]
      );
      console.log('Default admin user created');
    }

    console.log('Database and tables initialized successfully!');
  } catch (error) {
    console.error('Database initialization error:', error);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

module.exports = { createConnection, initDatabase };