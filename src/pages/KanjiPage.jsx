import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronUp, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { kanjiData } from '../data/kanjiData';

const KanjiPage = () => {
  const [selectedLevel, setSelectedLevel] = useState('N5');
  const [expandedIds, setExpandedIds] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 10;
  const currentKanji = kanjiData[selectedLevel];

  const filteredKanji = useMemo(() => {
    if (!searchTerm.trim()) {
      return currentKanji;
    }
    const lowerSearchTerm = searchTerm.toLowerCase();
    return currentKanji.filter(kanji =>
      kanji.kanji.includes(searchTerm) ||
      kanji.meaning.toLowerCase().includes(lowerSearchTerm) ||
      (kanji.kunYomi && kanji.kunYomi.toLowerCase().includes(lowerSearchTerm)) ||
      (kanji.onYomi && kanji.onYomi.toLowerCase().includes(lowerSearchTerm)) ||
      kanji.examples.some(ex => ex.word.includes(searchTerm) || ex.meaning.toLowerCase().includes(lowerSearchTerm))
    );
  }, [searchTerm, currentKanji]);

  // Pagination calculations
  const totalPages = Math.ceil(filteredKanji.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const displayedKanji = filteredKanji.slice(startIndex, endIndex);

  // Reset to page 1 when level or search changes
  const handleLevelChange = (level) => {
    setSelectedLevel(level);
    setExpandedIds([]);
    setCurrentPage(1);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const toggleKanji = (id) => {
    if (expandedIds.includes(id)) {
      setExpandedIds(expandedIds.filter(item => item !== id));
    } else {
      setExpandedIds([...expandedIds, id]);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            JLPT Kanji Study
          </h1>
          <p className="text-slate-600 text-lg">
            Master kanji characters organized by JLPT proficiency levels
          </p>
        </div>

        {/* Level Selector */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
          <label className="block text-sm font-semibold text-slate-700 mb-4">
            Select JLPT Level
          </label>
          <div className="flex flex-wrap gap-3 mb-6">
            {['N5', 'N4', 'N3', 'N2', 'N1'].map(level => (
              <button
                key={level}
                onClick={() => handleLevelChange(level)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                  selectedLevel === level
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {level}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="border-t border-slate-200 pt-6">
            <label className="block text-sm font-semibold text-slate-700 mb-3">
              Search Kanji
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by kanji, meaning, or reading..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="w-full px-4 py-2 pl-10 pr-4 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
              <Search size={18} className="absolute left-3 top-2.5 text-slate-400" />
            </div>
          </div>
        </div>

        {/* Kanji Grid */}
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">
              {searchTerm ? `Search Results (${filteredKanji.length})` : `${selectedLevel} Kanji (${filteredKanji.length})`}
            </h2>
            {filteredKanji.length > 0 && (
              <div className="text-sm text-slate-600 font-medium">
                Page {currentPage} of {totalPages}
              </div>
            )}
          </div>

          <div className="space-y-4">
            {displayedKanji.length > 0 ? (
              displayedKanji.map(kanji => {
                const isExpanded = expandedIds.includes(kanji.id);
                return (
                  <div
                    key={kanji.id}
                    className={`bg-white rounded-xl border transition-all duration-300 ${
                      isExpanded
                        ? 'border-blue-200 shadow-md'
                        : 'border-slate-200 shadow-sm hover:border-slate-300'
                    }`}
                  >
                    <div
                      className="p-5 cursor-pointer flex justify-between items-start gap-4"
                      onClick={() => toggleKanji(kanji.id)}
                    >
                      <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-4">
                          <div className="text-5xl font-bold text-blue-600">
                            {kanji.kanji}
                          </div>
                          <div>
                            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                              Strokes: {kanji.strokes}
                            </div>
                            <div className="text-lg font-semibold text-slate-800 mt-1">
                              {kanji.meaning}
                            </div>
                            {kanji.kunYomi && kanji.onYomi ? (
                              <div className="text-sm text-slate-600 mt-2 space-y-1">
                                <div>
                                  <span className="font-semibold text-slate-700">訓読み (Kun'yomi): </span>
                                  <span className="text-slate-600">{kanji.kunYomi}</span>
                                </div>
                                <div>
                                  <span className="font-semibold text-slate-700">音読み (On'yomi): </span>
                                  <span className="text-slate-600">{kanji.onYomi}</span>
                                </div>
                              </div>
                            ) : (
                              <div className="text-sm text-slate-600 mt-1">
                                {kanji.hiragana}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      <div className={`p-1 rounded-full transition-colors ${
                        isExpanded ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'
                      }`}>
                        {isExpanded ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-0 border-t border-slate-50">
                        <div className="mt-4">
                          <h4 className="text-sm font-semibold text-slate-700 mb-3 uppercase tracking-wide">
                            Example Words
                          </h4>
                          <div className="space-y-3">
                            {kanji.examples.map((example, idx) => (
                              <div
                                key={idx}
                                className="bg-slate-50 p-4 rounded-lg border border-slate-100"
                              >
                                <div className="text-lg font-bold text-slate-800 mb-1">
                                  {example.word}
                                </div>
                                <div className="text-sm text-slate-600 mb-2">
                                  <span className="font-mono">{example.reading}</span>
                                </div>
                                <div className="text-sm text-slate-700">
                                  {example.meaning}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="col-span-full bg-white rounded-xl border border-slate-200 p-8 text-center">
                <p className="text-slate-500 text-lg">No kanji found matching "{searchTerm}"</p>
              </div>
            )}
          </div>

          {/* Pagination Controls */}
          {filteredKanji.length > ITEMS_PER_PAGE && (
            <div className="mt-8 flex justify-between items-center gap-4 bg-white rounded-xl border border-slate-200 p-6">
              <button
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:hover:bg-slate-100"
              >
                <ChevronLeft size={20} />
                Previous
              </button>

              <div className="flex flex-wrap gap-2 justify-center">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`px-3 py-2 rounded-lg font-semibold transition-all ${
                      currentPage === page
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-slate-100 text-slate-700 hover:bg-slate-200 disabled:hover:bg-slate-100"
              >
                Next
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-slate-400 text-sm pb-8">
          <p>Japanese Language Learner Tool</p>
          <p className="mt-1 italic">Learn kanji systematically by JLPT level</p>
        </footer>
      </div>
    </div>
  );
};

export default KanjiPage;
