import React, { useState, useMemo } from 'react';
import { Eye, EyeOff, ChevronDown, ChevronUp, BookOpen, Info, List } from 'lucide-react';
import { phrases } from '../data/phraseData';

const PhrasesPage = ({ searchTerm = '' }) => {
  const [expandedIds, setExpandedIds] = useState([]);
  const [globalShow, setGlobalShow] = useState(false);
  const [selectedPhraseId, setSelectedPhraseId] = useState(null);

  const filteredPhrases = useMemo(() => {
    if (!searchTerm.trim()) {
      return phrases;
    }
    const lowerSearchTerm = searchTerm.toLowerCase();
    return phrases.filter(phrase =>
      phrase.title.toLowerCase().includes(lowerSearchTerm) ||
      phrase.meaning.toLowerCase().includes(lowerSearchTerm) ||
      phrase.hiragana.includes(searchTerm) ||
      phrase.examples.some(ex => ex.english.toLowerCase().includes(lowerSearchTerm))
    );
  }, [searchTerm]);

  const displayPhrase = useMemo(() => {
    if (selectedPhraseId !== null) {
      return phrases.find(p => p.id === selectedPhraseId);
    }
    return null;
  }, [selectedPhraseId]);

  const toggleSentence = (id) => {
    if (expandedIds.includes(id)) {
      setExpandedIds(expandedIds.filter(item => item !== id));
    } else {
      setExpandedIds([...expandedIds, id]);
    }
  };

  const toggleAll = () => {
    if (globalShow && displayPhrase) {
      setExpandedIds([]);
    } else if (displayPhrase) {
      setExpandedIds(displayPhrase.examples.map(ex => ex.id));
    }
    setGlobalShow(!globalShow);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {displayPhrase ? (
          // Phrase Detail View
          <>
            {/* Header Section */}
            <header className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">
              <button
                onClick={() => {
                  setSelectedPhraseId(null);
                  setExpandedIds([]);
                }}
                className="mb-4 px-3 py-1 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition"
              >
                ← Back
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-lg text-white">
                  <BookOpen size={24} />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-800">
                  Understanding {displayPhrase.title}
                </h1>
              </div>
              
              <div className="space-y-4">
                <p className="text-lg leading-relaxed text-slate-700">
                  {displayPhrase.explanation}
                </p>
                
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <div className="flex items-center gap-2 mb-3 text-blue-700 font-semibold">
                    <Info size={18} />
                    <span>Breakdown</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {displayPhrase.breakdown.map((item, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                        <div className="text-xl font-bold mb-1 text-slate-800">{item.kanji}</div>
                        <div className="text-sm text-slate-500 mb-1">{item.kana} ({item.romaji})</div>
                        <div className="text-sm text-slate-600">{item.meaning}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </header>

            {/* Examples Section */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-2 text-slate-700 font-semibold">
                <List size={20} />
                <h2>Example Sentences</h2>
              </div>
              <button 
                onClick={toggleAll}
                className="flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-full transition-all text-sm font-medium shadow-sm"
              >
                {globalShow ? <EyeOff size={16} /> : <Eye size={16} />}
                {globalShow ? "Hide All Details" : "Show All Details"}
              </button>
            </div>

            <div className="space-y-4">
              {displayPhrase.examples.map((ex) => {
                const isExpanded = expandedIds.includes(ex.id);
                return (
                  <div 
                    key={ex.id} 
                    className={`bg-white rounded-xl border transition-all duration-300 ${
                      isExpanded ? 'border-blue-200 shadow-md' : 'border-slate-200 shadow-sm hover:border-slate-300'
                    }`}
                  >
                    <div 
                      className="p-5 cursor-pointer flex justify-between items-start gap-4"
                      onClick={() => toggleSentence(ex.id)}
                    >
                      <div className="space-y-2 flex-1">
                        <div className="text-xs font-bold uppercase tracking-wider text-blue-500">
                          {ex.id}. {ex.category}
                        </div>
                        <div className="text-xl font-bold text-slate-800 tracking-wide">
                          {ex.kanji}
                        </div>
                      </div>
                      <div className={`mt-1 p-1 rounded-full transition-colors ${isExpanded ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-400'}`}>
                        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>

                    {isExpanded && (
                      <div className="px-5 pb-5 pt-0 border-t border-slate-50 animate-in fade-in slide-in-from-top-2 duration-200">
                        <div className="space-y-4 mt-4">
                          <div>
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-tighter">Reading Support</span>
                            <p className="text-lg text-slate-700 leading-relaxed mt-1">
                              {ex.hiragana}
                            </p>
                          </div>

                          <div>
                            <span className="text-xs font-semibold text-slate-400 uppercase tracking-tighter">Romaji</span>
                            <p className="text-md font-mono text-slate-600 mt-1 italic">
                              {ex.romaji}
                            </p>
                          </div>

                          <div className="bg-blue-50/50 p-3 rounded-lg border border-blue-100/50">
                            <span className="text-xs font-semibold text-blue-400 uppercase tracking-tighter">Translation</span>
                            <p className="text-md text-slate-800 font-medium mt-1">
                              {ex.english}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Footer */}
            <footer className="mt-12 text-center text-slate-400 text-sm pb-8">
              <p>Japanese Language Learner Tool</p>
              <p className="mt-1 italic">Focus on Kanji first, then check details to confirm.</p>
            </footer>
          </>
        ) : (
          // Phrases List View
          <>
            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              {searchTerm ? `Search Results (${filteredPhrases.length})` : 'All Phrases'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {filteredPhrases.length > 0 ? (
                filteredPhrases.map(phrase => (
                  <div
                    key={phrase.id}
                    onClick={() => setSelectedPhraseId(phrase.id)}
                    className="bg-white rounded-xl border border-slate-200 p-6 cursor-pointer hover:border-blue-300 hover:shadow-md transition-all"
                  >
                    <div className="text-blue-600 font-semibold mb-2 text-sm">Japanese Phrase</div>
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{phrase.title}</h3>
                    <p className="text-slate-600 text-sm mb-3">{phrase.hiragana}</p>
                    <p className="text-slate-500 italic text-sm">{phrase.meaning}</p>
                    <div className="mt-4 text-xs text-slate-400">
                      {phrase.examples.length} example{phrase.examples.length !== 1 ? 's' : ''}
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-full bg-white rounded-xl border border-slate-200 p-8 text-center">
                  <p className="text-slate-500 text-lg">No phrases found matching "{searchTerm}"</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PhrasesPage;
