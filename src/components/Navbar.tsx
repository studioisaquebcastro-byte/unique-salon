import React, { useState } from 'react';
import { Menu, X, MessageCircle, Instagram } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SALON_CONFIG, getWhatsAppUrl } from '../config/salon';

const NAV_LINKS = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#combo', label: 'Combo 100€' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#localizacao', label: 'Localização' },
  { href: '#faq', label: 'Dúvidas' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappHref = getWhatsAppUrl(
    'Olá Unique Salon! Gostaria de agendar um horário.'
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#C5A059]/20 bg-[#FAF7F2]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Marca */}
        <a href="#topo" className="group flex items-center gap-3 focus:outline-none">
          <BrandLogo
            size={48}
            className="shrink-0 drop-shadow-[0_2px_6px_rgba(158,123,56,0.18)] transition-transform duration-300 group-hover:scale-105"
          />
          <div className="leading-tight">
            <span className="font-editorial block text-xl font-semibold tracking-wide text-[#231F1D] sm:text-2xl">
              {SALON_CONFIG.brandName}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-[#9E7B38]">
              {SALON_CONFIG.tagline}
            </span>
          </div>
        </a>

        {/* Navegação Desktop */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#544B46] transition-colors hover:text-[#9E7B38]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* CTAs Desktop */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SALON_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Unique Salon"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/35 text-[#645A54] transition-colors hover:border-[#9E7B38] hover:bg-white hover:text-[#9E7B38]"
          >
            <Instagram className="h-4 w-4" />
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#231F1D] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-[#FAF7F2] transition-all hover:bg-[#9E7B38]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Agendar
          </a>
        </div>

        {/* Botão Mobile */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A059]/35 text-[#231F1D] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="border-t border-[#C5A059]/20 bg-[#FAF7F2] px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-3.5" aria-label="Navegação mobile">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#231F1D] transition-colors hover:text-[#9E7B38]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-2.5 border-t border-[#C5A059]/20 pt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#231F1D] px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Agendar pelo WhatsApp
            </a>
            <a
              href={SALON_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C5A059]/45 bg-white px-5 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[#231F1D]"
            >
              <Instagram className="h-4 w-4 text-[#9E7B38]" />
              Mensagem no Instagram
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
