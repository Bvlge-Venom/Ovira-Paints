import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BRAND_VALUES } from '../data/content';
import { SafeImage } from '../components/SafeImage';
import { useStore } from '../context/StoreContext';

export const AboutPage: React.FC = () => {
  const { navigate } = useStore();

  return (
    <div className="bg-white">
      {/* Editorial Intro */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-[#8A2A92]">About OVIRA PAINTS</p>
            <h1 className="font-display text-4xl sm:text-5xl text-[#1A1046] leading-tight">
              {BRAND_CONFIG.tagline}
            </h1>
            <p className="text-base text-[#4B425C] leading-relaxed">
              OVIRA PAINTS is conceived as a modern Indian paint brand dedicated to making colour selection inspiring, clear, and accessible across homes and commercial spaces.
            </p>
            <p className="text-xs text-[#7A708B] leading-relaxed">
              Editable editorial copy: Replace the story, vision, and mission placeholder text below with official OVIRA PAINTS brand details once supplied. No unverified founding dates, manufacturing facilities, or certifications are listed.
            </p>
          </div>
          <div className="lg:col-span-6 min-h-[300px]">
            <div className="h-full rounded-xl overflow-hidden bg-[#EFEBF5]">
              <SafeImage
                src={BRAND_CONFIG.media.heroLivingRoom}
                alt="OVIRA PAINTS architectural interior inspiration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-[#FAF8FC] border-y border-[#E6E0EC] py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold text-[#8A2A92] mb-2">01. Our Story</p>
              <h2 className="font-display text-3xl text-[#1A1046]">
                A contemporary vision for colour
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-4 text-[15px] text-[#4B425C] leading-relaxed max-w-3xl">
              <p>
                [Editable placeholder — Insert the official OVIRA PAINTS founding story, background, and creative origin here. Keep copy focused on how the brand approaches Indian light, architecture, and customer experience.]
              </p>
              <p>
                From calm chalk whites and earthen terracotta to signature royal indigo and magenta accents, the OVIRA digital colour experience is designed to help homeowners, architects, and interior designers move effortlessly from inspiration to confident decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
          <div className="pt-6 border-t border-[#D8CFE3]">
            <p className="text-xs font-semibold text-[#8A2A92] mb-2">02. Our Vision</p>
            <h2 className="font-display text-3xl text-[#1A1046] mb-3">
              Elevating every space through colour
            </h2>
            <p className="text-[15px] text-[#4B425C] leading-relaxed">
              [Editable placeholder — State the official long-term vision of OVIRA PAINTS for modern homes, designers, dealers, and commercial spaces.]
            </p>
          </div>
          <div className="pt-6 border-t border-[#D8CFE3]">
            <p className="text-xs font-semibold text-[#8A2A92] mb-2">03. Our Mission</p>
            <h2 className="font-display text-3xl text-[#1A1046] mb-3">
              Thoughtful palettes and dependable service
            </h2>
            <p className="text-[15px] text-[#4B425C] leading-relaxed">
              [Editable placeholder — State the official mission covering product quality focus, colour innovation, dealer partnership, and customer guidance.]
            </p>
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="bg-[#1A1046] text-white py-16 sm:py-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-[#E9007E] mb-2">04. Our Brand Values</p>
          <h2 className="font-display text-3xl sm:text-4xl mb-12 max-w-2xl">
            Principles that guide every colour and finish
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            {BRAND_VALUES.map((val, i) => (
              <div key={val.title} className="pt-5 border-t border-white/20">
                <p className="text-xs font-mono text-[#F487C2] mb-2 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="text-base font-semibold text-white">{val.title}</h3>
                <p className="text-sm text-white/75 mt-2 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment to Customers */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 min-h-[280px]">
            <div className="h-full rounded-xl overflow-hidden bg-[#EFEBF5]">
              <SafeImage
                src={BRAND_CONFIG.media.roomKitchenModern}
                alt="Modern painted kitchen interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <p className="text-xs font-semibold text-[#8A2A92]">
              05. Our Commitment to Customers
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-[#1A1046] leading-tight">
              Clarity from shade discovery to final brushstroke
            </h2>
            <p className="text-[15px] text-[#4B425C] leading-relaxed">
              We aim to keep every interaction transparent — offering easy digital shade exploration, realistic visual previews, clear product categories, and accessible dealer support across your painting journey.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate('/colours')}
                className="px-5 py-2.5 rounded-md bg-[#1A1046] hover:bg-[#311A66] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
              >
                Explore Colours <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-5 py-2.5 rounded-md border border-[#1A1046] text-[#1A1046] hover:bg-[#1A1046] hover:text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
