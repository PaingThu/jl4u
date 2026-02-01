import React from 'react';
import { Search } from 'lucide-react';

const Nav = ({ searchTerm, onSearchChange, currentPage, onPageChange }) => {
  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex justify-between items-center gap-6">
        {/* Logo */}
        <div 
          className="shrink-0 cursor-pointer"
          onClick={() => onPageChange('phrases')}
        >
          <h1 className="text-2xl md:text-3xl font-bold text-blue-600">JL4U</h1>
        </div>

        {/* Navigation Links */}
        <div className="flex items-center gap-6">
          <button
            onClick={() => onPageChange('phrases')}
            className={`font-semibold transition-colors ${
              currentPage === 'phrases'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-700 hover:text-blue-600'
            }`}
          >
            Phrases
          </button>
          <button
            onClick={() => onPageChange('kanji')}
            className={`font-semibold transition-colors ${
              currentPage === 'kanji'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-slate-700 hover:text-blue-600'
            }`}
          >
            Kanji
          </button>
        </div>

        {/* Search Bar - Only show on phrases page */}
        {currentPage === 'phrases' && (
          <div className="flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search phrases..."
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className="w-full px-4 py-2 pl-10 pr-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Nav;
