import React from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { SALON_CONFIG } from '../config/salon';

interface CookieBannerProps {
  visible: boolean;
  onAcceptAll: () => void;
  onAcceptEssential: () => void;
  onOpenPrivacy: () => void;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  visible,
  onAcceptAll,
  onAcceptEssential,
  onOpenPrivacy,
}) => {
  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Aviso de privacidade e cookies"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-2xl border border-[#C5A059]/40 bg-[#FAF7F2]/98 p-5 shadow-2xl backdrop-blur-md sm:p-6"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9E7B38]" />
          <div className="text-xs leading-relaxed text-[#544B46]">
            <p className="font-semibold text-[#231F1D]">
              A sua privacidade é importante para nós (RGPD)
            </p>
            <p className="mt-1">
              Utilizamos cookies essenciais para garantir o funcionamento rápido deste
              site e guardar a sua escolha de consentimento. Pode consultar os detalhes
              na nossa{' '}
              <button
                type="button"
                onClick={onOpenPrivacy}
                className="font-medium text-[#9E7B38] underline underline-offset-2 hover:text-[#231F1D]"
              >
                Política de Privacidade
              </button>
              .
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <button
            type="button"
            onClick={onAcceptEssential}
            className="rounded-full border border-[#C5A059]/45 bg-white px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#231F1D] transition-colors hover:border-[#9E7B38]"
          >
            Apenas essenciais
          </button>
          <button
            type="button"
            onClick={onAcceptAll}
            className="rounded-full bg-[#231F1D] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#9E7B38]"
          >
            Aceitar tudo
          </button>
        </div>
      </div>
    </div>
  );
};

interface LegalModalProps {
  activeTab: 'privacy' | 'terms' | null;
  onChangeTab: (tab: 'privacy' | 'terms') => void;
  onClose: () => void;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  activeTab,
  onChangeTab,
  onClose,
}) => {
  if (!activeTab) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activeTab === 'privacy' ? 'Política de Privacidade' : 'Termos de Uso'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F1D]/60 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative max-h-[85vh] w-full max-w-2xl overflow-hidden rounded-3xl border border-[#C5A059]/35 bg-[#FAF7F2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#C5A059]/20 px-6 py-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onChangeTab('privacy')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeTab === 'privacy'
                  ? 'bg-[#231F1D] text-white'
                  : 'text-[#645A54] hover:text-[#231F1D]'
              }`}
            >
              Privacidade (RGPD)
            </button>
            <button
              type="button"
              onClick={() => onChangeTab('terms')}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                activeTab === 'terms'
                  ? 'bg-[#231F1D] text-white'
                  : 'text-[#645A54] hover:text-[#231F1D]'
              }`}
            >
              Termos de Uso
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela legal"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C5A059]/30 text-[#231F1D] hover:bg-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[68vh] space-y-4 overflow-y-auto px-6 py-6 text-sm leading-relaxed text-[#544B46]">
          {activeTab === 'privacy' ? (
            <>
              <h3 className="font-editorial text-2xl font-medium text-[#231F1D]">
                Política de Privacidade &amp; Proteção de Dados (RGPD)
              </h3>
              <p className="text-xs text-[#8B7D74]">
                Última atualização: {SALON_CONFIG.legal.lastUpdated}
              </p>
              <p>
                O <strong>{SALON_CONFIG.legal.entityName}</strong> respeita a sua
                privacidade e trata os dados pessoais em conformidade com o Regulamento
                Geral sobre a Proteção de Dados (Regulamento (UE) 2016/679 — RGPD) e a
                legislação portuguesa aplicável.
              </p>
              <h4 className="font-semibold text-[#231F1D]">1. Dados recolhidos</h4>
              <p>
                Este website é informativo e não recolhe dados pessoais automaticamente
                em formulários internos. Ao clicar nos botões de agendamento (WhatsApp ou
                Instagram), será redirecionado para essas plataformas externas, onde os
                dados que partilhar voluntariamente (nome, contacto e serviço desejado)
                serão utilizados exclusivamente para responder ao seu pedido e gerir a
                sua marcação.
              </p>
              <h4 className="font-semibold text-[#231F1D]">2. Cookies</h4>
              <p>
                Guardamos apenas a sua preferência de consentimento no armazenamento
                local do navegador (`localStorage`), sem venda nem partilha de dados com
                terceiros para fins publicitários sem o seu consentimento prévio.
              </p>
              <h4 className="font-semibold text-[#231F1D]">3. Direitos do titular</h4>
              <p>
                Tem direito de acesso, retificação, apagamento, limitação e oposição ao
                tratamento dos seus dados pessoais, podendo exercê-los a qualquer momento
                através de {SALON_CONFIG.email} ou diretamente junto do salão.
              </p>
            </>
          ) : (
            <>
              <h3 className="font-editorial text-2xl font-medium text-[#231F1D]">
                Termos de Uso
              </h3>
              <p className="text-xs text-[#8B7D74]">
                Última atualização: {SALON_CONFIG.legal.lastUpdated}
              </p>
              <p>
                Ao aceder ao website oficial do{' '}
                <strong>{SALON_CONFIG.legal.entityName}</strong>, concorda com as
                condições abaixo descritas.
              </p>
              <h4 className="font-semibold text-[#231F1D]">1. Serviços e campanhas</h4>
              <p>
                As descrições de serviços e campanhas promocionais (incluindo o Combo
                Especial de 100,00€) têm caráter informativo e estão sujeitas a
                disponibilidade de agenda e avaliação técnica prévia do cabelo ou pele.
              </p>
              <h4 className="font-semibold text-[#231F1D]">2. Marcações</h4>
              <p>
                Os horários só são considerados confirmados após resposta da equipa do
                Unique Salon via WhatsApp ou mensagem direta no Instagram{' '}
                {SALON_CONFIG.instagramHandle}. Em caso de imprevisto, agradecemos aviso
                prévio para remarcação.
              </p>
              <h4 className="font-semibold text-[#231F1D]">3. Propriedade intelectual</h4>
              <p>
                A marca, o emblema Unique Salon, os textos e o design deste website são
                propriedade exclusiva do salão e não podem ser reproduzidos sem
                autorização.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
