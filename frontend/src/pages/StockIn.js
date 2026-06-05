import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { stockAPI } from '../services/api';

const StockIn = () => {
  const [records, setRecords] = useState([]);
  const [formData, setFormData] = useState({
    ItemName: '',
    Description: '',
    QuantityIn: '',
    TotalQuantityIn: '',
    SupplierName: '',
    StockInDate: ''
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const predefinedItems = [
    'Steel bars', 'Wheelbarrows', 'Ceramic tiles', 'Cement',
    'Painting brush', 'Color Paint', 'Masonry nails', 'Iron sheets'
  ];

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const response = await stockAPI.getStockIn();
      setRecords(response.data);
    } catch (error) {
      console.error('Error fetching records:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await stockAPI.updateStockIn(editingId, formData);
      } else {
        await stockAPI.addStockIn(formData);
      }
      fetchRecords();
      resetForm();
    } catch (error) {
      console.error('Error saving record:', error);
    }
  };

  const handleEdit = (record) => {
    setFormData({
      ItemName: record.ItemName,
      Description: record.Description,
      QuantityIn: record.QuantityIn,
      TotalQuantityIn: record.TotalQuantityIn,
      SupplierName: record.SupplierName,
      StockInDate: record.StockInDate
    });
    setEditingId(record.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await stockAPI.deleteStockIn(id);
        fetchRecords();
      } catch (error) {
        console.error('Error deleting record:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      ItemName: '',
      Description: '',
      QuantityIn: '',
      TotalQuantityIn: '',
      SupplierName: '',
      StockInDate: ''
    });
    setEditingId(null);
    setShowForm(false);
  };

  const filteredRecords = records.filter(record =>
    record.ItemName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.SupplierName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Stock In Management</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            {showForm ? 'Cancel' : 'Add New Record'}
          </button>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Search by item name or supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Form */}
        {showForm && (
          <div className="bg-white p-6 rounded-lg shadow-md mb-6">
            <h2 className="text-xl font-semibold mb-4">
              {editingId ? 'Edit Stock In Record' : 'Add New Stock In Record'}
            </h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Item Name</label>
                <select
                  name="ItemName"
                  value={formData.ItemName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  required
                >
                  <option value="">Select Item</option>
                  {predefinedItems.map(item => (
                    <option key={item} value={item}>{item}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Supplier Name</label>
                <input
                  type="text"
                  name="SupplierName"
                  value={formData.SupplierName}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-medium mb-1">Description</label>
                <textarea
                  name="Description"
                  value={formData.Description}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  rows="3"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Quantity In</label>
                <input
                  type="number"
                  name="QuantityIn"
                  value={formData.QuantityIn}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Total Quantity In</label>
                <input
                  type="number"
                  name="TotalQuantityIn"
                  value={formData.TotalQuantityIn}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-1">Stock In Date</label>
                <input
                  type="date"
                  name="StockInDate"
                  value={formData.StockInDate}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded mr-2"
                >
                  {editingId ? 'Update' : 'Add'} Record
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Records Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h2 className="text-xl font-semibold">Stock In Records</h2>
          </div>
          
          {loading ? (
            <div className="p-6 text-center">Loading...</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Item</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Supplier</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td className="px-4 py-4">
                        <div>
                          <div className="font-medium">{record.ItemName}</div>
                          <div className="text-sm text-gray-500">{record.Description}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">{record.SupplierName}</td>
                      <td className="px-4 py-4">
                        <div className="text-sm">
                          <div>In: {record.QuantityIn}</div>
                          <div className="text-gray-500">Total: {record.TotalQuantityIn}</div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        {new Date(record.StockInDate).toLocaleDateString()}
                      </td>
                      <td className="px-4 py-4">
                        <button
                          onClick={() => handleEdit(record)}
                          className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm mr-2"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(record.id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredRecords.length === 0 && (
                <div className="p-6 text-center text-gray-500">
                  No stock in records found
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StockIn;