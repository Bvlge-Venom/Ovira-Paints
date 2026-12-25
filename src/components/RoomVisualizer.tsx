import React, { useMemo, useState } from 'react';
import {
  RotateCcw,
  Bookmark,
  Trash2,
  ArrowRight,
  SlidersHorizontal,
  Info,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import {
  COLOUR_FAMILIES,
  COLOUR_SHADES,
  ColourShade,
  getShadeByCode,
} from '../data/colours';
import { useStore } from '../context/StoreContext';

interface RoomScene {
  id: string;
  name: string;
  type: 'photo' | 'vector';
  image?: string;
  description: string;
  /** SVG wall mask polygons in 0-1600 x 0-900 coordinate space */
  polygons?: string[];
  blendOpacity?: number;
}

const ROOM_SCENES: RoomScene[] = [
  {
    id: 'living-room',
    name: 'Living Room',
    type: 'photo',
    image: BRAND_CONFIG.media.heroLivingRoom,
    description: 'Tall sunlit Indian living room featuring a broad back wall and framed right accent wall.',
    polygons: [
      // Back wall between ceiling beams and lower furniture/curtains
      '520,0 1135,0 1135,640 1005,640 1005,575 645,575 645,640 520,640',
      // Right framed feature wall behind sofa
      '1195,120 1600,35 1600,480 1510,510 1510,360 1320,375 1320,565 1195,565',
    ],
    blendOpacity: 0.68,
  },
  {
    id: 'bedroom',
    name: 'Bedroom',
    type: 'photo',
    image: BRAND_CONFIG.media.heroBedroomSuite,
    description: 'Master suite with wide alabaster headboard wall and recessed side wall beside sheer drapes.',
    polygons: [
      // Main headboard wall
      '75,0 825,65 825,600 660,570 660,460 365,465 365,580 75,620',
      // Right accent wall flanking window
      '825,65 1140,120 1140,610 825,600',
    ],
    blendOpacity: 0.66,
  },
  {
    id: 'kitchen',
    name: 'Kitchen',
    type: 'photo',
    image: BRAND_CONFIG.media.roomKitchenModern,
    description: 'Open contemporary kitchen with wide matte backsplash wall above honed marble counters.',
    polygons: [
      // Clean wide back wall above marble strip
      '380,145 1230,145 1230,455 380,455',
      // Right side return wall behind island
      '1265,205 1480,205 1480,475 1265,475',
    ],
    blendOpacity: 0.68,
  },
  {
    id: 'exterior',
    name: 'Exterior House',
    type: 'photo',
    image: BRAND_CONFIG.media.heroExteriorVilla,
    description: 'Contemporary Indian villa facade pairing smooth stucco planes with teak louvers.',
    polygons: [
      // Upper left stucco wall plane
      '195,180 430,225 430,385 195,355',
      // Upper right balcony soffit & side wall
      '965,275 1295,295 1295,430 965,415',
      // Mid courtyard stucco wall
      '795,275 965,285 965,430 795,425',
    ],
    blendOpacity: 0.62,
  },
  {
    id: 'kids-room',
    name: "Children's Room",
    type: 'vector',
    description: 'Playful studio preview illustration designed for testing soft pastel and vibrant accent walls.',
  },
];

type SheenOption = 'Matte' | 'Satin' | 'Silk';

interface RoomVisualizerProps {
  initialShadeCode?: string;
}

export const RoomVisualizer: React.FC<RoomVisualizerProps> = ({ initialShadeCode }) => {
  const { savedDesigns, saveDesign, removeDesign, openEnquiryWith } = useStore();

  const defaultShade = useMemo(
    () =>
      (initialShadeCode && getShadeByCode(initialShadeCode)) ||
      getShadeByCode('OV-0707') ||
      COLOUR_SHADES[0],
    [initialShadeCode],
  );

  const [selectedRoomId, setSelectedRoomId] = useState<string>('living-room');
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>(defaultShade.familyId);
  const [selectedShade, setSelectedShade] = useState<ColourShade>(defaultShade);
  const [sheen, setSheen] = useState<SheenOption>('Matte');
  const [splitPercent, setSplitPercent] = useState<number>(58);
  const [showCompare, setShowCompare] = useState<boolean>(true);
  const [intensity, setIntensity] = useState<number>(72);

  const room = ROOM_SCENES.find((r) => r.id === selectedRoomId) || ROOM_SCENES[0];
  const familyShades = useMemo(
    () => COLOUR_SHADES.filter((s) => s.familyId === selectedFamilyId),
    [selectedFamilyId],
  );

  const handleReset = () => {
    setSelectedShade(defaultShade);
    setSelectedFamilyId(defaultShade.familyId);
    setSheen('Matte');
    setSplitPercent(58);
    setIntensity(72);
    setShowCompare(true);
  };

  const handleSaveDesign = () => {
    saveDesign({
      roomId: room.id,
      roomName: room.name,
      shadeId: selectedShade.id,
      shadeCode: selectedShade.code,
      shadeName: selectedShade.name,
      shadeHex: selectedShade.hex,
      finish: sheen,
    });
  };

  const sheenOverlay =
    sheen === 'Silk'
      ? 'linear-gradient(125deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.14) 100%)'
      : sheen === 'Satin'
      ? 'linear-gradient(125deg, rgba(255,255,255,0.11) 0%, transparent 50%, rgba(255,255,255,0.07) 100%)'
      : 'none';

  return (
    <div className="space-y-8">
      {/* Room Selector Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1.5 p-1 bg-[#F3EFF7] rounded-lg"
          role="tablist"
          aria-label="Select room to visualize"
        >
          {ROOM_SCENES.map((scene) => {
            const active = scene.id === selectedRoomId;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedRoomId(scene.id)}
                className={`px-3.5 py-2 rounded-md text-xs sm:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#1A1046] shadow-sm'
                    : 'text-[#5E556F] hover:text-[#1A1046]'
                }`}
              >
                {scene.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCompare((prev) => !prev)}
            className={`px-3 py-2 rounded-md text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
              showCompare
                ? 'border-[#1A1046] bg-[#1A1046] text-white'
                : 'border-[#D8CFE3] text-[#1A1046] hover:border-[#1A1046]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            {showCompare ? 'Before / After On' : 'Before / After Off'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-2 rounded-md text-xs font-semibold border border-[#D8CFE3] text-[#4B425C] hover:text-[#1A1046] hover:border-[#1A1046] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Preview Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Room Canvas */}
        <div className="lg:col-span-8 space-y-3">
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-[#EFEBF5] shadow-md select-none border border-[#E6E0EC]">
            {room.type === 'photo' && room.image ? (
              <>
                {/* Base Original Room Photo (Before) */}
                <img
                  src={room.image}
                  alt={`${room.name} original preview`}
                  className="absolute inset-0 w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />

                {/* Recoloured Wall Layer (After) clipped by Before/After Slider */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: showCompare
                      ? `inset(0 0 0 ${100 - splitPercent}%)`
                      : 'inset(0 0 0 0)',
                  }}
                >
                  <svg
                    viewBox="0 0 1600 900"
                    preserveAspectRatio="xMidYMid slice"
                    className="w-full h-full"
                    aria-hidden="true"
                  >
                    {room.polygons?.map((pts, i) => (
                      <polygon
                        key={i}
                        points={pts}
                        fill={selectedShade.hex}
                        style={{
                          mixBlendMode: 'multiply',
                          opacity: (intensity / 100) * (room.blendOpacity || 0.68),
                          transition: 'fill 260ms ease, opacity 200ms ease',
                        }}
                      />
                    ))}
                    {room.polygons?.map((pts, i) => (
                      <polygon
                        key={`col-${i}`}
                        points={pts}
                        fill={selectedShade.hex}
                        style={{
                          mixBlendMode: 'color',
                          opacity: (intensity / 100) * 0.45,
                          transition: 'fill 260ms ease, opacity 200ms ease',
                        }}
                      />
                    ))}
                  </svg>
                  {sheen !== 'Matte' && (
                    <div
                      className="absolute inset-0 mix-blend-soft-light pointer-events-none"
                      style={{ background: sheenOverlay }}
                    />
                  )}
                </div>
              </>
            ) : (
              /* Custom Architectural Vector Illustration for Children's Room */
              <div className="relative w-full h-full">
                {/* Original Before Layer */}
                <KidsRoomSVG wallColor="#F3F0EA" sheen={sheen} />
                {/* Painted After Layer */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: showCompare
                      ? `inset(0 0 0 ${100 - splitPercent}%)`
                      : 'inset(0 0 0 0)',
                  }}
                >
                  <KidsRoomSVG wallColor={selectedShade.hex} sheen={sheen} />
                </div>
              </div>
            )}

            {/* Labels & Interactive Split Divider */}
            {showCompare && (
              <>
                <span className="pointer-events-none absolute top-3.5 left-3.5 px-2.5 py-1 rounded bg-black/55 backdrop-blur-sm text-[11px] font-semibold text-white">
                  Original
                </span>
                <span className="pointer-events-none absolute top-3.5 right-3.5 px-2.5 py-1 rounded bg-[#1A1046]/85 backdrop-blur-sm text-[11px] font-semibold text-white flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-sm border border-white/50"
                    style={{ backgroundColor: selectedShade.hex }}
                  />
                  {selectedShade.name}
                </span>

                <div
                  className="pointer-events-none absolute inset-y-0 w-[2px] bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                  style={{ left: `${100 - splitPercent}%` }}
                >
                  <div className="w-8 h-8 rounded-full bg-white text-[#1A1046] shadow-lg flex items-center justify-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-bold">
                    ↔
                  </div>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={100 - splitPercent}
                  onChange={(e) => setSplitPercent(100 - Number(e.target.value))}
                  aria-label="Compare original wall and selected paint colour"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-10"
                />
              </>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5E556F]">
            <p>{room.description}</p>
            {room.type === 'photo' && (
              <div className="flex items-center gap-2 shrink-0">
                <label htmlFor="tint-strength" className="font-medium text-[#3D3350]">
                  Tint Depth
                </label>
                <input
                  id="tint-strength"
                  type="range"
                  min={35}
                  max={100}
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-24 accent-[#D6007B] cursor-pointer"
                />
                <span className="font-mono tabular-nums w-8 text-right">{intensity}%</span>
              </div>
            )}
          </div>
        </div>

        {/* Selected Shade Control Panel */}
        <aside className="lg:col-span-4 bg-[#FAF8FC] border border-[#E6E0EC] rounded-xl p-5 space-y-5">
          <div className="flex items-start gap-4">
            <div
              className="w-16 h-16 rounded-lg shrink-0 border border-black/10 shadow-sm transition-colors"
              style={{ backgroundColor: selectedShade.hex }}
            />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#8A2A92]">{selectedShade.familyName}</p>
              <h3 className="font-display text-xl text-[#1A1046] leading-tight">
                {selectedShade.name}
              </h3>
              <p className="text-xs font-mono text-[#5E556F] mt-1 tabular-nums">
                {selectedShade.code} · {selectedShade.hex}
              </p>
            </div>
          </div>

          {/* Sheen selector */}
          <div>
            <p className="text-xs font-semibold text-[#3D3350] mb-2">Preview Wall Sheen</p>
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#EAE4EF] rounded-md">
              {(['Matte', 'Satin', 'Silk'] as SheenOption[]).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setSheen(opt)}
                  className={`py-1.5 text-xs font-semibold rounded transition-colors cursor-pointer ${
                    sheen === opt
                      ? 'bg-white text-[#1A1046] shadow-sm'
                      : 'text-[#5E556F] hover:text-[#1A1046]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Colour Family Selector */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-[#3D3350]">Choose Colour Family</p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {COLOUR_FAMILIES.map((fam) => {
                const active = fam.id === selectedFamilyId;
                return (
                  <button
                    key={fam.id}
                    type="button"
                    onClick={() => setSelectedFamilyId(fam.id)}
                    className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1A1046] bg-white text-[#1A1046]'
                        : 'border-transparent bg-white/60 text-[#5E556F] hover:bg-white'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-black/15"
                      style={{ backgroundColor: fam.swatchHex }}
                    />
                    {fam.name.split(' ')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Family Shades Grid */}
          <div>
            <p className="text-xs font-semibold text-[#3D3350] mb-2">Tap a Shade to Preview</p>
            <div className="grid grid-cols-6 gap-2">
              {familyShades.map((s) => {
                const active = s.id === selectedShade.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSelectedShade(s)}
                    className={`aspect-square rounded-md border transition-transform cursor-pointer ${
                      active
                        ? 'ring-2 ring-[#D6007B] ring-offset-2 scale-105 border-black/20'
                        : 'border-black/10 hover:scale-105'
                    }`}
                    style={{ backgroundColor: s.hex }}
                    title={`${s.name} (${s.code})`}
                    aria-label={`Apply ${s.name}`}
                  />
                );
              })}
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <button
              type="button"
              onClick={handleSaveDesign}
              className="w-full py-2.5 px-4 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" />
              Save This Design
            </button>
            <button
              type="button"
              onClick={() =>
                openEnquiryWith({
                  productInterest:
                    room.id === 'exterior' ? 'Exterior Paints' : 'Interior Paints',
                  shadeReference: `${selectedShade.code} — ${selectedShade.name} (${selectedShade.hex})`,
                  message: `I previewed ${selectedShade.name} (${selectedShade.code}) in the ${room.name} visualizer with a ${sheen} finish and would like a quote.`,
                })
              }
              className="w-full py-2.5 px-4 rounded-md border border-[#1A1046]/25 hover:border-[#D6007B] hover:text-[#D6007B] text-[#1A1046] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              Enquire About This Colour
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </aside>
      </div>

      {/* Saved Designs Strip */}
      {savedDesigns.length > 0 && (
        <div className="pt-6 border-t border-[#E6E0EC]">
          <h4 className="text-sm font-semibold text-[#1A1046] mb-3">
            Your Saved Room Designs ({savedDesigns.length})
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {savedDesigns.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between gap-3 p-3 rounded-lg bg-white border border-[#E6E0EC]"
              >
                <button
                  type="button"
                  onClick={() => {
                    const matched = getShadeByCode(d.shadeCode);
                    setSelectedRoomId(d.roomId);
                    if (matched) {
                      setSelectedShade(matched);
                      setSelectedFamilyId(matched.familyId);
                    }
                    setSheen((d.finish as SheenOption) || 'Matte');
                  }}
                  className="flex items-center gap-3 text-left min-w-0 cursor-pointer"
                >
                  <span
                    className="w-10 h-10 rounded-md shrink-0 border border-black/10"
                    style={{ backgroundColor: d.shadeHex }}
                  />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-[#181129] truncate">
                      {d.roomName}
                    </span>
                    <span className="block text-[11px] text-[#5E556F] truncate">
                      {d.shadeName} · {d.finish}
                    </span>
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => removeDesign(d.id)}
                  className="p-1.5 text-[#8E849C] hover:text-[#D6007B] cursor-pointer"
                  aria-label="Delete saved design"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Honest Architectural Note */}
      <div className="flex items-start gap-2.5 text-xs text-[#5E556F] bg-[#FAF8FC] border border-[#EAE4EF] rounded-lg px-4 py-3">
        <Info className="w-4 h-4 text-[#8A2A92] shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          Prototype preview using curated room scenes and wall polygon masking. To support photo uploads with automatic wall segmentation, connect an image segmentation service at the <code>RoomVisualizer</code> layer. Always verify final shades with physical OVIRA swatches before painting.
        </p>
      </div>
    </div>
  );
};

const KidsRoomSVG: React.FC<{ wallColor: string; sheen: SheenOption }> = ({
  wallColor,
  sheen,
}) => (
  <svg
    viewBox="0 0 1600 900"
    className="w-full h-full block"
    preserveAspectRatio="xMidYMid slice"
    aria-label="Children's room colour preview"
  >
    {/* Ceiling */}
    <polygon points="0,0 1600,0 1350,90 250,90" fill="#F8F7F4" />
    {/* Painted Left Wall */}
    <polygon
      points="0,0 250,90 250,670 0,830"
      fill={wallColor}
      style={{ transition: 'fill 260ms ease' }}
    />
    <polygon points="0,0 250,90 250,670 0,830" fill="#000000" opacity="0.06" />
    {/* Painted Main Back Wall */}
    <rect
      x="250"
      y="90"
      width="1100"
      height="580"
      fill={wallColor}
      style={{ transition: 'fill 260ms ease' }}
    />
    {/* Painted Right Wall */}
    <polygon
      points="1350,90 1600,0 1600,830 1350,670"
      fill={wallColor}
      style={{ transition: 'fill 260ms ease' }}
    />
    <polygon points="1350,90 1600,0 1600,830 1350,670" fill="#000000" opacity="0.09" />

    {sheen !== 'Matte' && (
      <rect
        x="250"
        y="90"
        width="1100"
        height="580"
        fill="url(#kids-sheen)"
        opacity={sheen === 'Silk' ? 0.25 : 0.12}
      />
    )}
    <defs>
      <linearGradient id="kids-sheen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0" />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.6" />
      </linearGradient>
    </defs>

    {/* Crisp White Skirting */}
    <rect x="250" y="645" width="1100" height="25" fill="#FFFFFF" />
    {/* Warm Wood Floor */}
    <polygon points="0,830 250,670 1350,670 1600,830 1600,900 0,900" fill="#D5BFA2" />
    <polygon points="0,830 250,670 1350,670 1600,830 1600,900 0,900" fill="url(#floor-grad)" opacity="0.3" />
    <defs>
      <linearGradient id="floor-grad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#8C6B4B" />
        <stop offset="100%" stopColor="#D5BFA2" />
      </linearGradient>
    </defs>

    {/* Round Woven Rug */}
    <ellipse cx="800" cy="775" rx="340" ry="62" fill="#F2EDE6" stroke="#DDD2C2" strokeWidth="3" />

    {/* Floating Wooden Shelf & Books */}
    <rect x="880" y="275" width="320" height="18" rx="4" fill="#A67C52" />
    <rect x="910" y="220" width="24" height="55" rx="3" fill="#E8D8C3" />
    <rect x="938" y="232" width="18" height="43" rx="3" fill="#C49A9A" />
    <rect x="960" y="216" width="22" height="59" rx="3" fill="#89A4B3" />
    <circle cx="1145" cy="248" r="26" fill="#FAF8FC" stroke="#D1C7DA" strokeWidth="2" />

    {/* Framed Minimalist Prints */}
    <g>
      <rect x="370" y="195" width="170" height="220" rx="4" fill="#FFFFFF" stroke="#B68B61" strokeWidth="10" />
      <circle cx="455" cy="285" r="44" fill="#ECC86E" opacity="0.85" />
      <path d="M405 370 Q455 315 505 370 Z" fill="#8E71A8" opacity="0.8" />
    </g>
    <g>
      <rect x="575" y="215" width="150" height="190" rx="4" fill="#FFFFFF" stroke="#B68B61" strokeWidth="10" />
      <path d="M605 355 C605 280 695 280 695 355 Z" fill="#D47AA3" opacity="0.8" />
      <circle cx="650" cy="260" r="18" fill="#6A8B6F" opacity="0.85" />
    </g>

    {/* Kids Low Platform Bed */}
    <rect x="360" y="545" width="520" height="130" rx="14" fill="#8B6340" />
    <rect x="360" y="455" width="52" height="190" rx="10" fill="#A0754E" />
    <rect x="405" y="520" width="465" height="72" rx="14" fill="#FFFFFF" />
    <rect x="415" y="490" width="115" height="46" rx="12" fill="#EFEBF5" />
    <rect x="560" y="520" width="315" height="82" rx="14" fill="#EFE4D7" />
    {/* Floor Cushion & Desk Stool */}
    <ellipse cx="1090" cy="690" rx="68" ry="34" fill="#C2AED8" />
    <ellipse cx="1090" cy="680" rx="62" ry="26" fill="#D4C7E3" />

    {/* Tall Plant Left */}
    <rect x="135" y="575" width="76" height="82" rx="12" fill="#D9CFC1" />
    <ellipse cx="155" cy="520" rx="28" ry="62" fill="#5D7D5C" transform="rotate(-18 155 520)" />
    <ellipse cx="195" cy="510" rx="26" ry="65" fill="#496B4A" transform="rotate(14 195 510)" />
    <ellipse cx="174" cy="485" rx="24" ry="58" fill="#6C8E69" />

    {/* Window Light Frame Right */}
    <polygon points="1405,155 1545,105 1545,595 1405,565" fill="#FFFFFF" />
    <polygon points="1420,170 1530,128 1530,575 1420,550" fill="#EBF2F7" />
  </svg>
);
