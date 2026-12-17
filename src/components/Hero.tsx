import React from 'react';
import { MapPin, Clock, Sparkles, MessageCircle, Instagram, ArrowUpRight } from 'lucide-react';
import { PhotoFrame } from './PhotoFrame';
import { AnimatedHeadline } from './AnimatedHeadline';
import { SALON_CONFIG, getWhatsAppUrl } from '../config/salon';

export const Hero: React.FC = () => {
  const whatsappHref = getWhatsAppUrl(
    'Olá Unique Salon! Vim pelo site e gostaria de fazer uma marcação.'
  );

  return (
    <section id="topo" className="relative overflow-hidden pb-16 pt-10 sm:pb-24 sm:pt-14">
      {/* Fundo suave editorial */}
      <div className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#EAD8D2]/55 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-[320px] w-[320px] rounded-full bg-[#DFC488]/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Coluna de Texto */}
        <div className="lg:col-span-6">
          <div
            style={{ animationDelay: '40ms' }}
            className="animate-hero-item inline-flex items-center gap-2 rounded-full border border-[#C5A059]/35 bg-white/80 px-4 py-1.5 text-xs font-medium text-[#7D602B] shadow-sm"
          >
            <MapPin className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>Lisboa · A 3 min do Metro da Alameda</span>
          </div>

          <AnimatedHeadline
            segments={[
              { text: 'A sua beleza, ' },
              { text: 'iluminada', highlight: true },
              { text: ' com cuidado único.' },
            ]}
            className="font-editorial mt-6 text-4xl font-medium leading-[1.08] tracking-tight text-[#231F1D] sm:text-5xl lg:text-[3.75rem]"
          />

          <p
            style={{ animationDelay: '520ms' }}
            className="animate-hero-item mt-5 max-w-xl text-base leading-relaxed text-[#645A54] sm:text-lg"
          >
            O seu salão de beleza completo em Lisboa — especialista em{' '}
            <strong className="font-medium text-[#231F1D]">
              Madeixas, Moreno Iluminado, Loiro Perfeito, Mega Hair, Unhas, Massagens, Depilação e Remoção a Laser de Tatuagens
            </strong>
            . Um espaço acolhedor pensado para realçar a sua autoestima em cada detalhe.
          </p>

          {/* CTAs Principais */}
          <div
            style={{ animationDelay: '680ms' }}
            className="animate-hero-item mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#231F1D] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#FAF7F2] shadow-[0_14px_30px_-14px_rgba(35,31,29,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#9E7B38]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              Marcar no WhatsApp
            </a>
            <a
              href={SALON_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#C5A059]/45 bg-white/85 px-6 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-[#231F1D] transition-all hover:-translate-y-0.5 hover:border-[#9E7B38] hover:bg-white"
            >
              <Instagram className="h-4 w-4 shrink-0 text-[#9E7B38]" />
              Instagram DM
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#9E7B38]" />
            </a>
          </div>

          {/* Info Bar */}
          <div className="mt-10 grid grid-cols-1 gap-4 border-t border-[#C5A059]/25 pt-6 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAD8D2]/60 text-[#9E7B38]">
                <Clock className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#231F1D]">
                  Horário de Atendimento
                </p>
                <p className="mt-0.5 text-xs text-[#645A54]">
                  Seg a Sex: 10h–20h · Sáb: 9h–19h
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3ECE2] text-[#9E7B38]">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#231F1D]">
                  Campanha em Destaque
                </p>
                <a
                  href="#combo"
                  className="mt-0.5 inline-block text-xs font-medium text-[#9E7B38] underline decoration-[#C5A059]/50 underline-offset-4 hover:text-[#231F1D]"
                >
                  Combo Iluminação Completa · 100,00€
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Coluna Visual Editorial */}
        <div
          style={{ animationDelay: '280ms' }}
          className="animate-hero-item relative lg:col-span-6"
        >
          <div className="relative mx-auto max-w-md lg:max-w-none">
            <PhotoFrame
              category="Destaque · @unique_salon11"
              title="Loiro & Moreno Iluminado"
              suggestion="Resultado real de iluminação e ondas no Unique Salon, Lisboa."
              imageSrc="images/hero-loiro.jpg"
              aspect="hero"
              tone="gold"
              className="shadow-[0_30px_70px_-30px_rgba(120,90,40,0.32)]"
            />

            {/* Card Boutique abaixo da moldura (sem sobrepor a legenda) */}
            <div className="editorial-card mt-4 flex flex-col justify-between gap-2 rounded-2xl p-5 shadow-md sm:flex-row sm:items-center">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9E7B38]">
                  Cabelo · Unhas · Estética
                </p>
                <p className="font-editorial mt-0.5 text-xl font-medium text-[#231F1D]">
                  Tudo num só espaço
                </p>
              </div>
              <p className="max-w-xs text-xs leading-relaxed text-[#645A54]">
                Atendimento próximo, técnicas atuais e brilho saudável do início ao fim.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
