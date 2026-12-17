import React, { useState } from 'react';
import {
  MapPin,
  Clock,
  MessageCircle,
  Instagram,
  ChevronDown,
  TrainFront,
  ArrowUpRight,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { Reveal } from './Reveal';
import { FAQ_ITEMS, SALON_CONFIG, getWhatsAppUrl } from '../config/salon';

interface LocationFaqFooterProps {
  onOpenLegal: (tab: 'privacy' | 'terms') => void;
  onOpenCookieBanner: () => void;
}

export const LocationFaqFooter: React.FC<LocationFaqFooterProps> = ({
  onOpenLegal,
  onOpenCookieBanner,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const whatsappHref = getWhatsAppUrl(
    'Olá Unique Salon! Vim pelo site e gostaria de fazer uma marcação.'
  );

  return (
    <>
      {/* Localização & Horário */}
      <section id="localizacao" className="bg-[#F3ECE2]/75 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9E7B38]">
                Onde Estamos
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#231F1D] sm:text-5xl">
                No coração da Alameda,{' '}
                <span className="italic text-[#9E7B38]">em Lisboa</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#645A54] sm:text-base">
                Fácil de chegar de metro ou a pé: estamos a apenas 3 minutos da estação
                de Metro da Alameda, prontos para a receber num ambiente luminoso e
                descontraído.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3.5 rounded-2xl border border-[#C5A059]/25 bg-white/85 p-4">
                  <TrainFront className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7B38]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#231F1D]">
                      Acesso Rápido
                    </p>
                    <p className="mt-1 text-sm text-[#645A54]">
                      {SALON_CONFIG.location.landmark}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-2xl border border-[#C5A059]/25 bg-white/85 p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7B38]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#231F1D]">
                      Morada
                    </p>
                    <p className="mt-1 text-sm text-[#645A54]">
                      {SALON_CONFIG.location.streetAddress}
                    </p>
                    <p className="mt-1 text-xs text-[#8B7D74]">
                      Tel. / WhatsApp: {SALON_CONFIG.whatsappDisplay} ·{' '}
                      <span className="font-medium text-[#9E7B38]">
                        ★ {SALON_CONFIG.googleRating.score} no Google ({SALON_CONFIG.googleRating.reviewsCount} avaliações)
                      </span>
                    </p>
                    <a
                      href={SALON_CONFIG.location.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#9E7B38] hover:text-[#231F1D]"
                    >
                      Abrir no Google Maps
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Cartão de Horários e Marcação */}
            <Reveal delay={120} className="lg:col-span-6">
              <div className="h-full rounded-3xl border border-[#C5A059]/30 bg-[#FAF7F2] p-7 shadow-sm sm:p-9">
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#9E7B38]" />
                  <h3 className="font-editorial text-2xl font-medium text-[#231F1D]">
                    Horário &amp; Marcações
                  </h3>
                </div>

                <dl className="mt-6 divide-y divide-[#C5A059]/20">
                  {SALON_CONFIG.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex items-center justify-between py-3.5 text-sm"
                    >
                      <dt className="font-medium text-[#231F1D]">{row.days}</dt>
                      <dd className="text-[#645A54]">{row.time}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 rounded-2xl bg-[#EAD8D2]/45 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#6E493F]">
                    Faça a sua marcação connosco
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5C4E49]">
                    Escolha o canal que preferir — respondemos rapidamente para confirmar
                    o melhor dia e hora para si.
                  </p>
                  <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#231F1D] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#9E7B38]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      WhatsApp
                    </a>
                    <a
                      href={SALON_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-[#C5A059]/45 bg-white px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#231F1D] transition-colors hover:border-[#9E7B38]"
                    >
                      <Instagram className="h-4 w-4 text-[#9E7B38]" />
                      Instagram DM
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.26em] text-[#9E7B38]">
              Perguntas Frequentes
            </span>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#231F1D] sm:text-4xl">
              Tudo o que precisa saber antes da sua visita
            </h2>
          </Reveal>

          <div className="mt-10 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#C5A059]/25 bg-white/80"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                  >
                    <span className="font-editorial text-xl font-medium text-[#231F1D]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#9E7B38] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#C5A059]/15 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#645A54]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="border-t border-[#C5A059]/25 bg-[#231F1D] text-[#E6DFD7]">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-12 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="flex items-center gap-4">
              <BrandLogo size={54} />
              <div>
                <p className="font-editorial text-2xl font-medium text-[#FAF7F2]">
                  {SALON_CONFIG.brandName}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#DFC488]">
                  {SALON_CONFIG.tagline} · Lisboa
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs">
              <a
                href={SALON_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#E6DFD7] transition-colors hover:text-[#DFC488]"
              >
                Instagram ({SALON_CONFIG.instagramHandle})
              </a>
              <button
                type="button"
                onClick={() => onOpenLegal('privacy')}
                className="text-[#E6DFD7] transition-colors hover:text-[#DFC488]"
              >
                Política de Privacidade (RGPD)
              </button>
              <button
                type="button"
                onClick={() => onOpenLegal('terms')}
                className="text-[#E6DFD7] transition-colors hover:text-[#DFC488]"
              >
                Termos de Uso
              </button>
              <button
                type="button"
                onClick={onOpenCookieBanner}
                className="text-[#E6DFD7] transition-colors hover:text-[#DFC488]"
              >
                Preferências de Cookies
              </button>
            </div>
          </div>

          <div className="mt-8 border-t border-white/10 pt-6 text-xs text-[#A99F97] sm:flex sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SALON_CONFIG.legal.entityName}. Todos os
              direitos reservados.
            </p>
            <p className="mt-2 sm:mt-0">
              Av. Almirante Reis 189A, Lisboa · Seg–Sex 10h–20h · Sáb 9h–19h
            </p>
          </div>
        </div>
      </footer>

      {/* Botão flutuante discreto de WhatsApp */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Marcar pelo WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#231F1D] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF7F2] shadow-xl ring-1 ring-[#C5A059]/45 transition-all hover:-translate-y-0.5 hover:bg-[#9E7B38]"
      >
        <MessageCircle className="h-4 w-4 text-[#E6CC8C]" />
        <span className="hidden sm:inline">Marcar</span>
      </a>
    </>
  );
};
