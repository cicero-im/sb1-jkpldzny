import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Bell, Settings } from 'lucide-react';

const CiceroDashboard = () => {
  const navigate = useNavigate();

  const recentDocuments = [
    { id: 1, title: 'Legal Brief - Smith vs. Johnson', date: '2025-03-19' },
    { id: 2, title: 'Contract Review - Tech Merger', date: '2025-03-18' },
    { id: 3, title: 'Patent Application Draft', date: '2025-03-17' },
  ];

  return (
    <div className="min-h-screen bg-[#F9F7F4]">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-playfair font-bold text-[#9D0208]">Cicero</h1>
            <div className="flex items-center space-x-4">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Bell className="w-6 h-6 text-gray-600" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Settings className="w-6 h-6 text-gray-600" />
              </button>
              <div className="w-10 h-10 bg-[#9D0208] rounded-full"></div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-playfair font-semibold">My Documents</h2>
          <button
            onClick={() => navigate('/editor')}
            className="flex items-center px-4 py-2 bg-[#9D0208] text-white rounded-md hover:bg-[#7d0206] transition-colors"
          >
            <Plus className="w-5 h-5 mr-2" />
            New Document
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {recentDocuments.map((doc) => (
            <div
              key={doc.id}
              onClick={() => navigate('/editor')}
              className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center">
                <FileText className="w-6 h-6 text-[#9D0208] mr-4" />
                <div>
                  <h3 className="font-playfair font-medium text-lg">{doc.title}</h3>
                  <p className="text-sm text-gray-500">Last edited: {doc.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default CiceroDashboard;