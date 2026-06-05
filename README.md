# 🏪 Store Management System (SMS)
## DAB Enterprise LTD - Building Tools & Construction Materials

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-16+-green.svg)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8.0+-blue.svg)](https://www.mysql.com/)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)

A comprehensive web-based inventory management system built with **Node.js**, **Express.js**, **MySQL**, **React.js**, and **Tailwind CSS**.

## 🎯 Project Overview

**Developed by:** Drocella Uwayesu  
**Exam:** National Practical Exam 2026  
**Duration:** 7 hours development challenge  
**Institution:** TSS (Technical Secondary School)

This system replaces manual inventory tracking for DAB Enterprise LTD, a construction materials company in Kigali, Rwanda, providing real-time stock management, automated reporting, and user authentication.

## ✨ Features

### 🔐 Authentication & Authorization
- Session-based login with JWT tokens
- User registration and management
- Protected routes and API endpoints

### 📦 Inventory Management
- **Stock In**: Track incoming inventory with supplier details
- **Stock Out**: Monitor outgoing inventory transactions
- **CRUD Operations**: Create, Read, Update, Delete all records
- **Real-time Updates**: Live inventory status

### 📊 Reporting & Analytics
- **Daily Stock Report**: Comprehensive inventory status
- **PDF Export**: Professional reports with jsPDF
- **Search Functionality**: Filter by item name or supplier
- **Dashboard Analytics**: Visual statistics and trends

### 📱 User Experience
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Modern UI**: Clean interface with Tailwind CSS
- **Real-time Updates**: Live data synchronization
- **Error Handling**: Comprehensive validation and feedback

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MySQL** - Database management
- **JWT** - Authentication tokens
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - UI framework
- **Tailwind CSS** - Utility-first CSS
- **Axios** - HTTP client
- **React Router DOM** - Navigation
- **jsPDF** - PDF generation

### Database
- **MySQL 8.0+** - Relational database
- **Foreign Key Constraints** - Data integrity
- **Indexes** - Optimized queries

## 🏗️ System Architecture

### Database Schema (ERD Implementation)

```sql
Users (PK: id, FK Reference: User_Name)
├── id (Primary Key)
├── User_Name (Unique)
└── Password (bcrypt hashed)

StockIn (PK: id, FK: User_Name → Users.User_Name)
├── id (Primary Key)
├── ItemName
├── Description
├── QuantityIn
├── TotalQuantityIn
├── SupplierName
├── StockInDate
├── User_Name (Foreign Key)
└── created_at

StockOut (PK: id, FK: User_Name → Users.User_Name)
├── id (Primary Key)
├── ItemName
├── QuantityOut
├── TotalQuantityOut
├── StockOutDate
├── User_Name (Foreign Key)
└── created_at
```

### API Endpoints

#### Authentication
```
POST /api/auth/register - Register new user
POST /api/auth/login    - User authentication
```

#### Stock Management
```
GET    /api/stock-in     - Retrieve stock in records
POST   /api/stock-in     - Add stock in record
PUT    /api/stock-in/:id - Update stock in record
DELETE /api/stock-in/:id - Delete stock in record

GET    /api/stock-out     - Retrieve stock out records  
POST   /api/stock-out     - Add stock out record
PUT    /api/stock-out/:id - Update stock out record
DELETE /api/stock-out/:id - Delete stock out record
```

#### Reports & Search
```
GET /api/report                          - Generate stock report
GET /api/search?query=term&type=stock-in - Search records
```

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher)
- **MySQL** (v8.0 or higher)
- **Git** (for cloning)

### Installation

1. **Clone the Repository**
```bash
git clone https://github.com/delphine/drocella-uwayesu-national-pratical-exam-2026.git
cd drocella-uwayesu-national-pratical-exam-2026
```

2. **Setup Database**
```bash
# Import database schema
mysql -u root -p < database_setup.sql
```

3. **Backend Setup**
```bash
cd backend
npm install
# Configure .env file (see Configuration section)
npm run dev
```

4. **Frontend Setup** 
```bash
cd frontend
npm install
npm run dev
```

### Configuration

Create `.env` file in `/backend` directory:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=SMS
JWT_SECRET=your_jwt_secret_key_here_2024
PORT=3001
```

### Access Application

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:3001/api

### Default Credentials
```
Username: admin
Password: admin123
```

## 📁 Project Structure

```
drocella-uwayesu-national-pratical-exam-2026/
├── backend/                      # Node.js Express API
│   ├── config/database.js       # Database configuration
│   ├── middleware/auth.js        # JWT authentication middleware
│   ├── routes/
│   │   ├── auth.js              # Authentication routes
│   │   └── stock.js             # Stock management routes
│   ├── .env                     # Environment variables
│   ├── server.js                # Express server setup
│   └── test-db.js               # Database connection test
├── frontend/                     # React.js Application
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   ├── Header.js        # Navigation header
│   │   │   └── ProtectedRoute.js # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.js   # Authentication state
│   │   ├── pages/               # Application pages
│   │   │   ├── Login.js         # User login
│   │   │   ├── Register.js      # User registration
│   │   │   ├── Dashboard.js     # Main dashboard
│   │   │   ├── StockIn.js       # Stock in management
│   │   │   ├── StockOut.js      # Stock out management
│   │   │   └── Report.js        # Reports & PDF export
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.js               # Main application component
│   │   └── index.js             # Application entry point
│   ├── tailwind.config.js       # Tailwind CSS configuration
│   └── package.json             # Dependencies
├── database_setup.sql            # Database schema & sample data
├── README.md                     # Project documentation
└── start-servers.bat            # Windows startup script
```

## 📊 Predefined Inventory Items

The system comes with 8 construction material categories:

1. **Steel bars** - High quality construction steel
2. **Wheelbarrows** - Heavy duty transport
3. **Ceramic tiles** - Premium flooring materials
4. **Cement** - Construction cement (50kg bags)
5. **Painting brush** - Professional painting tools
6. **Color Paint** - Multi-color paint buckets
7. **Masonry nails** - Assorted construction nails
8. **Iron sheets** - Galvanized roofing materials

## 🔄 Workflow Process

### Stock In Process
1. User logs into the system
2. Navigate to "Stock In" section
3. Select item from predefined list
4. Enter quantity, supplier, and date details
5. System updates inventory levels automatically

### Stock Out Process  
1. Access "Stock Out" management
2. Select item to issue
3. Enter quantity being issued
4. System calculates remaining stock
5. Transaction recorded with timestamp

### Reporting Process
1. Access "Report" section for comprehensive view
2. View real-time inventory levels
3. Export professional PDF reports
4. Monitor stock levels and alerts

## 🛡️ Security Features

- **Password Encryption**: bcrypt hashing (10 rounds)
- **JWT Authentication**: Secure token-based sessions
- **Input Validation**: Comprehensive data validation
- **SQL Injection Protection**: Parameterized queries
- **CORS Configuration**: Controlled cross-origin access

## 📈 Performance Optimization

- **Database Indexing**: Optimized query performance
- **Connection Pooling**: Efficient database connections
- **Error Handling**: Comprehensive error management
- **Code Splitting**: Optimized frontend loading

## 🧪 Testing & Quality Assurance

### Backend Testing
```bash
cd backend
npm run test-db  # Database connection test
```

### Frontend Testing
```bash
cd frontend
npm test         # React component tests
```

## 🔧 Troubleshooting

### Common Issues

1. **MySQL Connection Failed**
   - Verify MySQL service is running
   - Check credentials in `.env` file
   - Ensure database `SMS` exists

2. **Port Already in Use**
   - Backend: Change `PORT` in `.env`
   - Frontend: React will auto-assign new port

3. **JWT Token Invalid**
   - Clear browser localStorage
   - Re-login to get new token

4. **Dependencies Issues**
   - Delete `node_modules` folder
   - Run `npm install` again

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Developer

**Drocella Uwayesu**  
TSS Student - National Practical Exam 2026  
📧 Email: [contact information]  
🏫 Institution: Technical Secondary School (TSS)  
🇷🇼 Location: Kigali, Rwanda

## 🙏 Acknowledgments

- **DAB Enterprise LTD** - Project requirements and business case
- **TSS Institution** - Educational framework and support
- **Technical Supervisors** - Guidance and evaluation
- **Open Source Community** - Technologies and resources used

## 📞 Support

For support, email [your-email] or create an issue in this repository.

---

**Built with ❤️ in Rwanda 🇷🇼**#   p r a t i c a l _ e x a m 2  
 #   b a m p o r i n e z a - s i p h o r - n a t i o n a l - p r a t i c a l - e x a m - 2 0 2 6  
 #   b a m p o r i n e z a - s i p h o r - n a t i o n a l - p r a t i c a l - e x a m - 2 0 2 6  
 