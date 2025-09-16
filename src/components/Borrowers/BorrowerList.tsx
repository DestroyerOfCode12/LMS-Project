import React, { useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import { Search, Plus, Upload } from 'lucide-react';
import BorrowerCard from './BorrowerCard';
import AddBorrowerForm from './AddBorrowerForm';
import ImportModal from '../ImportModal';

const BorrowerList: React.FC = () => {
  const { borrowers, fetchBorrowers } = useLibrary();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showImport, setShowImport] = useState(false);
  
  // Filter borrowers based on search term
  const filteredBorrowers = borrowers.filter(borrower => {
    const searchTermLower = searchTerm.toLowerCase();
    return (
      borrower.name.toLowerCase().includes(searchTermLower) ||
      borrower.email.toLowerCase().includes(searchTermLower) ||
      borrower.phone.toLowerCase().includes(searchTermLower)
    );
  });
  
  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Borrowers</h2>
          <p className="text-gray-600">Manage library members</p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-2">
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-150"
          >
            <Plus size={18} className="mr-2" />
            Add Borrower
          </button>

          <button
            onClick={() => setShowImport(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <Upload size={18} className="mr-2" />
            Import
          </button>
        </div>
      </div>
      
      {/* Search */}
      <div className="mb-6 bg-white p-4 rounded-lg shadow-sm">
        <div className="flex items-center border rounded-md px-3 py-2 bg-white">
          <Search size={18} className="text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search borrowers by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full focus:outline-none"
          />
        </div>
      </div>
      
      {/* Display number of borrowers found */}
      <div className="mb-4 text-sm text-gray-600">
        {filteredBorrowers.length} {filteredBorrowers.length === 1 ? 'borrower' : 'borrowers'} found
      </div>
      
      {/* Borrower Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBorrowers.map(borrower => (
          <BorrowerCard key={borrower.id} borrower={borrower} />
        ))}
        
        {filteredBorrowers.length === 0 && (
          <div className="col-span-full py-12 text-center text-gray-500">
            No borrowers found matching your criteria
          </div>
        )}
      </div>
      
      {/* Add Borrower Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-10 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-800">Add New Borrower</h3>
            </div>
            
            <AddBorrowerForm onClose={() => setShowAddForm(false)} />
          </div>
        </div>
      )}

      {/* Import Modal */}
      {showImport && (
        <ImportModal
          type="borrowers"
          onClose={() => setShowImport(false)}
          onSuccess={() => {
            setShowImport(false);
            fetchBorrowers();
          }}
        />
      )}
    </div>
  );
};

export default BorrowerList;