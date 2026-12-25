import React, { useEffect, useState } from 'react';
import { ArrowUp, Check } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const FloatingUtilities: React.FC = () => {
  const { toast } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed top-20 right-4 sm:right-6 z-50 bg-[#1A1046] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-md shadow-xl flex items-center gap-2 animate-fade-up"
        >
          <Check className="w-4 h-4 text-[#E9007E] shrink-0" />
          <span>{toast.text}</span>
        </div>
      )}

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-5 right-5 z-20 w-10 h-10 rounded-full bg-white border border-[#D8CFE3] text-[#1A1046] shadow-lg hover:bg-[#1A1046] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </>
  );
};
