import React, { useMemo, useState, useEffect } from 'react';
import { Search, Heart, Eye, LayoutGrid, Layers } from 'lucide-react';
import {
  COLOUR_FAMILIES,
  COLOUR_SHADES,
  COLOUR_COLLECTIONS,
  ShadeTone,
  getShadeByCode,
} from '../data/colours';
import { useStore } from '../context/StoreContext';
import { ColourSwatchCard } from '../components/ColourSwatchCard';
import { RoomVisualizer } from '../components/RoomVisualizer';

type StudioTab = 'all' | 'families' | 'collections' | 'popular' | 'favourites' | 'visualizer';

export const ColoursPage: React.FC = () => {
  const { currentQuery, favouriteShadeIds, navigate } = useStore();

  const initialTab = (currentQuery.get('tab') as StudioTab) || 'all';
  const initialFamily = currentQuery.get('family') || 'all';
  const initialShade = currentQuery.get('shade') || undefined;

  const [tab, setTab] = useState<StudioTab>(initialTab);
  const [familyFilter, setFamilyFilter] = useState<string>(initialFamily);
  const [toneFilter, setToneFilter] = useState<'All' | ShadeTone>('All');
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const qTab = currentQuery.get('tab') as StudioTab | null;
    const qFam = currentQuery.get('family');
    if (qTab) setTab(qTab);
    if (qFam) {
      setFamilyFilter(qFam);
      if (!qTab) setTab('all');
    }
  }, [currentQuery]);

  const filteredShades = useMemo(() => {
    let list = COLOUR_SHADES;
    if (tab === 'popular') list = list.filter((s) => s.isPopular);
    if (tab === 'favourites') list = list.filter((s) => favouriteShadeIds.includes(s.id));
    if (familyFilter !== 'all') list = list.filter((s) => s.familyId === familyFilter);
    if (toneFilter !== 'All') list = list.filter((s) => s.tone === toneFilter);

    const q = searchTerm.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.code.toLowerCase().includes(q) ||
          s.hex.toLowerCase().includes(q) ||
          s.familyName.toLowerCase().includes(q) ||
          s.undertone.toLowerCase().includes(q),
      );
    }
    return list;
  }, [tab, familyFilter, toneFilter, searchTerm, favouriteShadeIds]);

  const activeFamily =
    familyFilter !== 'all'
      ? COLOUR_FAMILIES.find((f) => f.id === familyFilter)
      : undefined;

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E6E0EC]">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-[#8A2A92] mb-2">Interactive Colour Studio</p>
          <h1 className="font-display text-3xl sm:text-5xl text-[#1A1046] leading-tight">
            {activeFamily ? activeFamily.name : 'Explore OVIRA Colours'}
          </h1>
          <p className="text-sm sm:text-base text-[#5E556F] mt-2.5 leading-relaxed">
            {activeFamily
              ? activeFamily.description
              : 'Browse 144 sample shades across 12 colour families. Save your favourites, compare undertones side by side, or preview shades inside our Virtual Room Visualizer.'}
          </p>
        </div>

        {/* Studio Mode Tabs */}
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F3EFF7] rounded-lg self-start lg:self-auto">
          {[
            { id: 'all' as StudioTab, label: 'All Shades', icon: LayoutGrid },
            { id: 'families' as StudioTab, label: 'Families', icon: Layers },
            { id: 'collections' as StudioTab, label: 'Collections', icon: Layers },
            { id: 'popular' as StudioTab, label: 'Popular', icon: LayoutGrid },
            {
              id: 'favourites' as StudioTab,
              label: `Favourites (${favouriteShadeIds.length})`,
              icon: Heart,
            },
            { id: 'visualizer' as StudioTab, label: 'Room Visualizer', icon: Eye },
          ].map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`px-3 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-white text-[#1A1046] shadow-sm'
                    : 'text-[#5E556F] hover:text-[#1A1046]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* View Content */}
      {tab === 'visualizer' ? (
        <div className="pt-8">
          <RoomVisualizer initialShadeCode={initialShade} />
        </div>
      ) : tab === 'families' ? (
        <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLOUR_FAMILIES.map((family) => {
            const count = COLOUR_SHADES.filter((s) => s.familyId === family.id).length;
            const miniShades = COLOUR_SHADES.filter((s) => s.familyId === family.id).slice(0, 6);
            return (
              <button
                key={family.id}
                type="button"
                onClick={() => {
                  setFamilyFilter(family.id);
                  setTab('all');
                }}
                className="group text-left bg-white border border-[#E6E0EC] rounded-xl overflow-hidden hover:border-[#C9BBD6] hover:shadow-md transition-all cursor-pointer"
              >
                <div className="grid grid-cols-6 h-24">
                  {miniShades.map((ms) => (
                    <span key={ms.id} style={{ backgroundColor: ms.hex }} />
                  ))}
                </div>
                <div className="p-5">
                  <p className="text-xs text-[#5E556F]">
                    {count} sample shades · {family.mood}
                  </p>
                  <h3 className="font-display text-2xl text-[#1A1046] group-hover:text-[#D6007B] transition-colors mt-1">
                    {family.name}
                  </h3>
                  <p className="text-sm text-[#5E556F] mt-1.5 leading-relaxed">
                    {family.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      ) : tab === 'collections' ? (
        <div className="pt-8 space-y-10">
          {COLOUR_COLLECTIONS.map((col) => {
            const shades = col.shadeCodes.map((c) => getShadeByCode(c)).filter(Boolean);
            return (
              <div
                key={col.id}
                className="border border-[#E6E0EC] rounded-xl overflow-hidden bg-white"
              >
                <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-4 space-y-2">
                    <p className="text-xs font-semibold text-[#8A2A92]">Curated Palette</p>
                    <h3 className="font-display text-3xl text-[#1A1046]">{col.name}</h3>
                    <p className="text-sm font-medium text-[#3D3350]">{col.subtitle}</p>
                    <p className="text-sm text-[#5E556F] leading-relaxed pt-1">
                      {col.description}
                    </p>
                  </div>
                  <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {shades.map((s) =>
                      s ? (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => navigate(`/colours/${s.id}`)}
                          className="group text-left cursor-pointer"
                        >
                          <span
                            className="block h-28 rounded-lg border border-black/10 transition-transform group-hover:-translate-y-0.5"
                            style={{ backgroundColor: s.hex }}
                          />
                          <span className="block text-xs font-semibold text-[#181129] mt-2 truncate">
                            {s.name}
                          </span>
                          <span className="block text-[11px] font-mono text-[#5E556F]">
                            {s.code}
                          </span>
                        </button>
                      ) : null,
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="pt-8 space-y-6">
          {/* Search & Tone Filter Toolbar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-[#8E849C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search shade name, OV code, or HEX..."
                className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFE3] text-sm text-[#181129] placeholder:text-[#8E849C] focus:border-[#8A2A92] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Tone Segmented Filter */}
              <div className="flex items-center gap-1 p-1 bg-[#F3EFF7] rounded-md">
                {(['All', 'Light', 'Medium', 'Dark'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setToneFilter(t)}
                    className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors cursor-pointer ${
                      toneFilter === t
                        ? 'bg-white text-[#1A1046] shadow-sm'
                        : 'text-[#5E556F] hover:text-[#1A1046]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <span className="text-xs text-[#5E556F] tabular-nums">
                {filteredShades.length} shade{filteredShades.length === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          {/* Family Horizontal Filter Strip */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            <button
              type="button"
              onClick={() => setFamilyFilter('all')}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                familyFilter === 'all'
                  ? 'border-[#1A1046] bg-[#1A1046] text-white'
                  : 'border-[#E6E0EC] bg-white text-[#4B425C] hover:border-[#8A2A92]'
              }`}
            >
              All Families
            </button>
            {COLOUR_FAMILIES.map((fam) => {
              const active = familyFilter === fam.id;
              return (
                <button
                  key={fam.id}
                  type="button"
                  onClick={() => setFamilyFilter(fam.id)}
                  className={`inline-flex items-center gap-2 px-3 py-2 rounded-md text-xs font-medium border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'border-[#1A1046] bg-[#1A1046] text-white'
                      : 'border-[#E6E0EC] bg-white text-[#4B425C] hover:border-[#8A2A92]'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-sm border border-black/15 shrink-0"
                    style={{ backgroundColor: fam.swatchHex }}
                  />
                  {fam.name}
                </button>
              );
            })}
          </div>

          {/* Sample data notice */}
          <p className="text-xs text-[#7A708B]">
            Sample digital colour deck for interactive exploration. Replace with official OVIRA PAINTS shade data when ready.
          </p>

          {/* Swatch Grid */}
          {filteredShades.length === 0 ? (
            <div className="py-16 text-center bg-[#FAF8FC] rounded-xl border border-[#EAE4EF]">
              <p className="font-display text-2xl text-[#1A1046]">No matching shades found</p>
              <p className="text-sm text-[#5E556F] mt-1.5">
                {tab === 'favourites'
                  ? 'Tap the heart icon on any colour swatch to save it here.'
                  : 'Try adjusting your search query, colour family, or tone filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setFamilyFilter('all');
                  setToneFilter('All');
                  setSearchTerm('');
                  if (tab === 'favourites') setTab('all');
                }}
                className="mt-5 px-5 py-2.5 rounded-md bg-[#1A1046] text-white text-xs font-semibold cursor-pointer"
              >
                Show All Shades
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {filteredShades.map((shade) => (
                <ColourSwatchCard key={shade.id} shade={shade} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
