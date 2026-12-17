export type ServiceCategory = 'cabelos' | 'unhas' | 'estetica';

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  name: string;
  subtitle: string;
  description: string;
  highlight?: string;
  priceLabel?: string;
}

export interface GallerySlot {
  id: string;
  category: string;
  title: string;
  suggestion: string;
  aspect: 'portrait' | 'square' | 'wide';
  tone: 'ivory' | 'blush' | 'gold';
  /** Substitua por "/images/foto.jpg" quando tiver as fotos reais do salão */
  imageSrc?: string;
}

export const SALON_CONFIG = {
  brandName: 'Unique Salon',
  tagline: 'Cabeleireiro & Estética',
  bioHeadline: 'O seu salão de beleza completo em Lisboa',
  instagramHandle: '@unique_salon11',
  instagramUrl: 'https://www.instagram.com/unique_salon11/',
  threadsUrl: 'https://www.threads.com/@unique_salon11',
  whatsappNumber: '351937588755',
  whatsappDisplay: '+351 937 588 755',
  email: 'contacto@uniquesalon.pt',
  googleRating: {
    score: '4,7',
    reviewsCount: 73,
  },
  location: {
    city: 'Lisboa, Portugal',
    neighborhood: 'Alameda',
    landmark: 'A apenas 3 minutos a pé do Metro da Alameda',
    streetAddress: 'Av. Almirante Reis 189A, 1000-048 Lisboa',
    mapsUrl:
      'https://www.google.com/maps/place/Unique+salon/@38.7354559,-9.1368463,17z/data=!3m1!4b1!4m6!3m5!1s0xd193390636c6c91:0x83a1f9e811d26e36!8m2!3d38.7354559!4d-9.1342714!16s%2Fg%2F11l71pb4z6',
  },
  hours: [
    { days: 'Segunda a Sexta', time: '10h00 às 20h00' },
    { days: 'Sábado', time: '09h00 às 19h00' },
    { days: 'Domingo', time: 'Encerrado' },
  ],
  legal: {
    entityName: 'Unique Salon — Cabeleireiro & Estética',
    responsible: 'Unique Salon (Lisboa, Portugal)',
    lastUpdated: 'Dezembro de 2026',
  },
} as const;

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SALON_CONFIG.whatsappNumber}?text=${encoded}`;
}

export const COMBO_CAMPAIGN = {
  badge: 'Campanha Especial',
  title: 'Combo Iluminação Completa',
  subtitle: 'Madeixas ou Moreno Iluminado com acabamento de salão boutique',
  price: '100,00€',
  includes: [
    'Madeixas ou Moreno Iluminado personalizado',
    'Matização para o tom exato e brilho espelhado',
    'Tratamento nutritivo de proteção da fibra',
    'Brushing com finalização impecável',
  ],
  note: 'Vagas limitadas por semana. Avaliação rápida pelo WhatsApp ou Instagram antes da marcação.',
  whatsappMessage:
    'Olá Unique Salon! Vi o site e gostaria de marcar a Campanha Combo Especial (100€) de Madeixas / Moreno Iluminado.',
};

export const SERVICES: ServiceItem[] = [
  // CABELOS
  {
    id: 'madeixas-moreno',
    category: 'cabelos',
    name: 'Madeixas & Moreno Iluminado',
    subtitle: 'Iluminação natural sob medida',
    description:
      'Técnicas personalizadas para criar dimensão, leveza e contraste suave sem marcar a raiz, respeitando a saúde do fio.',
    highlight: 'Mais procurado',
    priceLabel: 'Combo Especial 100€',
  },
  {
    id: 'loiro-perfeito',
    category: 'cabelos',
    name: 'Loiro Iluminado & Perfeito',
    subtitle: 'Brilho intenso e fios saudáveis',
    description:
      'Descoloração controlada com proteção capilar e matização de precisão para um loiro luminoso, sedoso e com aspeto saudável.',
  },
  {
    id: 'coloracao-acobreado',
    category: 'cabelos',
    name: 'Coloração & Ruivo Acobreado',
    subtitle: 'A cor certa transforma o olhar',
    description:
      'Coloração vibrante e cobertura uniforme — do castanho rico ao acobreado luminoso — pensada para realçar o seu tom de pele.',
  },
  {
    id: 'mega-hair',
    category: 'cabelos',
    name: 'Mega Hair Ponto Americano em Madeixas',
    subtitle: 'Alongamento capilar natural',
    description:
      'Mais volume, comprimento e movimento com acabamento discreto e resultado muito natural, integrado na cor do seu cabelo.',
    highlight: 'Especialidade',
  },
  {
    id: 'tratamento-brushing',
    category: 'cabelos',
    name: 'Matização, Tratamentos & Brushing',
    subtitle: 'Cuidado e finalização',
    description:
      'Protocolos de reconstrução, nutrição profunda, matização de manutenção e brushing ou ondas para eventos e dia a dia.',
  },

  // UNHAS
  {
    id: 'manicure-gel',
    category: 'unhas',
    name: 'Manicure & Verniz Gel',
    subtitle: 'Acabamento limpo e duradouro',
    description:
      'Cuticulagem cuidada e aplicação de verniz gel com paleta atualizada — dos nudes clássicos aos tons marcantes da estação.',
  },
  {
    id: 'nail-art',
    category: 'unhas',
    name: 'Nail Art & Novas Trends',
    subtitle: 'Detalhes que chamam atenção',
    description:
      'Designs minimalistas, francesinhas modernas, poás e tendências do momento feitos com precisão para combinar com o seu estilo.',
    highlight: 'Tendência',
  },

  // ESTÉTICA
  {
    id: 'massagens',
    category: 'estetica',
    name: 'Massagens (Relaxante & Linfática)',
    subtitle: 'Bem-estar e leveza corporal',
    description:
      'Sessões de massagem relaxante e drenagem linfática focadas no alívio de tensões, redução de retenção de líquidos e bem-estar imediato.',
    highlight: 'Bem-estar',
  },
  {
    id: 'depilacao',
    category: 'estetica',
    name: 'Depilação a Laser',
    subtitle: 'Packs corpo completo',
    description:
      'Depilação a laser segura e eficaz com packs de corpo completo: Mulher por 50€ e Homem por 75€, respeitando cada tipo de pele.',
    highlight: 'Packs Laser',
    priceLabel: 'Mulher 50€ · Homem 75€',
  },
  {
    id: 'remocao-laser-tatuagens',
    category: 'estetica',
    name: 'Remoção a Laser de Tatuagens',
    subtitle: 'Tecnologia laser especializada',
    description:
      'Remoção e clareamento progressivo de tatuagens com laser, mediante avaliação prévia para definir o protocolo e o número de sessões ideal.',
    highlight: 'Laser',
    priceLabel: 'A partir de 50€',
  },
  {
    id: 'limpeza-pele',
    category: 'estetica',
    name: 'Limpeza de Pele Profunda',
    subtitle: 'Pele renovada e luminosa',
    description:
      'Higienização completa, extração cuidadosa e hidratação calmante para devolver viço, textura uniforme e frescura ao rosto.',
  },
];

export const GALLERY_SLOTS: GallerySlot[] = [
  {
    id: 'g1',
    category: 'Cabelos',
    title: 'Loiro Perfeito & Brilho Intenso',
    suggestion: 'Iluminação natural com fios saudáveis no Unique Salon',
    aspect: 'portrait',
    tone: 'gold',
    imageSrc: 'images/loiro-iluminado.jpg',
  },
  {
    id: 'g2',
    category: 'Unhas',
    title: 'Nail Art & Trends da Estação',
    suggestion: 'Manicure criativa e acabamentos de tendência',
    aspect: 'portrait',
    tone: 'blush',
    imageSrc: 'images/unhas-trends.jpg',
  },
  {
    id: 'g3',
    category: 'Cabelos',
    title: 'Ruivo Acobreado Vibrante',
    suggestion: 'A cor certa transforma, ilumina e realça a sua beleza',
    aspect: 'portrait',
    tone: 'ivory',
    imageSrc: 'images/ruivo-acobreado.jpg',
  },
  {
    id: 'g4',
    category: 'Especialidade',
    title: 'Mega Hair Ponto Americano',
    suggestion: 'Mais volume, comprimento e acabamento muito natural',
    aspect: 'portrait',
    tone: 'gold',
    imageSrc: 'images/mega-hair.jpg',
  },
  {
    id: 'g5',
    category: 'O Espaço',
    title: 'Unique Salon · Alameda, Lisboa',
    suggestion: 'A 3 minutos a pé do Metro da Alameda',
    aspect: 'portrait',
    tone: 'blush',
    imageSrc: 'images/salao-alameda.jpg',
  },
  {
    id: 'g6',
    category: 'Transformação',
    title: 'Iluminação & Glow Up',
    suggestion: 'Ondas luminosas e tratamento para fios sedosos',
    aspect: 'portrait',
    tone: 'ivory',
    imageSrc: 'images/glow-up-verao.jpg',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Mariana S.',
    service: 'Moreno Iluminado · Combo 100€',
    quote:
      'Fiquei apaixonada pelo brilho e pela naturalidade das madeixas. O cabelo saiu muito macio e o atendimento faz-nos sentir em casa.',
  },
  {
    id: 't2',
    name: 'Beatriz L.',
    service: 'Mega Hair Ponto Americano',
    quote:
      'Ninguém acredita que é alongamento de tão natural que ficou. A cor bateu exatamente com o meu cabelo e a localização perto da Alameda é ótima.',
  },
  {
    id: 't3',
    name: 'Inês C.',
    service: 'Unhas & Limpeza de Pele',
    quote:
      'Adoro poder resolver cabelo, unhas e estética no mesmo sítio. Tudo impecável, limpo e muito atento às novas tendências.',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Como faço para fazer a minha marcação?',
    answer:
      'Pode marcar diretamente pelo botão de WhatsApp aqui no site ou enviar mensagem privada no Instagram @unique_salon11. Respondemos com os horários disponíveis no próprio dia.',
  },
  {
    question: 'Onde fica exatamente o Unique Salon?',
    answer:
      'Estamos na Av. Almirante Reis 189A, 1000-048 Lisboa — a apenas 3 minutos a pé da estação de Metro da Alameda (linhas Verde e Vermelha), com acesso fácil de qualquer ponto da cidade.',
  },
  {
    question: 'O Combo Especial de 100€ serve para qualquer cabelo?',
    answer:
      'O combo inclui Madeixas ou Moreno Iluminado + Matização + Tratamento + Brushing. Envie uma fotografia atual do seu cabelo pelo WhatsApp ou DM para confirmarmos o diagnóstico ideal.',
  },
  {
    question: 'Posso combinar cabelo, unhas e estética na mesma visita?',
    answer:
      'Sim! Somos um salão completo (Cabelo, Unhas e Estética). Ao marcar, indique os serviços pretendidos para reservarmos o seu bloco seguido com tranquilidade.',
  },
];
