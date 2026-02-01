import React, { useState } from 'react';
import Nav from './components/Nav';
import PhrasesPage from './pages/PhrasesPage';
import KanjiPage from './pages/KanjiPage';

const App = () => {
  const [currentPage, setCurrentPage] = useState('phrases');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <>
      <Nav 
        searchTerm={searchTerm} 
        onSearchChange={setSearchTerm}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
      {currentPage === 'phrases' ? (
        <PhrasesPage searchTerm={searchTerm} />
      ) : (
        <KanjiPage />
      )}
    </>
  );
};

export default App;