import officialLogo from '../assets/wow-fellowship-logo.webp';
import { BRAND } from '../utils/constants';

/**
 * Renders the official transparent WoW Fellowship logo without altering or cropping its mark.
 * On dark backgrounds (inverted), uses CSS invert so the transparent logo renders cleanly in white without a white box.
 */
export function BrandLogo({ logoUrl = '', inverted = false, sizeClass = 'h-20 sm:h-24', className = '' }) {
  const src = logoUrl || officialLogo;

  return (
    <span className={`inline-flex items-center ${className}`}>
      <img
        src={src}
        alt={BRAND.NAME}
        className={`${sizeClass} w-auto object-contain ${inverted ? 'invert' : ''}`}
      />
    </span>
  );
}
