import React, { useState } from 'react';
import { Scissors, Sparkles, Heart, MessageCircle } from 'lucide-react';
import { SERVICES, type ServiceCategory, getWhatsAppUrl } from '../config/salon';
import { Reveal } from './Reveal';

const CATEGORIES: {
  id: ServiceCategory;
  label: string;
  tagline: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'cabelos',
    label: 'Cabelos',
    tagline: 'Iluminação, cor, tratamentos e mega hair',
    icon: Scissors,
  },
  {
    id: 'unhas',
    label: 'Unhas',
    tagline: 'Manicure, verniz gel e nail art de tendência',
    icon: Sparkles,
  },
  {
    id: 'estetica',
    label: 'Estética',
    tagline: 'Massagens, depilação, remoção a laser de tatuagens e limpeza de pele',
    icon: Heart,
  },
];

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('cabelos');

  const filteredServices = SERVICES.filter((s) => s.category === activeCategory);
  const currentMeta = CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <section id="servicos" className="relative py-16 sm:py-24">
      <div className="gold-hairline mx-auto mb-16 h-px max-w-5xl" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9E7B38]">
            Menu de Serviços
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-medium text-[#231F1D] sm:text-5xl">
            Três pilares de beleza,{' '}
            <span className="italic text-[#9E7B38]">um só padrão</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#645A54] sm:text-base">
            Escolha a área de que pretende cuidar e faça a sua marcação diretamente
            connosco pelo WhatsApp ou Instagram.
          </p>
        </Reveal>

        {/* Tabs de Categorias */}
        <div
          className="mt-10 flex flex-wrap justify-center gap-3"
          role="tablist"
          aria-label="Categorias de serviços"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isActive = cat.id === activeCategory;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all ${
                  isActive
                    ? 'bg-[#231F1D] text-[#FAF7F2] shadow-md'
                    : 'border border-[#C5A059]/35 bg-white/80 text-[#544B46] hover:border-[#9E7B38] hover:text-[#231F1D]'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-[#E6CC8C]' : 'text-[#9E7B38]'}`} />
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-center text-xs uppercase tracking-[0.18em] text-[#8B7D74]">
          {currentMeta.tagline}
        </p>

        {/* Grid de Serviços */}
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => {
            const bookUrl = getWhatsAppUrl(
              `Olá Unique Salon! Gostaria de saber disponibilidade e valores para: ${service.name}.`
            );

            return (
              <Reveal key={service.id} delay={idx * 70} className="h-full">
                <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#C5A059]/25 bg-white/80 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/55 hover:shadow-[0_20px_45px_-25px_rgba(158,123,56,0.35)]">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#9E7B38]">
                      {service.subtitle}
                    </span>
                    {service.highlight && (
                      <span className="shrink-0 rounded-full bg-[#EAD8D2]/75 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#6E493F]">
                        {service.highlight}
                      </span>
                    )}
                  </div>

                  <h3 className="font-editorial mt-2 text-2xl font-medium leading-snug text-[#231F1D]">
                    {service.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#645A54]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C5A059]/15 pt-4">
                  {service.priceLabel ? (
                    <span className="text-xs font-semibold text-[#9E7B38]">
                      {service.priceLabel}
                    </span>
                  ) : (
                    <span className="text-xs text-[#8B7D74]">Sob avaliação</span>
                  )}

                  <a
                    href={bookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#231F1D] transition-colors group-hover:text-[#9E7B38]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#C5A059]" />
                    Marcar
                  </a>
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
