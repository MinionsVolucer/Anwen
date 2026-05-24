// Catálogo Anwen — fonte única de verdade para PDP, coleção, sacola, drawer e checkout.

export const SILHOUETTES = {
  'slip-dress':
    '<path d="M 120 80 L 180 80 L 195 130 L 205 360 L 95 360 L 105 130 Z" fill="#FBF7F2" opacity=".55"/>',
  'midi-dress':
    '<path d="M 110 90 L 190 90 L 200 200 L 240 360 L 60 360 L 100 200 Z" fill="#FBF7F2" opacity=".55"/>',
  'long-dress':
    '<path d="M 125 80 L 175 80 L 185 130 L 220 360 L 80 360 L 115 130 Z" fill="#FBF7F2" opacity=".6"/>',
  blazer:
    '<path d="M 90 100 L 210 100 L 230 180 L 220 360 L 80 360 L 70 180 Z" fill="#FBF7F2" opacity=".5"/><path d="M 150 100 L 150 360" stroke="#6B4F3F" stroke-width=".5" opacity=".3"/>',
  shirt:
    '<path d="M 150 90 C 120 90 110 130 115 170 C 118 200 130 240 130 290 L 130 360 L 170 360 L 170 290 C 170 240 182 200 185 170 C 190 130 180 90 150 90 Z" fill="#FBF7F2" opacity=".7"/>',
  'set-cropped':
    '<path d="M 110 90 L 190 90 L 200 180 L 100 180 Z" fill="#FBF7F2" opacity=".55"/><path d="M 100 200 L 200 200 L 220 360 L 80 360 Z" fill="#FBF7F2" opacity=".5"/>',
  pants:
    '<path d="M 120 90 L 180 90 L 180 180 L 200 360 L 100 360 L 120 180 Z" fill="#FBF7F2" opacity=".55"/><path d="M 150 90 L 150 360" stroke="#6B4F3F" stroke-width=".4" opacity=".3"/>',
  'set-knit':
    '<path d="M 100 100 L 200 100 L 210 180 L 90 180 Z" fill="#FBF7F2" opacity=".5"/><path d="M 110 200 L 190 200 L 200 360 L 100 360 Z" fill="#FBF7F2" opacity=".5"/>',
  top: '<path d="M 110 100 L 190 100 L 205 180 L 95 180 Z" fill="#FBF7F2" opacity=".55"/>',
  coat:
    '<path d="M 95 90 L 205 90 L 220 200 L 210 360 L 90 360 L 80 200 Z" fill="#FBF7F2" opacity=".5"/>',
  'set-blouse':
    '<path d="M 110 100 L 190 100 L 200 180 L 100 180 Z" fill="#FBF7F2" opacity=".55"/><path d="M 115 200 L 185 200 L 210 360 L 90 360 Z" fill="#FBF7F2" opacity=".5"/>',
  robe:
    '<path d="M 150 90 C 120 90 110 130 115 170 C 118 200 130 240 130 290 L 130 360 L 170 360 L 170 290 C 170 240 182 200 185 170 C 190 130 180 90 150 90 Z" fill="#FBF7F2" opacity=".7"/>',
};

// Unsplash CDN base — URLs ja sao photo IDs; opcoes de tamanho ficam em productImage()
const UN = (id) => `https://images.unsplash.com/photo-${id}`;

export const PRODUCTS = [
  {
    slug: 'olivia',
    name: 'Olívia',
    category: 'vestidos',
    categoryLabel: 'Vestido',
    meta: 'Slip dress em cetim de seda',
    price: 1290,
    tag: 'Novo',
    silhouette: 'slip-dress',
    gradient: ['#F2D7D5', '#E8C5B4'],
    gradientDir: 'vertical',
    image: UN('1601421415261-a22d30aa0eb8'),
    gallery: [
      UN('1601421415261-a22d30aa0eb8'),
      UN('1594019739447-6c8a1d744d61'),
      UN('1572004862713-255fc4866dad'),
    ],
    description:
      'Um slip dress que escorre como água sobre a pele. Caimento bias, alças finas reguláveis, decote em V suave. A peça para o jantar que importa — e para o domingo em casa.',
    composition: '100% cetim de seda · forro em cupro',
    care: 'Lavagem a seco · ferro morno do avesso',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'aurora',
    name: 'Aurora',
    category: 'vestidos',
    categoryLabel: 'Vestido',
    meta: 'Vestido midi de tricoline',
    price: 990,
    silhouette: 'midi-dress',
    gradient: ['#E4D3C3', '#F2D7D5'],
    gradientDir: 'diagonal',
    image: UN('1713629763763-ad3aa91f5dd4'),
    gallery: [
      UN('1713629763763-ad3aa91f5dd4'),
      UN('1759873821340-24189bde9922'),
      UN('1717632646740-7e6f5891dcbb'),
    ],
    description:
      'Vestido camisa em tricoline italiana, cintura marcada com cinto removível em couro vegetal. Mangas três quartos, comprimento midi. Atravessa estações.',
    composition: '100% tricoline de algodão italiano',
    care: 'Lavagem à mão · secagem horizontal · ferro a vapor',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'margot',
    name: 'Margot',
    category: 'alfaiataria',
    categoryLabel: 'Alfaiataria',
    meta: 'Blazer oversized · alfaiataria',
    price: 1890,
    tag: 'Edição limitada',
    silhouette: 'blazer',
    gradient: ['#F3D1BE', '#D4B89A'],
    gradientDir: 'vertical',
    image: UN('1747815065172-a3234582223e'),
    gallery: [
      UN('1747815065172-a3234582223e'),
      UN('1747817330504-58697901fb74'),
      UN('1598094545638-56c3c7e38b88'),
    ],
    description:
      'O blazer assinatura Anwen. Modelagem oversized contida, ombros estruturados, lapela fina entalhada. Forro em cetim cor de pele. Veste sobre nada ou sobre tudo.',
    composition: '78% lã virgem · 22% poliéster · forro em viscose',
    care: 'Lavagem a seco · cabide de madeira larga',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'liz',
    name: 'Liz',
    category: 'casual',
    categoryLabel: 'Casual chic',
    meta: 'Camisa em linho belga',
    price: 890,
    silhouette: 'shirt',
    gradient: ['#F5EDE2', '#D9C5AE'],
    gradientDir: 'vertical',
    image: UN('1713812956728-9b4bee399d13'),
    gallery: [
      UN('1713812956728-9b4bee399d13'),
      UN('1752825609278-f9696bc9d7bd'),
      UN('1686491730839-c6f71dd712b0'),
    ],
    description:
      'A white shirt perfeita — em linho belga premium. Mangas bufantes contidas, punho com botão duplo de madrepérola, gola suavizada. Para os dias em que você quer ser notada pelo que carrega, não pelo que veste.',
    composition: '100% linho belga',
    care: 'Lavagem à mão · ferro a vapor levemente úmida',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'diane',
    name: 'Diane',
    category: 'conjuntos',
    categoryLabel: 'Conjunto',
    meta: 'Conjunto cropped + saia em malha',
    price: 1190,
    silhouette: 'set-cropped',
    gradient: ['#F2D7D5', '#E4D3C3'],
    gradientDir: 'diagonal',
    image: UN('1759229874709-a8d0de083b91'),
    gallery: [
      UN('1759229874709-a8d0de083b91'),
      UN('1770294759055-2fddfc606537'),
      UN('1759229874786-6d0cc75d95be'),
    ],
    description:
      'Coordenado em malha canelada — cropped de alças finas e saia midi de cintura alta. Pode ser usado junto ou separado. Caimento que abraça sem apertar.',
    composition: '92% viscose · 8% elastano',
    care: 'Lavagem à mão · secagem horizontal · não torcer',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'camille',
    name: 'Camille',
    category: 'alfaiataria',
    categoryLabel: 'Alfaiataria',
    meta: 'Calça pantalona em linho',
    price: 890,
    silhouette: 'pants',
    gradient: ['#D9C5AE', '#D4B89A'],
    gradientDir: 'vertical',
    image: UN('1632282005753-29f80ed13c93'),
    gallery: [
      UN('1632282005753-29f80ed13c93'),
      UN('1594019756502-b8debb92f701'),
      UN('1741605037162-b1f475a4a4d3'),
    ],
    description:
      'Calça pantalona de cintura alta em linho belga. Pences delicadas na frente, barra ampla. Conversa com a camisa Liz, com o blazer Margot — ou sozinha, com sandália de tira fina.',
    composition: '100% linho belga',
    care: 'Lavagem à mão · ferro a vapor',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'suzy',
    name: 'Suzy',
    category: 'loungewear',
    categoryLabel: 'Loungewear',
    meta: 'Conjuntinho de tricô · loungewear',
    price: 1090,
    tag: 'Novo',
    silhouette: 'set-knit',
    gradient: ['#F3D1BE', '#F2D7D5'],
    gradientDir: 'diagonal',
    image: UN('1766056278792-d5b15656b7e8'),
    gallery: [
      UN('1766056278792-d5b15656b7e8'),
      UN('1759229874914-c1ffdb3ebd0c'),
      UN('1759229874681-39fb36b01e32'),
    ],
    description:
      'Conjuntinho de tricô em fio natural — top de alças finas e calça de cordão. Para os domingos lentos, para receber em casa, para o vôo internacional. Vestir bonito mesmo sem sair.',
    composition: '70% algodão · 30% modal',
    care: 'Lavagem à mão · secagem horizontal',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'vivienne',
    name: 'Vivienne',
    category: 'vestidos',
    categoryLabel: 'Vestido',
    meta: 'Vestido longo de cetim',
    price: 1690,
    silhouette: 'long-dress',
    gradient: ['#E8C5B4', '#D4B89A'],
    gradientDir: 'vertical',
    image: UN('1623580674393-edf6eb7090f8'),
    gallery: [
      UN('1623580674393-edf6eb7090f8'),
      UN('1776240742972-03db695dd0f1'),
      UN('1765229279773-b10038a84425'),
    ],
    description:
      'Vestido longo de cetim de seda — alças finas, decote reto, fenda discreta na lateral. A peça do casamento, da formatura, da noite que você vai querer lembrar.',
    composition: '100% cetim de seda · forro em cupro',
    care: 'Lavagem a seco · cabide acolchoado',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'elise',
    name: 'Elise',
    category: 'casual',
    categoryLabel: 'Casual chic',
    meta: 'Top de algodão pima',
    price: 390,
    silhouette: 'top',
    gradient: ['#F5EDE2', '#E8C5B4'],
    gradientDir: 'diagonal',
    image: UN('1690338235263-68f2c173b5cc'),
    gallery: [
      UN('1690338235263-68f2c173b5cc'),
      UN('1696202473623-50c1715227b4'),
      UN('1666358059751-3accf39c2d95'),
    ],
    description:
      'O top básico que não é básico. Algodão pima peruano, decote canoa, mangas curtas com costura francesa. Cabe em todo guarda-roupa.',
    composition: '100% algodão pima',
    care: 'Lavagem à máquina água fria · secagem natural',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'audrey',
    name: 'Audrey',
    category: 'alfaiataria',
    categoryLabel: 'Alfaiataria',
    meta: 'Trench coat em gabardine leve',
    price: 2290,
    silhouette: 'coat',
    gradient: ['#E4D3C3', '#D9C5AE'],
    gradientDir: 'vertical',
    image: UN('1692180142575-c31fcd106b5b'),
    gallery: [
      UN('1692180142575-c31fcd106b5b'),
      UN('1705092115047-89755a2d6dc0'),
      UN('1718837615361-912c983c7899'),
    ],
    description:
      'Trench coat em gabardine de algodão — corte clássico, cinto removível, dragonas discretas. Atemporal de verdade. A peça que você passará para sua filha.',
    composition: '100% gabardine de algodão · forro em viscose',
    care: 'Lavagem a seco · cabide largo de madeira',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'isadora',
    name: 'Isadora',
    category: 'conjuntos',
    categoryLabel: 'Conjunto',
    meta: 'Blusa de seda + calça pantalona',
    price: 1590,
    silhouette: 'set-blouse',
    gradient: ['#F3D1BE', '#E8C5B4'],
    gradientDir: 'diagonal',
    image: UN('1777123341066-c34a24b99188'),
    gallery: [
      UN('1777123341066-c34a24b99188'),
      UN('1704775991545-fc0507822fea'),
      UN('1580651214613-f4692d6d138f'),
    ],
    description:
      'Coordenado em seda pura — blusa de mangas longas com punho franzido e calça pantalona de cintura alta. Vestir-se de feminilidade, em duas peças.',
    composition: '100% seda pura',
    care: 'Lavagem a seco · ferro morno do avesso',
    sizes: ['PP', 'P', 'M', 'G', 'GG'],
  },
  {
    slug: 'mia',
    name: 'Mia',
    category: 'loungewear',
    categoryLabel: 'Loungewear',
    meta: 'Robe de cetim com cinto',
    price: 990,
    silhouette: 'robe',
    gradient: ['#F2D7D5', '#F3D1BE'],
    gradientDir: 'vertical',
    image: UN('1663016591029-a8962cfdcd8c'),
    gallery: [
      UN('1663016591029-a8962cfdcd8c'),
      UN('1770294759006-356f25f4f156'),
      UN('1766056278976-87f269e3b69c'),
    ],
    description:
      'Robe de cetim de seda — manga ampla, cinto na cintura, comprimento até o joelho. Para o café da manhã na varanda, para depois do banho, para se sentir cuidada.',
    composition: '100% cetim de seda',
    care: 'Lavagem a seco · ou lavagem à mão delicada',
    sizes: ['Único'],
  },
];

export const CATEGORIES = [
  { key: 'all', label: 'Todas' },
  { key: 'vestidos', label: 'Vestidos' },
  { key: 'conjuntos', label: 'Conjuntos' },
  { key: 'alfaiataria', label: 'Alfaiataria' },
  { key: 'casual', label: 'Casual chic' },
  { key: 'loungewear', label: 'Loungewear' },
];

export const FREE_SHIPPING_THRESHOLD = 1500;

export function findBySlug(slug) {
  return PRODUCTS.find((p) => p.slug === slug) || null;
}

export function formatPrice(value) {
  return (
    'R$ ' +
    value.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
  );
}

// Monta URL Unsplash com parametros de tamanho/qualidade. Aspect 3:4 por padrao.
// preset: 'card' | 'pdp' | 'thumb' | 'drawer' | 'bag' | 'summary' | 'ig'
export function productImage(urlOrProduct, preset = 'card') {
  const url = typeof urlOrProduct === 'string' ? urlOrProduct : urlOrProduct?.image;
  if (!url) return '';
  const sizes = {
    card:    { w: 600,  h: 800,  q: 80 },
    pdp:     { w: 1200, h: 1600, q: 85 },
    thumb:   { w: 300,  h: 400,  q: 80 },
    drawer:  { w: 220,  h: 300,  q: 80 },
    bag:     { w: 320,  h: 420,  q: 80 },
    summary: { w: 160,  h: 220,  q: 75 },
    ig:      { w: 400,  h: 400,  q: 80 },
  };
  const s = sizes[preset] || sizes.card;
  return `${url}?auto=format&fit=crop&w=${s.w}&h=${s.h}&q=${s.q}`;
}

// Renderiza o SVG da peça com gradient único por slug
export function productSVG(product, opts = {}) {
  const sil = SILHOUETTES[product.silhouette] || SILHOUETTES['slip-dress'];
  const gid = 'pg-' + product.slug + (opts.gid ? '-' + opts.gid : '');
  const [c1, c2] = product.gradient;
  const x2 = product.gradientDir === 'diagonal' ? '1' : '0';
  return (
    '<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs>' +
    '<linearGradient id="' +
    gid +
    '" x1="0" y1="0" x2="' +
    x2 +
    '" y2="1">' +
    '<stop offset="0%" stop-color="' +
    c1 +
    '"/>' +
    '<stop offset="100%" stop-color="' +
    c2 +
    '"/>' +
    '</linearGradient>' +
    '</defs>' +
    '<rect width="300" height="400" fill="url(#' +
    gid +
    ')"/>' +
    sil +
    '</svg>'
  );
}
