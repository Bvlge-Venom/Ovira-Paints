import React from 'react';
import { Heart, Scale, Copy } from 'lucide-react';
import { ColourShade } from '../data/colours';
import { useStore } from '../context/StoreContext';
import { getTextColorForBg } from '../utils/color';

interface ColourSwatchCardProps {
  shade: ColourShade;
  compact?: boolean;
}

export const ColourSwatchCard: React.FC<ColourSwatchCardProps> = ({
  shade,
  compact = false,
}) => {
  const {
    navigate,
    isFavouriteShade,
    toggleFavouriteShade,
    compareShadeIds,
    toggleCompareShade,
    showToast,
  } = useStore();

  const fav = isFavouriteShade(shade.id);
  const comparing = compareShadeIds.includes(shade.id);
  const iconColor = getTextColorForBg(shade.hex);

  const handleCopyHex = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(shade.hex).then(
      () => showToast(`Copied ${shade.hex} (${shade.code})`),
      () => showToast(`${shade.hex}`),
    );
  };

  return (
    <div className="group flex flex-col bg-white rounded-lg overflow-hidden border border-[#EAE4EF] hover:border-[#C9BBD6] hover:shadow-md hover:-translate-y-0.5 transition-all duration-200">
      {/* Interactive Swatch Canvas */}
      <button
        type="button"
        onClick={() => navigate(`/colours/${shade.id}`)}
        className={`relative w-full text-left cursor-pointer ${
          compact ? 'h-28' : 'h-36 sm:h-40'
        }`}
        style={{ backgroundColor: shade.hex }}
        aria-label={`View details for ${shade.name} (${shade.code})`}
      >
        <div
          className="absolute top-2.5 right-2.5 flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-within:opacity-100 transition-opacity"
          style={{ color: iconColor }}
        >
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              toggleFavouriteShade(shade.id, shade.name);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                toggleFavouriteShade(shade.id, shade.name);
              }
            }}
            className={`p-1.5 rounded-full backdrop-blur-sm transition-colors ${
              fav
                ? 'bg-[#D6007B] text-white'
                : 'bg-black/10 hover:bg-black/20'
            }`}
            title={fav ? 'Remove from favourites' : 'Save favourite'}
            aria-label={fav ? 'Remove from favourites' : 'Save favourite'}
          >
            <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
          </span>
          <span
            role="button"
            tabIndex={0}
            onClick={(e) => {
              e.stopPropagation();
              toggleCompareShade(shade.id);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                e.stopPropagation();
                toggleCompareShade(shade.id);
              }
            }}
            className={`p-1.5 rounded-full backdrop-blur-sm transition-colors ${
              comparing
                ? 'bg-[#1A1046] text-white'
                : 'bg-black/10 hover:bg-black/20'
            }`}
            title={comparing ? 'Remove from comparison' : 'Compare shade'}
            aria-label={comparing ? 'Remove from comparison' : 'Compare shade'}
          >
            <Scale className="w-3.5 h-3.5" />
          </span>
        </div>

        {/* Always-visible saved indicator if favourited on desktop */}
        {fav && (
          <span
            className="hidden sm:inline-flex absolute bottom-2.5 left-2.5 text-[10px] font-semibold px-2 py-0.5 rounded-sm bg-[#D6007B] text-white"
          >
            Saved
          </span>
        )}
      </button>

      {/* Clean Unboxed Metadata */}
      <div className="p-3.5 flex items-start justify-between gap-2">
        <button
          type="button"
          onClick={() => navigate(`/colours/${shade.id}`)}
          className="text-left min-w-0 cursor-pointer"
        >
          <p className="text-[14px] font-semibold text-[#181129] group-hover:text-[#D6007B] transition-colors truncate">
            {shade.name}
          </p>
          <p className="mt-0.5 text-[11px] font-mono text-[#5E556F] tabular-nums">
            {shade.code} · {shade.hex}
          </p>
          {!compact && (
            <p className="mt-1 text-[11px] text-[#7A708B] truncate">
              {shade.familyName} · {shade.tone}
            </p>
          )}
        </button>

        <button
          type="button"
          onClick={handleCopyHex}
          className="p-1.5 rounded text-[#8E849C] hover:text-[#1A1046] hover:bg-[#FAF8FC] shrink-0 cursor-pointer"
          title={`Copy ${shade.hex}`}
          aria-label={`Copy HEX code ${shade.hex}`}
        >
          <Copy className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
