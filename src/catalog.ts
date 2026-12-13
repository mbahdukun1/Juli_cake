import { strings } from './i18n';

export type Variant = {
  label: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  category: CategoryId;
  description: string;
  story: string;
  emoji: string;
  tint: string;
  tintDeep: string;
  images: string[];
  active: boolean;
  variants: Variant[];
  badge?: string;
  servings: string;
  readyIn: string;
  leadDays: number;
  storage: string;
  ingredients: string[];
  allergens: string[];
};

export type CategoryId = 'lapis' | 'bolu' | 'brownies' | 'minuman';

export const CATEGORIES: { id: CategoryId; label: string; emoji: string }[] = [
  { id: 'lapis', label: 'Lapis Legit', emoji: '🍰' },
  { id: 'bolu', label: 'Bolu & Cake', emoji: '🍞' },
  { id: 'brownies', label: 'Brownies', emoji: '🍫' },
  { id: 'minuman', label: 'Minuman', emoji: '☕' },
];

type SeedProduct = Omit<Product, 'images' | 'active'> & { photos: string[] };

const SEED: SeedProduct[] = [
  {
    id: 'lapis-legit-prune',
    name: 'Lapis Legit Prune',
    category: 'lapis',
    description: 'Lapis legit berlapis-lapis dengan buah prune utuh di tiap lapisan.',
    story:
      'Adonan kuning telur dipanggang selapis demi selapis, lalu buah prune disusun di antara lapisannya. Hasilnya lapis yang padat, wangi rempah, dengan rasa manis-asam prune di setiap potong. Cocok untuk hantaran Natal, Lebaran, dan Imlek.',
    emoji: '🍰',
    tint: '#F5E3C8',
    tintDeep: '#D9B07A',
    badge: 'Best Seller',
    servings: '1 loyang',
    readyIn: 'Pesan H-3',
    leadDays: 3,
    storage: 'Suhu ruang tertutup, lebih awet di chiller',
    ingredients: ['Kuning telur', 'Butter', 'Gula', 'Tepung terigu', 'Bumbu spekuk', 'Buah prune'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [{ label: '1 loyang', price: 0 }],
    photos: ['lapis-prune-1', 'lapis-prune-2', 'lapis-prune-3', 'lapis-duo'],
  },
  {
    id: 'lapis-legit-original',
    name: 'Lapis Legit Original',
    category: 'lapis',
    description: 'Lapis legit klasik, lapisan tipis rapat dengan aroma butter dan rempah.',
    story:
      'Versi polos tanpa isian, supaya rasa butter, kuning telur, dan bumbu spekuknya paling terasa. Setiap lapis dipanggang satu per satu sampai kecokelatan, jadi garis lapisannya terlihat jelas saat dipotong.',
    emoji: '🍰',
    tint: '#F7E7CB',
    tintDeep: '#E2C28B',
    servings: '1 loyang',
    readyIn: 'Pesan H-3',
    leadDays: 3,
    storage: 'Suhu ruang tertutup, lebih awet di chiller',
    ingredients: ['Kuning telur', 'Butter', 'Gula', 'Tepung terigu', 'Bumbu spekuk'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [{ label: '1 loyang', price: 0 }],
    photos: ['lapis-original-1', 'lapis-duo'],
  },
  {
    id: 'brownies-almond',
    name: 'Brownies Almond',
    category: 'brownies',
    description: 'Brownies panggang fudgy dengan taburan almond slice di atasnya.',
    story:
      'Brownies panggang dengan permukaan crinkle yang retak tipis, bagian dalamnya padat dan lembap. Ditabur almond slice yang ikut terpanggang sampai renyah dan harum.',
    emoji: '🍫',
    tint: '#E7D7C8',
    tintDeep: '#C0A184',
    badge: 'Favorit',
    servings: '1 loaf',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Suhu ruang 3 hari / chiller 1 minggu',
    ingredients: ['Dark chocolate', 'Butter', 'Telur', 'Gula', 'Tepung terigu', 'Almond slice'],
    allergens: ['Gluten', 'Telur', 'Susu', 'Kacang'],
    variants: [{ label: '1 loaf', price: 0 }],
    photos: ['brownies-almond-1', 'brownies-almond-2', 'brownies-almond-3', 'brownies-bolu-keju'],
  },
  {
    id: 'bolu-gulung',
    name: 'Bolu Gulung',
    category: 'bolu',
    description: 'Bolu lembut berlapis krim, pilih topping keju parut atau cokelat meses.',
    story:
      'Bolu sponge yang lembut dibalut krim lalu ditutup penuh dengan topping. Varian keju gurih-manis dengan keju parut melimpah, varian cokelat dibalut ganache dan meses. Pas untuk hantaran dan suguhan keluarga.',
    emoji: '🧀',
    tint: '#F5E7CD',
    tintDeep: '#DEC28B',
    servings: '1 roll',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Chiller, tahan 3 hari',
    ingredients: ['Telur', 'Tepung terigu', 'Gula', 'Butter', 'Keju cheddar', 'Cokelat meses'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [
      { label: 'Keju', price: 0 },
      { label: 'Cokelat Meses', price: 0 },
    ],
    photos: ['bolu-gulung-1', 'bolu-gulung-2', 'bolu-gulung-3'],
  },
  {
    id: 'marmer-cake',
    name: 'Marmer Cake',
    category: 'bolu',
    description: 'Butter cake motif marmer vanilla-cokelat dalam cetakan bundt.',
    story:
      'Adonan vanilla dan cokelat dipilin di dalam cetakan bundt, jadi setiap potongan punya motif marmer yang berbeda. Teksturnya padat tapi lembut, wangi butter, enak ditemani teh atau kopi.',
    emoji: '🎂',
    tint: '#EDE0CF',
    tintDeep: '#D2B58E',
    servings: '1 loyang bundt',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Suhu ruang 3 hari',
    ingredients: ['Butter', 'Telur', 'Gula', 'Tepung terigu', 'Susu', 'Cokelat bubuk'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [{ label: '1 loyang', price: 0 }],
    photos: ['marmer-1', 'marmer-2', 'marmer-bolu-keju'],
  },
  {
    id: 'bolu-kurma',
    name: 'Bolu Kurma',
    category: 'bolu',
    description: 'Bolu butter lembut dengan potongan kurma manis legit.',
    story:
      'Bolu butter yang lembut dengan potongan kurma di dalam dan di atasnya. Manisnya alami dari kurma, jadi tidak terlalu berat. Favorit untuk hantaran Ramadan dan Lebaran.',
    emoji: '🍞',
    tint: '#F8E5C6',
    tintDeep: '#E4C186',
    servings: '1 loaf',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Suhu ruang 3 hari / chiller 1 minggu',
    ingredients: ['Kurma', 'Butter', 'Telur', 'Gula', 'Tepung terigu'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [{ label: '1 loaf', price: 0 }],
    photos: ['bolu-kurma-1', 'loaf-assorted'],
  },
  {
    id: 'bolu-keju',
    name: 'Bolu Keju',
    category: 'bolu',
    description: 'Bolu butter lembut dengan taburan keju parut yang dipanggang.',
    story:
      'Bolu butter dengan keju parut di atasnya yang ikut terpanggang sampai keemasan. Perpaduan manis lembut dan gurih keju, cocok untuk camilan sore.',
    emoji: '🧀',
    tint: '#F1EAD2',
    tintDeep: '#D9CB9A',
    servings: '1 loaf',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Suhu ruang 3 hari',
    ingredients: ['Butter', 'Telur', 'Gula', 'Tepung terigu', 'Keju cheddar'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [{ label: '1 loaf', price: 0 }],
    photos: ['marmer-bolu-keju', 'brownies-bolu-keju'],
  },
  {
    id: 'bolu-nangka',
    name: 'Bolu Nangka',
    category: 'bolu',
    description: 'Bolu butter lembut dengan wangi buah nangka.',
    story:
      'Bolu butter dengan potongan buah nangka di dalam adonannya, jadi aroma nangkanya keluar begitu kotaknya dibuka. Teksturnya lembut dan lembap.',
    emoji: '🍞',
    tint: '#F7E7CB',
    tintDeep: '#E2C28B',
    servings: '1 loaf',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Suhu ruang 2 hari / chiller 5 hari',
    ingredients: ['Buah nangka', 'Butter', 'Telur', 'Gula', 'Tepung terigu'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [{ label: '1 loaf', price: 0 }],
    photos: ['bolu-nangka-1', 'loaf-assorted'],
  },
  {
    id: 'bolu-pisang-keju',
    name: 'Bolu Pisang Keju',
    category: 'bolu',
    description: 'Bolu pisang lembap dengan topping keju parut.',
    story:
      'Pisang matang dihaluskan ke dalam adonan supaya bolunya lembap dan wangi, lalu ditabur keju parut sebelum dipanggang. Manis pisang ketemu gurih keju.',
    emoji: '🍌',
    tint: '#EADBC9',
    tintDeep: '#CBAF90',
    servings: '1 loaf',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Suhu ruang 2 hari / chiller 5 hari',
    ingredients: ['Pisang', 'Butter', 'Telur', 'Gula', 'Tepung terigu', 'Keju cheddar'],
    allergens: ['Gluten', 'Telur', 'Susu'],
    variants: [{ label: '1 loaf', price: 0 }],
    photos: ['bolu-pisang-keju-1'],
  },
  {
    id: 'kopi-susu',
    name: 'Kopi Susu Botol',
    category: 'minuman',
    description: 'Kopi susu creamy dalam botol, siap minum dingin.',
    story:
      'Kopi susu racikan rumahan dalam botol, creamy dan tidak terlalu manis. Simpan di kulkas dan kocok sebelum diminum. Bisa pesan banyak untuk acara kantor atau arisan.',
    emoji: '☕',
    tint: '#EDE0CF',
    tintDeep: '#C9A27E',
    servings: '1 botol',
    readyIn: 'Pesan H-1',
    leadDays: 1,
    storage: 'Chiller, tahan 3 hari',
    ingredients: ['Kopi', 'Susu', 'Gula aren'],
    allergens: ['Susu', 'Kafein'],
    variants: [{ label: '1 botol', price: 0 }],
    photos: ['kopi-susu-1', 'kopi-susu-2'],
  },
];

export const productPhoto = (name: string) => `/products/${name}.jpg`;

export function smallPhoto(uri: string): string {
  const match = /^\/products\/([^/]+\.jpg)$/.exec(uri);
  return match ? `/products/sm/${match[1]}` : uri;
}

export const PRODUCTS: Product[] = SEED.map(({ photos, ...p }) => ({
  ...p,
  images: photos.map(productPhoto),
  active: true,
}));

export function formatIDR(value: number): string {
  if (!(value > 0)) return strings().pricePending;
  return 'Rp' + value.toLocaleString('id-ID');
}

export function formatTotal(total: number, hasPending: boolean): string {
  if (!hasPending) return formatIDR(total);
  const pending = strings().pricePending;
  return total > 0 ? `${formatIDR(total)} + ${pending.toLowerCase()}` : pending;
}
