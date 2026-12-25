import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const LegalModal: React.FC = () => {
  const { legalModal, setLegalModal } = useStore();
  if (!legalModal) return null;

  const isPrivacy = legalModal === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#120A33]/55 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => setLegalModal(null)}
      role="dialog"
      aria-modal="true"
      aria-label={isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden max-h-[80vh] flex flex-col animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E6E0EC] flex items-center justify-between">
          <h2 className="font-display text-xl text-[#1A1046]">
            {isPrivacy ? 'Privacy Policy (Placeholder)' : 'Terms & Conditions (Placeholder)'}
          </h2>
          <button
            type="button"
            onClick={() => setLegalModal(null)}
            className="p-2 rounded-full hover:bg-[#F3EFF7] cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4 text-sm text-[#4B425C] leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                This website stores saved favourite colours, enquiry shortlists, and Virtual Room Colour Visualizer designs locally in your browser via <code>localStorage</code> so you can revisit them anytime.
              </p>
              <p>
                When you use the enquiry form, details remain in your browser session until an official backend email or CRM endpoint is configured by OVIRA PAINTS.
              </p>
              <p className="text-xs text-[#5E556F]">
                Placeholder policy text — replace with official legal counsel-reviewed privacy documentation before commercial launch.
              </p>
            </>
          ) : (
            <>
              <p>
                Digital paint swatches and Virtual Room Colour Visualizer previews are indicative representations only. Actual paint appearance varies with surface texture, primer coat, and ambient lighting.
              </p>
              <p>
                Product names, pack sizes, technical data entries, and dealer listings displayed on this site are structured placeholders until official OVIRA PAINTS documentation is supplied.
              </p>
              <p className="text-xs text-[#5E556F]">
                Placeholder terms text — replace with official legal terms prior to production launch.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
