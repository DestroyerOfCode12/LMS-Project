import React, { useState } from 'react';
import { BookOpen, Users, BarChart4, BookCopy, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';
import UserMenu from './UserMenu';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  
  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    setIsMenuOpen(false);
  };
  
  return (
    <motion.header 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <motion.div 
            className="flex items-center space-x-3"
            whileHover={{ scale: 1.05 }}
          >
            <BookOpen size={32} className="text-amber-300" />
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-amber-200 to-amber-400">
              LibraryManager
            </h1>
          </motion.div>
          
          <button 
            onClick={toggleMenu} 
            className="md:hidden rounded-full p-2 hover:bg-white/10 transition-colors duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          
          <nav className="hidden md:flex space-x-2">
            {['dashboard', 'books', 'borrowers', 'transactions'].map((tab) => (
              <NavButton
                key={tab}
                icon={
                  tab === 'dashboard' ? <BarChart4 size={18} /> :
                  tab === 'books' ? <BookCopy size={18} /> :
                  tab === 'borrowers' ? <Users size={18} /> :
                  <RefreshCw size={18} />
                }
                label={tab.charAt(0).toUpperCase() + tab.slice(1)}
                isActive={activeTab === tab}
                onClick={() => handleTabClick(tab)}
              />
            ))}
          </nav>
        </div>
        
        {/* User Menu - Desktop */}
        <div className="hidden md:block">
          <UserMenu />
        </div>
        
        {isMenuOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 md:hidden flex flex-col space-y-2 pb-3"
          >
            {['dashboard', 'books', 'borrowers', 'transactions'].map((tab) => (
              <MobileNavButton
                key={tab}
                icon={
                  tab === 'dashboard' ? <BarChart4 size={18} /> :
                  tab === 'books' ? <BookCopy size={18} /> :
                  tab === 'borrowers' ? <Users size={18} /> :
                  <RefreshCw size={18} />
                }
                label={tab.charAt(0).toUpperCase() + tab.slice(1)}
                isActive={activeTab === tab}
                onClick={() => handleTabClick(tab)}
              />
            ))}
          </motion.nav>
        )}
        
        {/* User Menu - Mobile */}
        {isMenuOpen && (
          <div className="mt-4 pt-4 border-t border-white/20 md:hidden">
            <UserMenu />
          </div>
        )}
      </div>
    </motion.header>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, isActive, onClick }) => (
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-colors duration-200 ${
      isActive 
        ? 'bg-white text-indigo-600 font-medium shadow-md' 
        : 'text-white hover:bg-white/10'
    }`}
  >
    {icon}
    <span>{label}</span>
  </motion.button>
);

const MobileNavButton: React.FC<NavButtonProps> = ({ icon, label, isActive, onClick }) => (
  <motion.button
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`flex items-center space-x-2 px-4 py-3 rounded-full transition-colors duration-200 ${
      isActive 
        ? 'bg-white text-indigo-600 font-medium' 
        : 'text-white hover:bg-white/10'
    }`}
  >
    {icon}
    <span>{label}</span>
  </motion.button>
);

export default Header;