import React, { useState } from 'react';
import { useLibrary } from '../../context/LibraryContext';
import StatCard from './StatCard';
import RecentActivities from './RecentActivities';
import OverdueBooks from './OverdueBooks';
import GenreDistribution from './GenreDistribution';
import BorrowerStats from './BorrowerStats';
import {
  BookOpen,
  Users,
  ClockIcon,
  BookX,
  BarChart,
  ChevronDown,
  ChevronUp,
  BookCheck
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { books, borrowers, transactions } = useLibrary();
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  
  // Calculate statistics
  const totalBooks = books.length;
  const availableBooks = books.filter(book => book.status === 'available').length;
  const borrowedBooks = books.filter(book => book.status === 'borrowed').length;
  const overdueBooks = books.filter(book => book.status === 'overdue').length;
  const totalBorrowers = borrowers.length;
  const activeBorrowers = borrowers.filter(borrower => borrower.borrowedBooks.length > 0).length;

  // Get genre distribution
  const genreDistribution = books.reduce((acc, book) => {
    acc[book.genre] = (acc[book.genre] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  // Get borrower activity stats
  const borrowerActivity = borrowers.map(borrower => ({
    name: borrower.name,
    activeBooks: borrower.borrowedBooks.length,
    totalTransactions: transactions.filter(t => t.borrowerId === borrower.id).length
  })).sort((a, b) => b.activeBooks - a.activeBooks);

  // Get recent transactions (last 10)
  const recentTransactions = [...transactions]
    .sort((a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime())
    .slice(0, 10);
  
  // Get overdue books
  const overdueBooksList = books.filter(book => book.status === 'overdue');

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <p className="text-gray-600">Library overview and statistics</p>
      </div>
      
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
        <StatCard 
          title="Total Books" 
          value={totalBooks.toString()} 
          icon={<BookOpen size={20} className="text-blue-600" />} 
          bgColor="bg-blue-50"
          onClick={() => toggleSection('books')}
          isExpanded={expandedSection === 'books'}
        />
        
        <StatCard 
          title="Available Books" 
          value={availableBooks.toString()} 
          icon={<BookCheck size={20} className="text-green-600" />} 
          bgColor="bg-green-50"
          onClick={() => toggleSection('available')}
          isExpanded={expandedSection === 'available'}
        />
        
        <StatCard 
          title="Borrowed Books" 
          value={borrowedBooks.toString()} 
          icon={<ClockIcon size={20} className="text-amber-600" />} 
          bgColor="bg-amber-50"
          onClick={() => toggleSection('borrowed')}
          isExpanded={expandedSection === 'borrowed'}
        />
        
        <StatCard 
          title="Overdue Books" 
          value={overdueBooks.toString()} 
          icon={<BookX size={20} className="text-red-600" />} 
          bgColor="bg-red-50"
          onClick={() => toggleSection('overdue')}
          isExpanded={expandedSection === 'overdue'}
        />
        
        <StatCard 
          title="Total Borrowers" 
          value={totalBorrowers.toString()} 
          icon={<Users size={20} className="text-indigo-600" />} 
          bgColor="bg-indigo-50"
          onClick={() => toggleSection('borrowers')}
          isExpanded={expandedSection === 'borrowers'}
        />
        
        <StatCard 
          title="Active Borrowers" 
          value={activeBorrowers.toString()} 
          icon={<BarChart size={20} className="text-purple-600" />} 
          bgColor="bg-purple-50"
          onClick={() => toggleSection('active-borrowers')}
          isExpanded={expandedSection === 'active-borrowers'}
        />
      </div>

      {/* Expanded Sections */}
      {expandedSection === 'books' && (
        <div className="mb-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Book Distribution by Genre</h3>
          <GenreDistribution distribution={genreDistribution} />
        </div>
      )}

      {expandedSection === 'borrowers' && (
        <div className="mb-8 bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-medium text-gray-800 mb-4">Borrower Statistics</h3>
          <BorrowerStats borrowerActivity={borrowerActivity} />
        </div>
      )}
      
      {/* Main Dashboard Content - Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activities */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-800">Recent Activities</h3>
            <button 
              onClick={() => toggleSection('activities')}
              className="text-gray-400 hover:text-gray-600"
            >
              {expandedSection === 'activities' ? (
                <ChevronUp size={20} />
              ) : (
                <ChevronDown size={20} />
              )}
            </button>
          </div>
          <RecentActivities 
            transactions={recentTransactions} 
            expanded={expandedSection === 'activities'}
          />
        </div>
        
        {/* Overdue Books */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-5 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-medium text-gray-800">Overdue Books</h3>
            <button 
              onClick={() => toggleSection('overdue-list')}
              className="text-gray-400 hover:text-gray-600"
            >
              {expandedSection === 'overdue-list' ? (
                <ChevronUp size={20} />
              ) : (
                <ChevronDown size={20} />
              )}
            </button>
          </div>
          <OverdueBooks 
            books={overdueBooksList} 
            expanded={expandedSection === 'overdue-list'}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;