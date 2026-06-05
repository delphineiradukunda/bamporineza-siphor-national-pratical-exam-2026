import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">
            <Link to="/dashboard">Store Management System</Link>
          </h1>
          
          <nav className="flex items-center space-x-4">
            <Link to="/dashboard" className="hover:text-blue-200">Dashboard</Link>
            <Link to="/stock-in" className="hover:text-blue-200">Stock In</Link>
            <Link to="/stock-out" className="hover:text-blue-200">Stock Out</Link>
            <Link to="/report" className="hover:text-blue-200">Report</Link>
            
            <div className="flex items-center space-x-2 ml-4">
              <span className="text-sm">Welcome, {user?.userName}</span>
              <button
                onClick={handleLogout}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm"
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;