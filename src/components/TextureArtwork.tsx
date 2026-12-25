import React from 'react';
import { TextureFinish } from '../data/content';
import { SafeImage } from './SafeImage';

interface TextureArtworkProps {
  texture: TextureFinish;
  className?: string;
}

/**
 * Renders the visual surface for each decorative texture finish.
 * Uses our generated Venetian marble plaster photograph for Marble Finishes
 * and richly layered procedural CSS/SVG artisanal surfaces for the remaining finishes.
 */
export const TextureArtwork: React.FC<TextureArtworkProps> = ({
  texture,
  className = '',
}) => {
  if (texture.image) {
    return (
      <div className={`relative overflow-hidden bg-[#EAE5EC] ${className}`}>
        <SafeImage
          src={texture.image}
          alt={texture.name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  switch (texture.variant) {
    case 'concrete':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'radial-gradient(ellipse at 25% 30%, #CBC8CE 0%, #ABA7B2 42%, #8A8692 100%)',
          }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-55 mix-blend-multiply" preserveAspectRatio="none" viewBox="0 0 400 300">
            <filter id="ovira-concrete">
              <feTurbulence type="fractalNoise" baseFrequency="0.035 0.05" numOctaves="4" seed="11" />
              <feColorMatrix type="saturate" values="0.1" />
            </filter>
            <rect width="100%" height="100%" filter="url(#ovira-concrete)" opacity="0.55" />
            <line x1="0" y1="150" x2="400" y2="150" stroke="#5A5662" strokeOpacity="0.18" strokeWidth="1" />
            <line x1="200" y1="0" x2="200" y2="300" stroke="#5A5662" strokeOpacity="0.14" strokeWidth="1" />
            <circle cx="38" cy="36" r="2.2" fill="#4F4B56" fillOpacity="0.35" />
            <circle cx="176" cy="36" r="2.2" fill="#4F4B56" fillOpacity="0.35" />
            <circle cx="224" cy="264" r="2.2" fill="#4F4B56" fillOpacity="0.35" />
            <circle cx="362" cy="264" r="2.2" fill="#4F4B56" fillOpacity="0.35" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-br from-white/25 via-transparent to-[#2D2A33]/35" />
        </div>
      );

    case 'metallic':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'linear-gradient(128deg, #3D224E 0%, #7C4F82 28%, #C4A2B5 48%, #5D3365 69%, #2E193E 100%)',
          }}
        >
          <div
            className="absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                'repeating-linear-gradient(108deg, rgba(255,255,255,0.16) 0px, rgba(255,255,255,0.02) 2px, rgba(0,0,0,0.08) 4px)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#1A1046]/45 via-white/15 to-transparent" />
        </div>
      );

    case 'sandstone':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'linear-gradient(160deg, #EBDCC5 0%, #D7BF9B 45%, #BA9B72 100%)',
          }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-45 mix-blend-multiply" preserveAspectRatio="none" viewBox="0 0 400 300">
            <filter id="ovira-sand">
              <feTurbulence type="fractalNoise" baseFrequency="0.015 0.14" numOctaves="3" seed="7" />
              <feColorMatrix type="saturate" values="0.3" />
            </filter>
            <rect width="100%" height="100%" filter="url(#ovira-sand)" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-r from-white/25 via-transparent to-[#705334]/25" />
        </div>
      );

    case 'rustic':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'radial-gradient(circle at 70% 25%, #DE926A 0%, #BC6642 46%, #883F25 100%)',
          }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-55 mix-blend-multiply" preserveAspectRatio="none" viewBox="0 0 400 300">
            <filter id="ovira-rustic">
              <feTurbulence type="turbulence" baseFrequency="0.025 0.045" numOctaves="4" seed="23" />
              <feColorMatrix type="saturate" values="0.4" />
            </filter>
            <rect width="100%" height="100%" filter="url(#ovira-rustic)" opacity="0.7" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-[#3D1B10]/35" />
        </div>
      );

    case 'contemporary':
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background: 'linear-gradient(135deg, #251B42 0%, #44316B 55%, #1F1736 100%)',
          }}
        >
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.09) 0px, rgba(255,255,255,0.09) 2px, rgba(0,0,0,0.22) 2px, rgba(0,0,0,0.03) 14px, transparent 14px, transparent 20px)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/18 via-transparent to-[#E9007E]/18" />
        </div>
      );

    case 'decorative':
    default:
      return (
        <div
          className={`relative overflow-hidden ${className}`}
          style={{
            background:
              'radial-gradient(ellipse at 20% 80%, #A93E83 0%, #5B246C 48%, #211246 100%)',
          }}
        >
          <svg className="absolute inset-0 w-full h-full opacity-45 mix-blend-screen" preserveAspectRatio="none" viewBox="0 0 400 300">
            <filter id="ovira-velvet">
              <feTurbulence type="fractalNoise" baseFrequency="0.014 0.024" numOctaves="3" seed="14" />
              <feColorMatrix type="saturate" values="0.2" />
            </filter>
            <rect width="100%" height="100%" filter="url(#ovira-velvet)" opacity="0.7" />
          </svg>
          <div className="absolute inset-0 bg-gradient-to-tl from-[#1A1046]/30 via-transparent to-white/15" />
        </div>
      );
  }
};
