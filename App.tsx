
import React, { useState } from 'react';
import { PAGES } from './constants/content';
import NarrativeIllustration from './components/NarrativeIllustration';
import SmartText from './components/SmartText';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(0);

  const nextPage = () => {
    if (currentPage < PAGES.length - 1) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const activePage = PAGES[currentPage];

  return (
    <div className="min-h-screen bg-[#0F172A] flex flex-col items-center pb-12">
      {/* Container for mobile flow */}
      <div className="w-full max-w-[480px] px-4 pt-6 flex flex-col animate-fadeIn">
        
        {/* Title only on start page */}
        {currentPage === 0 && activePage.title && (
          <h1 className="text-white text-2xl font-bold text-center mb-6 leading-tight">
            {activePage.title}
          </h1>
        )}

        {/* Cinematic Illustration (16:9) */}
        <NarrativeIllustration 
          pageId={activePage.id}
          model={activePage.narrativeModel}
          scenario={activePage.illustrationScenario}
        />

        {/* Content Card with Inline Buttons */}
        <div className="glass-card rounded-[28px] p-6 shadow-2xl relative">
          <div className="relative">
            <SmartText 
              text={activePage.text}
              highlightIndices={activePage.highlightIndices}
              colorIndices={activePage.colorIndices}
            />

            {/* Navigation Buttons - Attached to the end of the text */}
            <div className="mt-8 flex flex-col gap-3">
              <button
                onClick={nextPage}
                disabled={currentPage === PAGES.length - 1}
                className="w-full h-[58px] rounded-[20px] bg-gradient-to-r from-[#22D3EE] to-[#8B5CF6] text-white text-lg font-bold shadow-lg shadow-cyan-500/20 active:scale-95 transition-all flex items-center justify-center gap-2"
              >
                {currentPage === PAGES.length - 1 ? "پایان دوره" : "بزن بریم (ادامه)"}
                <span className="text-xl">←</span>
              </button>
              
              {currentPage > 0 && (
                <button
                  onClick={prevPage}
                  className="w-full h-[48px] rounded-[20px] bg-white/5 border border-white/10 text-gray-400 font-medium transition-all active:scale-95 text-sm"
                >
                  بازگشت به عقب
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;
