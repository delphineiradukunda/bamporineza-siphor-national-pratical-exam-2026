const express = require('express');
const { createConnection } = require('../config/database');
const authenticateToken = require('../middleware/auth');
const router = express.Router();

// Add StockIn
router.post('/stock-in', authenticateToken, async (req, res) => {
  try {
    const { ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName, StockInDate } = req.body;
    const User_Name = req.user.User_Name;

    const connection = await createConnection();
    
    await connection.execute(
      'INSERT INTO StockIn (ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName, StockInDate, User_Name) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName, StockInDate, User_Name]
    );

    await connection.end();
    res.status(201).json({ message: 'Stock in record added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all StockIn records
router.get('/stock-in', authenticateToken, async (req, res) => {
  try {
    const connection = await createConnection();
    const [records] = await connection.execute('SELECT * FROM StockIn ORDER BY created_at DESC');
    await connection.end();
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update StockIn
router.put('/stock-in/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName, StockInDate } = req.body;

    const connection = await createConnection();
    
    await connection.execute(
      'UPDATE StockIn SET ItemName = ?, Description = ?, QuantityIn = ?, TotalQuantityIn = ?, SupplierName = ?, StockInDate = ? WHERE id = ?',
      [ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName, StockInDate, id]
    );

    await connection.end();
    res.json({ message: 'Stock in record updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete StockIn
router.delete('/stock-in/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await createConnection();
    
    await connection.execute('DELETE FROM StockIn WHERE id = ?', [id]);
    
    await connection.end();
    res.json({ message: 'Stock in record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Add StockOut
router.post('/stock-out', authenticateToken, async (req, res) => {
  try {
    const { ItemName, QuantityOut, TotalQuantityOut, StockOutDate } = req.body;
    const User_Name = req.user.User_Name;

    const connection = await createConnection();
    
    await connection.execute(
      'INSERT INTO StockOut (ItemName, QuantityOut, TotalQuantityOut, StockOutDate, User_Name) VALUES (?, ?, ?, ?, ?)',
      [ItemName, QuantityOut, TotalQuantityOut, StockOutDate, User_Name]
    );

    await connection.end();
    res.status(201).json({ message: 'Stock out record added successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all StockOut records
router.get('/stock-out', authenticateToken, async (req, res) => {
  try {
    const connection = await createConnection();
    const [records] = await connection.execute('SELECT * FROM StockOut ORDER BY created_at DESC');
    await connection.end();
    res.json(records);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Update StockOut
router.put('/stock-out/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { ItemName, QuantityOut, TotalQuantityOut, StockOutDate } = req.body;

    const connection = await createConnection();
    
    await connection.execute(
      'UPDATE StockOut SET ItemName = ?, QuantityOut = ?, TotalQuantityOut = ?, StockOutDate = ? WHERE id = ?',
      [ItemName, QuantityOut, TotalQuantityOut, StockOutDate, id]
    );

    await connection.end();
    res.json({ message: 'Stock out record updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete StockOut
router.delete('/stock-out/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const connection = await createConnection();
    
    await connection.execute('DELETE FROM StockOut WHERE id = ?', [id]);
    
    await connection.end();
    res.json({ message: 'Stock out record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get stock report
router.get('/report', authenticateToken, async (req, res) => {
  try {
    const connection = await createConnection();
    
    // Get all unique item names
    const [itemNames] = await connection.execute(`
      SELECT DISTINCT ItemName FROM (
        SELECT ItemName FROM StockIn
        UNION
        SELECT ItemName FROM StockOut
      ) AS all_items
      ORDER BY ItemName
    `);
    
    const report = [];
    
    for (const item of itemNames) {
      // Get total received for this item
      const [receivedResult] = await connection.execute(
        'SELECT COALESCE(SUM(QuantityIn), 0) as TotalReceived FROM StockIn WHERE ItemName = ?',
        [item.ItemName]
      );
      
      // Get total issued for this item
      const [issuedResult] = await connection.execute(
        'SELECT COALESCE(SUM(QuantityOut), 0) as TotalIssued FROM StockOut WHERE ItemName = ?',
        [item.ItemName]
      );
      
      const totalReceived = receivedResult[0].TotalReceived || 0;
      const totalIssued = issuedResult[0].TotalIssued || 0;
      
      report.push({
        ItemName: item.ItemName,
        TotalQuantityReceived: totalReceived,
        TotalQuantityIssued: totalIssued,
        RemainingQuantity: totalReceived - totalIssued
      });
    }

    await connection.end();
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Search functionality
router.get('/search', authenticateToken, async (req, res) => {
  try {
    const { query, type } = req.query;
    const connection = await createConnection();
    
    let sql, records;
    
    if (type === 'stock-in') {
      [records] = await connection.execute(
        'SELECT * FROM StockIn WHERE ItemName LIKE ? OR SupplierName LIKE ? ORDER BY created_at DESC',
        [`%${query}%`, `%${query}%`]
      );
    } else if (type === 'stock-out') {
      [records] = await connection.execute(
        'SELECT * FROM StockOut WHERE ItemName LIKE ? ORDER BY created_at DESC',
        [`%${query}%`]
      );
    }

    await connection.end();
    res.json(records || []);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;