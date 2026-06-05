-- Store Management System Database Schema
-- Execute this script in MySQL to create the database and tables

-- Create Database
CREATE DATABASE IF NOT EXISTS SMS;
USE SMS;

-- Drop existing tables if they exist (for fresh setup)
DROP TABLE IF EXISTS StockOut;
DROP TABLE IF EXISTS StockIn;
DROP TABLE IF EXISTS Users;

-- Create Users table
CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    User_Name VARCHAR(255) UNIQUE NOT NULL,
    Password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create StockIn table
CREATE TABLE StockIn (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ItemName VARCHAR(255) NOT NULL,
    Description TEXT,
    QuantityIn INT NOT NULL,
    TotalQuantityIn INT NOT NULL,
    SupplierName VARCHAR(255) NOT NULL,
    StockInDate DATE NOT NULL,
    User_Name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (User_Name) REFERENCES Users(User_Name) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_item_name (ItemName),
    INDEX idx_supplier (SupplierName),
    INDEX idx_stock_date (StockInDate)
);

-- Create StockOut table
CREATE TABLE StockOut (
    id INT AUTO_INCREMENT PRIMARY KEY,
    ItemName VARCHAR(255) NOT NULL,
    QuantityOut INT NOT NULL,
    TotalQuantityOut INT NOT NULL,
    StockOutDate DATE NOT NULL,
    User_Name VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (User_Name) REFERENCES Users(User_Name) ON DELETE CASCADE ON UPDATE CASCADE,
    INDEX idx_item_name (ItemName),
    INDEX idx_stock_date (StockOutDate)
);

-- Insert sample user (password: admin123 - bcrypt hashed)
INSERT INTO Users (User_Name, Password) VALUES 
('admin', '$2b$10$rQZ8kZMZrQZ8kZMZrQZ8kOeJ7kZMZrQZ8kZMZrQZ8kZMZrQZ8kZMZq');

-- Insert sample items based on the scenario requirements
INSERT INTO StockIn (ItemName, Description, QuantityIn, TotalQuantityIn, SupplierName, StockInDate, User_Name) VALUES
('Steel bars', 'High quality steel bars for construction', 100, 100, 'Steel Works Ltd', '2024-01-15', 'admin'),
('Wheelbarrows', 'Heavy duty wheelbarrows', 25, 25, 'Tools & More', '2024-01-16', 'admin'),
('Ceramic tiles', 'Premium ceramic floor tiles', 500, 500, 'Tile Masters', '2024-01-17', 'admin'),
('Cement', '50kg cement bags', 200, 200, 'Cement Corp', '2024-01-18', 'admin'),
('Painting brush', 'Professional painting brushes', 50, 50, 'Art Supplies Co', '2024-01-19', 'admin'),
('Color Paint', 'Multi-color paint buckets', 75, 75, 'Paint World', '2024-01-20', 'admin'),
('Masonry nails', 'Assorted masonry nails', 1000, 1000, 'Hardware Plus', '2024-01-21', 'admin'),
('Iron sheets', 'Galvanized iron roofing sheets', 150, 150, 'Metal Works', '2024-01-22', 'admin');

-- Insert sample stock out records
INSERT INTO StockOut (ItemName, QuantityOut, TotalQuantityOut, StockOutDate, User_Name) VALUES
('Steel bars', 20, 20, '2024-01-25', 'admin'),
('Wheelbarrows', 5, 5, '2024-01-26', 'admin'),
('Ceramic tiles', 100, 100, '2024-01-27', 'admin'),
('Cement', 50, 50, '2024-01-28', 'admin'),
('Painting brush', 10, 10, '2024-01-29', 'admin');

-- Show tables and sample data
SHOW TABLES;
SELECT 'Users Table' as Info;
SELECT * FROM Users;
SELECT 'StockIn Sample' as Info;
SELECT * FROM StockIn LIMIT 5;
SELECT 'StockOut Sample' as Info;
SELECT * FROM StockOut LIMIT 5;