import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { stockAPI } from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalStockIn: 0,
    totalStockOut: 0,
    recentTransactions: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [stockInRes, stockOutRes] = await Promise.all([
        stockAPI.getStockIn(),
        stockAPI.getStockOut()
      ]);

      const recentTransactions = [
        ...stockInRes.data.slice(0, 5).map(item => ({ ...item, type: 'in' })),
        ...stockOutRes.data.slice(0, 5).map(item => ({ ...item, type: 'out' }))
      ].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 10);

      setStats({
        totalStockIn: stockInRes.data.length,
        totalStockOut: stockOutRes.data.length,
        recentTransactions
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Total Stock In Records</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.totalStockIn}</p>
          </div>
          
          <div className="bg-red-100 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Total Stock Out Records</h3>
            <p className="text-3xl font-bold text-red-600">{stats.totalStockOut}</p>
          </div>
          
          <div className="bg-green-100 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Recent Transactions</h3>
            <p className="text-3xl font-bold text-green-600">{stats.recentTransactions.length}</p>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">Recent Transactions</h2>
          </div>
          <div className="p-6">
            {stats.recentTransactions.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full table-auto">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-2 text-left">Item Name</th>
                      <th className="px-4 py-2 text-left">Type</th>
                      <th className="px-4 py-2 text-left">Quantity</th>
                      <th className="px-4 py-2 text-left">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.recentTransactions.map((transaction, index) => (
                      <tr key={index} className="border-b">
                        <td className="px-4 py-2">{transaction.ItemName}</td>
                        <td className="px-4 py-2">
                          <span className={`px-2 py-1 rounded text-sm ${
                            transaction.type === 'in' 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-red-100 text-red-800'
                          }`}>
                            {transaction.type === 'in' ? 'Stock In' : 'Stock Out'}
                          </span>
                        </td>
                        <td className="px-4 py-2">
                          {transaction.type === 'in' ? transaction.QuantityIn : transaction.QuantityOut}
                        </td>
                        <td className="px-4 py-2">
                          {new Date(transaction.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 text-center">No recent transactions</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;