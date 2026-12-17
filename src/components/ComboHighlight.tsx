import React from 'react';
import { Check, Sparkles, MessageCircle, Instagram } from 'lucide-react';
import { COMBO_CAMPAIGN, SALON_CONFIG, getWhatsAppUrl } from '../config/salon';
import { Reveal } from './Reveal';

export const ComboHighlight: React.FC = () => {
  const comboWhatsApp = getWhatsAppUrl(COMBO_CAMPAIGN.whatsappMessage);

  return (
    <section id="combo" className="py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-[#C5A059]/35 bg-gradient-to-br from-[#F4E6E1] via-[#EFE0D8] to-[#E9D3CA] p-7 shadow-[0_30px_70px_-35px_rgba(110,73,63,0.4)] sm:p-12 lg:p-14">
          {/* Brilho sutil */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-[#C5A059]/20 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C5A059]/45 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E6D2F]">
                <Sparkles className="h-3.5 w-3.5 text-[#C5A059]" />
                {COMBO_CAMPAIGN.badge}
              </div>

              <h2 className="font-editorial mt-5 text-3xl font-medium leading-tight text-[#231F1D] sm:text-5xl">
                {COMBO_CAMPAIGN.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5C4E49] sm:text-base">
                {COMBO_CAMPAIGN.subtitle}
              </p>

              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {COMBO_CAMPAIGN.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#231F1D]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/85 text-[#9E7B38] shadow-xs">
                      <Check className="h-3 w-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="mt-6 text-xs leading-relaxed text-[#6E5D57]">
                {COMBO_CAMPAIGN.note}
              </p>
            </div>

            {/* Caixa de Preço & Ação */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#C5A059]/35 bg-[#FAF7F2]/95 p-7 text-center shadow-lg">
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E7B38]">
                  Valor Promocional
                </p>
                <p className="font-editorial mt-2 text-5xl font-semibold text-[#231F1D] sm:text-6xl">
                  {COMBO_CAMPAIGN.price}
                </p>
                <p className="mt-2 text-xs text-[#645A54]">
                  Madeixas ou Moreno Iluminado completo
                </p>

                <div className="mt-6 flex flex-col gap-2.5">
                  <a
                    href={comboWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#231F1D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-all hover:bg-[#9E7B38]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Reservar Combo no WhatsApp
                  </a>
                  <a
                    href={SALON_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A059]/45 bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#231F1D] transition-colors hover:border-[#9E7B38]"
                  >
                    <Instagram className="h-4 w-4 text-[#9E7B38]" />
                    Pedir por DM ({SALON_CONFIG.instagramHandle})
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
};
