import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import { stockAPI } from '../services/api';
import jsPDF from 'jspdf';

const Report = () => {
  const [reportData, setReportData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReportData();
  }, []);

  const fetchReportData = async () => {
    try {
      const response = await stockAPI.getReport();
      setReportData(response.data);
    } catch (error) {
      console.error('Error fetching report data:', error);
      setError('Failed to fetch report data');
    } finally {
      setLoading(false);
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Header
    doc.setFontSize(20);
    doc.text('DAB Enterprise LTD', 105, 20, { align: 'center' });
    doc.setFontSize(16);
    doc.text('Store Management System', 105, 30, { align: 'center' });
    doc.setFontSize(14);
    doc.text('Daily Stock Status Report', 105, 40, { align: 'center' });
    
    // Date
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 20, 50);
    
    // Table Headers
    doc.setFontSize(12);
    doc.text('Item Name', 20, 70);
    doc.text('Total Received', 70, 70);
    doc.text('Total Issued', 120, 70);
    doc.text('Remaining', 170, 70);
    
    // Draw line under headers
    doc.line(20, 72, 190, 72);
    
    let yPosition = 80;
    
    // Table Data
    reportData.forEach((item) => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      
      doc.setFontSize(10);
      doc.text(item.ItemName || '', 20, yPosition);
      doc.text((item.TotalQuantityReceived || 0).toString(), 70, yPosition);
      doc.text((item.TotalQuantityIssued || 0).toString(), 120, yPosition);
      doc.text((item.RemainingQuantity || 0).toString(), 170, yPosition);
      
      yPosition += 10;
    });
    
    // Footer
    doc.setFontSize(8);
    doc.text('DAB Enterprise LTD - Building Tools & Construction Materials', 105, 290, { align: 'center' });
    doc.text('Kigali City, Rwanda', 105, 295, { align: 'center' });
    
    // Save PDF
    doc.save(`Stock_Report_${new Date().toISOString().split('T')[0]}.pdf`);
  };

  const getTotalStats = () => {
    return reportData.reduce((acc, item) => ({
      totalReceived: acc.totalReceived + (item.TotalQuantityReceived || 0),
      totalIssued: acc.totalIssued + (item.TotalQuantityIssued || 0),
      totalRemaining: acc.totalRemaining + (item.RemainingQuantity || 0)
    }), { totalReceived: 0, totalIssued: 0, totalRemaining: 0 });
  };

  const getStockStatus = (remaining) => {
    if (remaining <= 0) return { text: 'Out of Stock', class: 'bg-red-100 text-red-800' };
    if (remaining < 10) return { text: 'Low Stock', class: 'bg-orange-100 text-orange-800' };
    if (remaining < 50) return { text: 'Medium Stock', class: 'bg-yellow-100 text-yellow-800' };
    return { text: 'Good Stock', class: 'bg-green-100 text-green-800' };
  };

  if (loading) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">Loading report data...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-red-600">{error}</div>
        </div>
      </div>
    );
  }

  const stats = getTotalStats();

  return (
    <div>
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Daily Stock Status Report</h1>
          <button
            onClick={generatePDF}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded flex items-center"
          >
            📄 Download PDF
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-blue-100 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">Total Items Received</h3>
            <p className="text-3xl font-bold text-blue-600">{stats.totalReceived}</p>
          </div>
          
          <div className="bg-red-100 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-red-800 mb-2">Total Items Issued</h3>
            <p className="text-3xl font-bold text-red-600">{stats.totalIssued}</p>
          </div>
          
          <div className="bg-green-100 p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Total Remaining Stock</h3>
            <p className="text-3xl font-bold text-green-600">{stats.totalRemaining}</p>
          </div>
        </div>

        {/* Report Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b bg-gray-50">
            <h2 className="text-xl font-semibold">Comprehensive Stock Status</h2>
            <p className="text-sm text-gray-600 mt-1">
              Generated on: {new Date().toLocaleString()}
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Item Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Quantity Received
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Total Quantity Issued
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Remaining Quantity
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reportData.map((item, index) => {
                  const status = getStockStatus(item.RemainingQuantity || 0);
                  return (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {item.ItemName || 'Unknown Item'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {item.TotalQuantityReceived || 0}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {item.TotalQuantityIssued || 0}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {item.RemainingQuantity || 0}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${status.class}`}>
                          {status.text}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            
            {reportData.length === 0 && (
              <div className="p-6 text-center text-gray-500">
                No data available for the report
              </div>
            )}
          </div>
          
          <div className="px-6 py-4 bg-gray-50 border-t">
            <div className="text-sm text-gray-600">
              <p><strong>DAB Enterprise LTD</strong></p>
              <p>Building Tools & Construction Materials</p>
              <p>Kigali City, Rwanda</p>
              <p className="mt-2">
                Report includes all items with their current stock levels. 
                Items with low stock (less than 10 units) require immediate attention.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;