import React from 'react';
import {
  ArrowLeft,
  Heart,
  Scale,
  Copy,
  Eye,
  ArrowRight,
} from 'lucide-react';
import {
  COLOUR_SHADES,
  getShadeById,
  getFamilyById,
} from '../data/colours';
import { useStore } from '../context/StoreContext';
import { formatRgb, getTextColorForBg } from '../utils/color';
import { ColourSwatchCard } from '../components/ColourSwatchCard';

interface ColourDetailPageProps {
  shadeId: string;
}

export const ColourDetailPage: React.FC<ColourDetailPageProps> = ({ shadeId }) => {
  const {
    navigate,
    isFavouriteShade,
    toggleFavouriteShade,
    compareShadeIds,
    toggleCompareShade,
    openEnquiryWith,
    showToast,
  } = useStore();

  const shade = getShadeById(shadeId);

  if (!shade) {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl text-[#1A1046]">Shade not found</h1>
        <p className="text-sm text-[#5E556F] mt-2">
          Explore the complete OVIRA colour studio to discover other shades.
        </p>
        <button
          type="button"
          onClick={() => navigate('/colours')}
          className="mt-6 px-5 py-2.5 rounded-md bg-[#1A1046] text-white text-sm font-semibold cursor-pointer"
        >
          Back to Colour Studio
        </button>
      </div>
    );
  }

  const family = getFamilyById(shade.familyId);
  const fav = isFavouriteShade(shade.id);
  const comparing = compareShadeIds.includes(shade.id);
  const textOnSwatch = getTextColorForBg(shade.hex);

  // Tonal siblings from same family
  const familySiblings = COLOUR_SHADES.filter(
    (s) => s.familyId === shade.familyId && s.id !== shade.id,
  ).slice(0, 6);

  // Curated companion trio (1 crisp white/off-white + 1 soft neutral + 1 deep accent)
  const whiteComp = COLOUR_SHADES.find((s) => s.code === 'OV-0101')!;
  const neutralComp = COLOUR_SHADES.find((s) => s.code === 'OV-0204')!;
  const accentComp =
    shade.familyId === 'purples'
      ? COLOUR_SHADES.find((s) => s.code === 'OV-0608')!
      : COLOUR_SHADES.find((s) => s.code === 'OV-0711')!;
  const pairings = [whiteComp, neutralComp, accentComp].filter(
    (s) => s && s.id !== shade.id,
  );

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard?.writeText(text).then(
      () => showToast(`Copied ${label}: ${text}`),
      () => showToast(text),
    );
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <button
        type="button"
        onClick={() => navigate(`/colours?family=${shade.familyId}`)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5E556F] hover:text-[#1A1046] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to {shade.familyName}
      </button>

      {/* Main Split Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
        {/* Large Swatch Canvas */}
        <div
          className="lg:col-span-7 min-h-[340px] sm:min-h-[440px] rounded-2xl p-8 sm:p-10 flex flex-col justify-between shadow-sm border border-black/10"
          style={{ backgroundColor: shade.hex, color: textOnSwatch }}
        >
          <div className="flex items-start justify-between gap-4">
            <span className="text-xs font-mono tracking-wide opacity-85">
              {shade.code} · {shade.familyName}
            </span>
            <button
              type="button"
              onClick={() => toggleFavouriteShade(shade.id, shade.name)}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                fav
                  ? 'bg-[#D6007B] text-white'
                  : 'bg-black/15 hover:bg-black/25 text-current backdrop-blur-sm'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${fav ? 'fill-current' : ''}`} />
              {fav ? 'Saved' : 'Save Favourite'}
            </button>
          </div>

          <div>
            <p className="font-display text-4xl sm:text-5xl leading-tight">
              {shade.name}
            </p>
            <p className="mt-2 text-sm opacity-85 font-mono tabular-nums">
              HEX {shade.hex} · RGB ({formatRgb(shade.hex)})
            </p>
          </div>
        </div>

        {/* Shade Details & Actions */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#8A2A92] mb-1">Shade Reference</p>
              <h1 className="font-display text-3xl sm:text-4xl text-[#1A1046]">
                {shade.name}
              </h1>
              {family && (
                <p className="text-sm text-[#5E556F] mt-2 leading-relaxed">
                  {family.description}
                </p>
              )}
            </div>

            <dl className="divide-y divide-[#EAE4EF] text-sm border-y border-[#EAE4EF]">
              <div className="py-3 flex items-center justify-between">
                <dt className="text-[#5E556F]">Shade Code</dt>
                <dd className="font-mono font-medium text-[#181129] tabular-nums">{shade.code}</dd>
              </div>
              <div className="py-3 flex items-center justify-between">
                <dt className="text-[#5E556F]">HEX Value</dt>
                <dd className="flex items-center gap-2 font-mono font-medium text-[#181129]">
                  {shade.hex}
                  <button
                    type="button"
                    onClick={() => handleCopy(shade.hex, 'HEX')}
                    className="p-1 text-[#8E849C] hover:text-[#1A1046] cursor-pointer"
                    aria-label="Copy HEX"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between">
                <dt className="text-[#5E556F]">RGB Value</dt>
                <dd className="font-mono text-[#181129] tabular-nums">{formatRgb(shade.hex)}</dd>
              </div>
              <div className="py-3 flex items-center justify-between">
                <dt className="text-[#5E556F]">Tone Depth</dt>
                <dd className="font-medium text-[#181129]">{shade.tone}</dd>
              </div>
              <div className="py-3 flex items-center justify-between">
                <dt className="text-[#5E556F]">Undertone</dt>
                <dd className="font-medium text-[#181129]">{shade.undertone}</dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-[#5E556F] shrink-0">Suggested Spaces</dt>
                <dd className="font-medium text-[#181129] text-right">
                  {shade.recommendedRooms.join(' · ')}
                </dd>
              </div>
            </dl>

            {/* Primary Actions */}
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => navigate(`/colours?tab=visualizer&shade=${shade.code}`)}
                className="w-full py-3 px-4 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                Preview in Room Visualizer
              </button>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => toggleCompareShade(shade.id)}
                  className={`py-2.5 px-3 rounded-md border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    comparing
                      ? 'border-[#1A1046] bg-[#F3EFF7] text-[#1A1046]'
                      : 'border-[#D8CFE3] text-[#1A1046] hover:border-[#1A1046]'
                  }`}
                >
                  <Scale className="w-3.5 h-3.5" />
                  {comparing ? 'In Compare List' : 'Add to Compare'}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryWith({
                      productInterest: 'Interior Paints',
                      shadeReference: `${shade.code} — ${shade.name} (${shade.hex})`,
                      message: `I would like to request physical swatch confirmation or a quote for ${shade.name} (${shade.code}).`,
                    })
                  }
                  className="py-2.5 px-3 rounded-md bg-[#D6007B] hover:bg-[#B80069] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  Enquire Shade
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <p className="text-xs text-[#7A708B] leading-relaxed">
            Sample shade data. Screen displays vary; verify physical colour accuracy with official OVIRA PAINTS swatch cards at a dealer before ordering.
          </p>
        </div>
      </div>

      {/* Harmonious Pairings */}
      {pairings.length > 0 && (
        <section className="mt-16 pt-12 border-t border-[#E6E0EC]">
          <h2 className="font-display text-2xl sm:text-3xl text-[#1A1046] mb-2">
            Suggested colour combinations
          </h2>
          <p className="text-sm text-[#5E556F] mb-6">
            Balanced companions to pair {shade.name} with trims, ceilings, or an accent wall.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <ColourSwatchCard shade={shade} />
            {pairings.map((p) => (
              <ColourSwatchCard key={p.id} shade={p} />
            ))}
          </div>
        </section>
      )}

      {/* Related Shades from Same Family */}
      <section className="mt-16 pt-12 border-t border-[#E6E0EC]">
        <div className="flex items-end justify-between gap-4 mb-6">
          <h2 className="font-display text-2xl sm:text-3xl text-[#1A1046]">
            More in {shade.familyName}
          </h2>
          <button
            type="button"
            onClick={() => navigate(`/colours?family=${shade.familyId}`)}
            className="text-xs font-semibold text-[#8A2A92] hover:text-[#D6007B] inline-flex items-center gap-1 cursor-pointer"
          >
            View all <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {familySiblings.map((s) => (
            <ColourSwatchCard key={s.id} shade={s} compact />
          ))}
        </div>
      </section>
    </div>
  );
};
