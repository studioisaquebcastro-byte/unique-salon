import React from 'react';
import { Camera } from 'lucide-react';

interface PhotoFrameProps {
  category: string;
  title: string;
  suggestion: string;
  imageSrc?: string;
  aspect?: 'portrait' | 'square' | 'wide' | 'hero';
  tone?: 'ivory' | 'blush' | 'gold';
  className?: string;
}

const ASPECT_CLASSES: Record<NonNullable<PhotoFrameProps['aspect']>, string> = {
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  wide: 'aspect-[16/10]',
  hero: 'aspect-[4/5] sm:aspect-[5/6]',
};

const TONE_CLASSES: Record<NonNullable<PhotoFrameProps['tone']>, string> = {
  ivory: 'from-[#F7F1E7] via-[#F2E8DC] to-[#E8DACB]',
  blush: 'from-[#F5EAE6] via-[#ECDAD4] to-[#E1C6BE]',
  gold: 'from-[#F6EFE1] via-[#EDE0C6] to-[#E0CCA4]',
};

/**
 * Moldura editorial elegante: renderiza a foto real quando `imageSrc` é informado,
 * ou exibe um espaço estilizado de revista boutique indicando qual foto inserir.
 */
export const PhotoFrame: React.FC<PhotoFrameProps> = ({
  category,
  title,
  suggestion,
  imageSrc,
  aspect = 'portrait',
  tone = 'ivory',
  className = '',
}) => {
  if (imageSrc) {
    return (
      <figure
        className={`group relative overflow-hidden rounded-2xl border border-[#C5A059]/25 bg-[#F3ECE2] ${ASPECT_CLASSES[aspect]} ${className}`}
      >
        <img
          src={imageSrc}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#231F1D]/75 via-[#231F1D]/25 to-transparent p-5 text-white">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#E6CC8C]">{category}</span>
          <p className="font-editorial mt-1 text-xl leading-tight">{title}</p>
        </figcaption>
      </figure>
    );
  }

  return (
    <div
      className={`group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#C5A059]/30 bg-gradient-to-br p-6 transition-all duration-500 hover:border-[#C5A059]/60 hover:shadow-[0_20px_50px_-24px_rgba(158,123,56,0.35)] ${TONE_CLASSES[tone]} ${ASPECT_CLASSES[aspect]} ${className}`}
    >
      {/* Moldura interna hairline */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/60" />

      {/* Decoração orgânica sutil */}
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/30 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-[#C5A059]/15 blur-2xl" />

      <div className="relative z-10 flex items-center justify-between">
        <span className="rounded-full border border-[#C5A059]/35 bg-white/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#8E6D2F] backdrop-blur-sm">
          {category}
        </span>
        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A059]/30 bg-white/70 text-[#9E7B38]">
          <Camera className="h-3.5 w-3.5" />
        </span>
      </div>

      {/* Monograma central marca d'água */}
      <div className="pointer-events-none relative z-10 my-auto flex flex-col items-center text-center">
        <span className="font-editorial text-6xl font-normal leading-none text-[#9E7B38]/25 transition-transform duration-500 group-hover:scale-105">
          U
        </span>
        <span className="mt-2 text-[10px] uppercase tracking-[0.28em] text-[#7A6B5D]/80">
          Espaço para foto real
        </span>
      </div>

      <div className="relative z-10 border-t border-[#C5A059]/20 pt-3.5">
        <p className="font-editorial text-xl font-medium leading-snug text-[#231F1D]">{title}</p>
        <p className="mt-1 text-xs leading-relaxed text-[#645A54]">{suggestion}</p>
      </div>
    </div>
  );
};
