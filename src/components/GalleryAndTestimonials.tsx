import React from 'react';
import { Instagram, Star, ArrowUpRight } from 'lucide-react';
import { PhotoFrame } from './PhotoFrame';
import { Reveal } from './Reveal';
import { GALLERY_SLOTS, TESTIMONIALS, SALON_CONFIG } from '../config/salon';

export const GalleryAndTestimonials: React.FC = () => {
  return (
    <section id="galeria" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho Galeria */}
        <Reveal className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9E7B38]">
              Portfólio &amp; Ambiente
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#231F1D] sm:text-5xl">
              Transformações reais,{' '}
              <span className="italic text-[#9E7B38]">brilho natural</span>
            </h2>
          </div>

          <a
            href={SALON_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/40 bg-white/80 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#231F1D] transition-colors hover:border-[#9E7B38] hover:text-[#9E7B38]"
          >
            <Instagram className="h-4 w-4 text-[#9E7B38]" />
            Ver Reels em {SALON_CONFIG.instagramHandle}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Grid Editorial de Placeholders Elegantes */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_SLOTS.map((slot, idx) => (
            <Reveal key={slot.id} delay={(idx % 3) * 90}>
              <PhotoFrame
                category={slot.category}
                title={slot.title}
                suggestion={slot.suggestion}
                imageSrc={slot.imageSrc}
                aspect="portrait"
                tone={slot.tone}
              />
            </Reveal>
          ))}
        </div>

        {/* Feedbacks de Clientes */}
        <div className="mt-20">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9E7B38]">
              Feedbacks
            </span>
            <h3 className="font-editorial mt-2 text-3xl font-medium text-[#231F1D] sm:text-4xl">
              O carinho de quem passa pelo Unique Salon
            </h3>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 90} className="h-full">
                <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-[#C5A059]/22 bg-white/80 p-6">
                <div>
                  <div className="flex gap-1 text-[#C5A059]" aria-label="5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A413C]">
                    “{item.quote}”
                  </p>
                </div>

                <footer className="mt-5 border-t border-[#C5A059]/15 pt-4">
                  <p className="font-editorial text-lg font-semibold text-[#231F1D]">
                    {item.name}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#9E7B38]">
                    {item.service}
                  </p>
                </footer>
              </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
