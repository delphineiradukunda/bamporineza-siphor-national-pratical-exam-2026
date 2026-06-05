const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { createConnection } = require('../config/database');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  let connection;
  try {
    const { User_Name, Password } = req.body;
    
    console.log('Registration attempt:', { User_Name, Password: '***' });
    
    if (!User_Name || !Password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    if (Password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }

    connection = await createConnection();
    
    // Check if user exists
    const [existing] = await connection.query('SELECT * FROM Users WHERE User_Name = ?', [User_Name]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(Password, 10);
    
    // Insert user
    await connection.query('INSERT INTO Users (User_Name, Password) VALUES (?, ?)', [User_Name, hashedPassword]);
    
    console.log('User registered successfully:', User_Name);
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

// Login
router.post('/login', async (req, res) => {
  let connection;
  try {
    const { User_Name, Password } = req.body;
    
    console.log('Login attempt:', { User_Name, Password: '***' });
    
    if (!User_Name || !Password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    connection = await createConnection();
    
    // Find user
    const [users] = await connection.query('SELECT * FROM Users WHERE User_Name = ?', [User_Name]);
    if (users.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const user = users[0];
    
    // Verify password
    const validPassword = await bcrypt.compare(Password, user.Password);
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user.id, User_Name: user.User_Name },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('Login successful:', User_Name);
    res.json({ token, User_Name: user.User_Name });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

module.exports = router;