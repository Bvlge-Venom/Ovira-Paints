import React, { useMemo, useState } from 'react';
import {
  Search,
  MapPin,
  Phone,
  Navigation,
  LocateFixed,
  Clock,
  Info,
} from 'lucide-react';
import { DEALER_LOCATIONS, DealerLocation } from '../data/content';
import { BRAND_CONFIG } from '../config/brand';

function distanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (v: number) => (v * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export const DealerLocatorPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(DEALER_LOCATIONS[0].id);
  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoStatus, setGeoStatus] = useState<string>('');
  const [locating, setLocating] = useState(false);

  const handleUseLocation = () => {
    if (!navigator.geolocation) {
      setGeoStatus('Geolocation is not supported in this browser.');
      return;
    }
    setLocating(true);
    setGeoStatus('Requesting location permission…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocating(false);
        setGeoStatus('Showing sample dealers sorted by distance from your location.');
      },
      () => {
        setLocating(false);
        setGeoStatus('Location permission declined. Search by city or PIN code instead.');
      },
      { timeout: 8000 },
    );
  };

  const filteredDealers = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list: (DealerLocation & { km?: number })[] = DEALER_LOCATIONS.map((d) => ({
      ...d,
      km: userCoords ? Math.round(distanceKm(userCoords.lat, userCoords.lng, d.lat, d.lng)) : undefined,
    }));

    if (q) {
      list = list.filter(
        (d) =>
          d.city.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.pinCode.toLowerCase().includes(q) ||
          d.name.toLowerCase().includes(q) ||
          d.address.toLowerCase().includes(q),
      );
    }

    if (userCoords) {
      list.sort((a, b) => (a.km || 0) - (b.km || 0));
    }

    return list;
  }, [query, userCoords]);

  const activeDealer =
    filteredDealers.find((d) => d.id === selectedId) || filteredDealers[0];

  const mapsConfigured = Boolean(BRAND_CONFIG.integrations.googleMapsApiKey);

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="pb-8 border-b border-[#E6E0EC]">
        <p className="text-xs font-semibold text-[#8A2A92] mb-2">Dealer Locator</p>
        <h1 className="font-display text-3xl sm:text-5xl text-[#1A1046] leading-tight">
          Find an OVIRA Dealer
        </h1>
        <p className="text-sm sm:text-base text-[#5E556F] mt-2.5 max-w-2xl leading-relaxed">
          Search by city or PIN code, or share your location to sort nearby showroom partners. Placeholder dealer entries are shown until the official network list is added.
        </p>
      </div>

      {/* Search Bar */}
      <div className="py-6 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1 max-w-xl">
          <Search className="w-4 h-4 text-[#8E849C] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city (e.g. Jaipur, Mumbai) or PIN code (e.g. 302001)..."
            className="w-full pl-10 pr-4 py-2.5 rounded-md border border-[#D8CFE3] text-sm text-[#181129] placeholder:text-[#8E849C] focus:border-[#8A2A92] focus:outline-none"
          />
        </div>
        <button
          type="button"
          onClick={handleUseLocation}
          disabled={locating}
          className="px-4 py-2.5 rounded-md bg-[#1A1046] hover:bg-[#311A66] disabled:opacity-60 text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
        >
          <LocateFixed className="w-4 h-4" />
          {locating ? 'Locating…' : 'Use My Location'}
        </button>
      </div>

      {geoStatus && (
        <p className="text-xs text-[#8A2A92] mb-5 font-medium">{geoStatus}</p>
      )}

      {/* Map + Dealer List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Dealer Cards List */}
        <div className="lg:col-span-5 space-y-3 max-h-[620px] overflow-y-auto pr-1">
          {filteredDealers.length === 0 ? (
            <div className="p-8 text-center bg-[#FAF8FC] rounded-xl border border-[#EAE4EF]">
              <p className="font-display text-xl text-[#1A1046]">No sample dealers match</p>
              <p className="text-sm text-[#5E556F] mt-1">
                Try clearing your search or searching for Jaipur, Delhi, Mumbai, Bengaluru, Hyderabad, Pune, Ahmedabad, or Kolkata.
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="mt-4 px-4 py-2 rounded-md bg-[#1A1046] text-white text-xs font-semibold cursor-pointer"
              >
                Show All Sample Dealers
              </button>
            </div>
          ) : (
            filteredDealers.map((dealer) => {
              const selected = activeDealer?.id === dealer.id;
              const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `${dealer.city}, ${dealer.state} ${dealer.pinCode}`,
              )}`;
              return (
                <div
                  key={dealer.id}
                  onClick={() => setSelectedId(dealer.id)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer ${
                    selected
                      ? 'border-[#1A1046] bg-[#FAF8FC] shadow-sm'
                      : 'border-[#E6E0EC] bg-white hover:border-[#C9BBD6]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-[#8A2A92]">
                        {dealer.city}, {dealer.state} · {dealer.pinCode}
                      </p>
                      <h2 className="font-display text-xl text-[#1A1046] mt-0.5">
                        {dealer.name}
                      </h2>
                    </div>
                    {dealer.km !== undefined && (
                      <span className="text-xs font-mono font-medium text-[#5E556F] shrink-0 tabular-nums">
                        {dealer.km} km
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-[#4B425C] mt-2.5 flex items-start gap-2 leading-relaxed">
                    <MapPin className="w-3.5 h-3.5 text-[#8A2A92] shrink-0 mt-0.5" />
                    <span>{dealer.address}</span>
                  </p>
                  <p className="text-xs text-[#5E556F] mt-1.5 flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#8E849C] shrink-0" />
                    <span>{dealer.hours}</span>
                  </p>

                  <p className="text-[11px] text-[#5E556F] mt-3">
                    {dealer.services.join(' · ')}
                  </p>

                  <div className="mt-4 pt-3 border-t border-[#EAE4EF] flex items-center gap-3">
                    <a
                      href={`tel:${dealer.phone.replace(/\s+/g, '')}`}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 py-2 px-3 rounded-md border border-[#D8CFE3] hover:border-[#1A1046] text-xs font-semibold text-[#1A1046] inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call
                    </a>
                    <a
                      href={mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex-1 py-2 px-3 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      Directions
                    </a>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Interactive Regional Map Panel */}
        <div className="lg:col-span-7 space-y-3 lg:sticky lg:top-24">
          <div className="relative bg-[#F5F2F8] border border-[#E6E0EC] rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] flex items-center justify-center">
            {/* Subtle Stylized India Map */}
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full max-w-[540px] max-h-[540px]"
              role="img"
              aria-label="Interactive regional map of sample OVIRA PAINTS dealer locations in India"
            >
              {/* Soft subtle coordinate grid */}
              {[20, 40, 60, 80].map((v) => (
                <React.Fragment key={v}>
                  <line x1={v} y1={0} x2={v} y2={100} stroke="#E4DCEB" strokeWidth="0.25" />
                  <line x1={0} y1={v} x2={100} y2={v} stroke="#E4DCEB" strokeWidth="0.25" />
                </React.Fragment>
              ))}

              {/* Simplified clean silhouette of India */}
              <path
                d="M40 8 L49 12 L52 21 L60 28 L72 34 L82 32 L85 38 L78 46 L70 48 L67 55 L56 64 L50 75 L46 89 L42 90 L38 80 L34 69 L28 57 L22 48 L18 42 L26 35 L33 27 L36 16 Z"
                fill="#FFFFFF"
                stroke="#C9BBD6"
                strokeWidth="0.7"
                strokeLinejoin="round"
              />

              {/* Dealer Markers */}
              {filteredDealers.map((d) => {
                const isActive = activeDealer?.id === d.id;
                return (
                  <g
                    key={d.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedId(d.id)}
                  >
                    {isActive && (
                      <circle
                        cx={d.mapX}
                        cy={d.mapY}
                        r="4.2"
                        fill="#D6007B"
                        opacity="0.2"
                      />
                    )}
                    <circle
                      cx={d.mapX}
                      cy={d.mapY}
                      r={isActive ? '2.4' : '1.7'}
                      fill={isActive ? '#D6007B' : '#1A1046'}
                      stroke="#FFFFFF"
                      strokeWidth="0.7"
                    />
                    <text
                      x={d.mapX + 2.8}
                      y={d.mapY + 0.9}
                      fontSize="2.7"
                      fontWeight={isActive ? '700' : '500'}
                      fill={isActive ? '#1A1046' : '#5E556F'}
                    >
                      {d.city}
                    </text>
                  </g>
                );
              })}
            </svg>

            {activeDealer && (
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm bg-white/95 backdrop-blur-sm border border-[#E6E0EC] rounded-lg p-3.5 shadow-lg">
                <p className="text-[11px] font-semibold text-[#8A2A92]">Selected Location</p>
                <p className="text-sm font-semibold text-[#1A1046]">{activeDealer.name}</p>
                <p className="text-xs text-[#5E556F] mt-0.5">{activeDealer.address}</p>
              </div>
            )}
          </div>

          <div className="flex items-start gap-2.5 text-xs text-[#5E556F] bg-[#FAF8FC] border border-[#EAE4EF] rounded-lg px-4 py-3">
            <Info className="w-4 h-4 text-[#8A2A92] shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              {mapsConfigured
                ? 'Google Maps API key detected — live interactive map layer ready to mount.'
                : 'Showing a regional interactive map with sample dealer pins. To enable live Google Maps tiles, set VITE_GOOGLE_MAPS_API_KEY in your environment and attach verified dealer coordinates.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
