import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';
import type { Product } from './catalog';

export type Lang = 'id' | 'en';

const STORAGE_KEY = 'juli-cake.lang';
const listeners = new Set<() => void>();

function readInitial(): Lang {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return 'id';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {}
  return 'id';
}

let current: Lang = readInitial();

export function getLang(): Lang {
  return current;
}

export function setLang(lang: Lang) {
  if (lang === current) return;
  current = lang;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  if (typeof document !== 'undefined') document.documentElement.lang = lang;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const STRINGS = {
  id: {
    tagline: 'Homemade Bakery',
    heroKicker: 'Jakarta · Dapur rumahan',
    headline: 'Dipanggang pagi ini,\nsampai meja kamu sore nanti.',
    heroText:
      'Dapur rumahan di Jakarta yang membuat kue per pesanan. Tidak ada stok menginap, tidak ada pengawet — hanya butter asli, telur segar, dan oven yang menyala tiap hari.',
    seeCatalog: 'Lihat katalog',
    askWhatsApp: 'Tanya dulu via WhatsApp',
    statValues: ['2016', '10', 'H-1'],
    stats: ['Mulai memanggang', 'Menu tetap', 'Rata-rata pesan'],
    freshTag: '🔥 Baru keluar oven',
    mostOrdered: 'Paling sering dipesan',
    highlights: [
      { title: 'Fresh from oven', text: 'Dipanggang di hari pengiriman.' },
      { title: 'Tanpa pengawet', text: 'Bahan asli, aman untuk anak.' },
      { title: 'Antar se-kota', text: 'Gratis ongkir min. belanja 150rb.' },
      { title: 'Bisa custom', text: 'Tulisan & topping sesuai request.' },
    ],
    catalogTitle: 'Semua yang kami panggang',
    catalogCount: (shown: number, total: number) => `${shown} dari ${total} menu`,
    searchPlaceholder: 'Cari kue atau bahan…',
    all: 'Semua',
    categories: { lapis: 'Lapis Legit', bolu: 'Bolu & Cake', brownies: 'Brownies', minuman: 'Minuman' },
    loading: 'Memuat menu…',
    emptyTitle: 'Belum ada yang cocok',
    emptyText: 'Coba kata kunci lain, atau reset filternya.',
    resetFilter: 'Reset filter',
    howTitle: 'Cara pesan',
    steps: [
      {
        title: 'Pilih kue',
        text: 'Buka detail untuk lihat bahan dan porsinya, lalu tentukan ukuran dan jumlah.',
      },
      {
        title: 'Isi keranjang',
        text: 'Tulis nama, tanggal ambil, dan catatan khusus seperti tulisan di atas kue.',
      },
      {
        title: 'Kirim ke WhatsApp',
        text: 'Rincian pesanan tersusun otomatis. Kami balas dengan konfirmasi dan ongkir.',
      },
    ],
    faqTitle: 'Yang sering ditanyakan',
    faq: [
      {
        q: 'Berapa lama sebelum hari-H harus pesan?',
        a: 'Bolu, brownies, dan kopi susu cukup pesan H-1. Lapis legit perlu H-3 karena dipanggang selapis demi selapis.',
      },
      {
        q: 'Bisa custom tulisan di atas kue?',
        a: 'Bisa, tulis saja di kolom catatan saat mengisi keranjang. Tulisan di atas kue tidak dikenakan biaya tambahan.',
      },
      {
        q: 'Bagaimana cara pembayarannya?',
        a: 'Setelah pesanan dikonfirmasi lewat WhatsApp, kami kirim nomor rekening dan total akhir termasuk ongkir. Pesanan diproses setelah pembayaran masuk.',
      },
      {
        q: 'Apakah bisa diantar ke luar kota?',
        a: 'Untuk sekarang pengantaran hanya di dalam kota. Lapis legit dan brownies yang lebih tahan lama bisa dikirim ekspedisi dengan packing tambahan.',
      },
    ],
    ctaPill: '✨ Custom order',
    ctaTitle: 'Kue custom untuk hari spesial, bisa kami buatkan.',
    ctaText:
      'Ceritakan acaranya — ulang tahun, lamaran, atau syukuran. Kami bantu pilih rasa, ukuran, dan dekorasi yang pas dengan budget.',
    ctaPerks: ['🎨 Tema & warna bebas', '✍️ Tulisan di kue gratis', '🎂 Ukuran sesuai tamu'],
    ctaChat: '💬 Diskusi di WhatsApp',
    ctaHours: 'Fast respon',
    hours: 'Setiap hari · 08.00 – 20.00',
    freeConsult: 'Konsultasi gratis',
    freeConsultText: 'Desain dibantu sampai cocok',
    visit: 'Kunjungi',
    connect: 'Terhubung',
    chatWhatsApp: 'Chat WhatsApp →',
    madeWithLove: 'Dibuat dengan sepenuh hati.',
    navCatalog: 'Katalog',
    navHow: 'Cara pesan',
    cart: 'Keranjang',
    cartItems: (n: number) => `${n} item di keranjang`,
    orderNow: 'Pesan sekarang →',
    viewDetail: 'Lihat detail →',
    viewDetailOf: (name: string) => `Lihat detail ${name}`,
    ingredientsShort: 'Bahan: ',
    perItem: 'per item',
    pcs: 'pcs',
    add: '+ Pesan',
    servings: 'Porsi',
    readyIn: 'Waktu siap',
    storage: 'Penyimpanan',
    ingredients: 'Bahan-bahan',
    contains: '⚠️ Mengandung',
    chooseSize: 'Pilih ukuran',
    toCart: 'Ke Keranjang',
    addToCart: '+ Tambah ke Keranjang',
    cartTitle: 'Keranjang Pesanan',
    cartEmpty: 'Keranjang masih kosong. Pilih kue favoritmu dulu ya 🧁',
    nameLabel: 'Nama pemesan',
    namePlaceholder: 'mis. Dicky',
    dateLabel: 'Tanggal ambil / kirim',
    earliestNote: (date: string, product: string, days: number) =>
      `Paling cepat ${date} — ${product} butuh ${days} hari persiapan.`,
    allReady: 'Semua item ready stock, bisa diambil hari ini.',
    noteLabel: 'Catatan (opsional)',
    notePlaceholder: 'Tulisan di kue, alamat antar, dll.',
    total: 'Total',
    sendOrder: 'Kirim Pesanan via WhatsApp',
    sendNote: 'Pesanan akan terbuka di WhatsApp dengan rincian yang sudah terisi otomatis.',
    pricePending: 'Harga menyusul',
    prevPhoto: 'Foto sebelumnya',
    nextPhoto: 'Foto berikutnya',
    photoN: (n: number) => `Foto ${n}`,
    decrease: 'Kurangi jumlah',
    increase: 'Tambah jumlah',
    unavailable: ' (belum bisa)',
    waGreeting: (brand: string) => `Halo ${brand}! 👋`,
    waIntro: 'Saya mau pesan:',
    waAskPrice: 'mohon info harganya',
    waName: 'Nama',
    waDate: 'Tgl ambil',
    waNote: 'Catatan',
    waClosing: 'Mohon dikonfirmasi ketersediaan & ongkirnya ya. Terima kasih 🙏',
    waChat: (brand: string) => `Halo ${brand}, saya mau tanya-tanya dulu 🙂`,
    days: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    daysLong: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    monthsLong: [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ],
    relative: ['Hari ini', 'Besok', 'Lusa'],
    metaTitle: 'Kue Rumahan',
    metaDescription:
      'Kue rumahan yang dipanggang per pesanan: lapis legit, bolu, brownies, dan kopi susu tanpa pengawet. Pilih ukuran, atur jumlah, lalu pesan langsung lewat WhatsApp.',
  },
  en: {
    tagline: 'Homemade Bakery',
    heroKicker: 'Jakarta · Home kitchen',
    headline: 'Baked this morning,\non your table this afternoon.',
    heroText:
      'A home kitchen in Jakarta that bakes every cake to order. No day-old stock, no preservatives — just real butter, fresh eggs, and an oven that runs every day.',
    seeCatalog: 'See the menu',
    askWhatsApp: 'Ask us on WhatsApp',
    statValues: ['2016', '10', '1 day'],
    stats: ['Baking since', 'Signature items', 'Typical lead time'],
    freshTag: '🔥 Fresh from the oven',
    mostOrdered: 'Most ordered',
    highlights: [
      { title: 'Fresh from oven', text: 'Baked on the day of delivery.' },
      { title: 'No preservatives', text: 'Real ingredients, safe for kids.' },
      { title: 'City-wide delivery', text: 'Free delivery on orders over Rp150k.' },
      { title: 'Custom orders', text: 'Lettering & toppings on request.' },
    ],
    catalogTitle: 'Everything we bake',
    catalogCount: (shown: number, total: number) => `${shown} of ${total} items`,
    searchPlaceholder: 'Search cakes or ingredients…',
    all: 'All',
    categories: { lapis: 'Layer Cake', bolu: 'Sponge & Loaf', brownies: 'Brownies', minuman: 'Drinks' },
    loading: 'Loading menu…',
    emptyTitle: 'Nothing matches yet',
    emptyText: 'Try another keyword, or reset the filters.',
    resetFilter: 'Reset filters',
    howTitle: 'How to order',
    steps: [
      {
        title: 'Pick a cake',
        text: 'Open the details to see ingredients and portions, then choose a size and quantity.',
      },
      {
        title: 'Fill your cart',
        text: 'Add your name, pickup date, and any special notes such as cake lettering.',
      },
      {
        title: 'Send via WhatsApp',
        text: 'Your order summary is written for you. We reply with confirmation and delivery fee.',
      },
    ],
    faqTitle: 'Frequently asked questions',
    faq: [
      {
        q: 'How far in advance should I order?',
        a: 'Sponge cakes, brownies, and iced coffee need one day. Lapis legit needs three days because it is baked layer by layer.',
      },
      {
        q: 'Can you add lettering on the cake?',
        a: 'Yes, just write it in the notes when filling in your cart. Lettering on the cake is free of charge.',
      },
      {
        q: 'How do I pay?',
        a: 'Once your order is confirmed on WhatsApp, we send our bank details and the final total including delivery. We start baking once payment is received.',
      },
      {
        q: 'Do you deliver outside the city?',
        a: 'For now we only deliver within the city. Lapis legit and brownies keep longer and can be shipped by courier with extra packaging.',
      },
    ],
    ctaPill: '✨ Custom order',
    ctaTitle: 'A custom cake for your special day? We can make it.',
    ctaText:
      'Tell us about the occasion — a birthday, an engagement, or a thanksgiving. We will help you pick the flavour, size, and decoration that fit your budget.',
    ctaPerks: ['🎨 Any theme & colour', '✍️ Free cake lettering', '🎂 Sized for your guests'],
    ctaChat: '💬 Chat on WhatsApp',
    ctaHours: 'Quick replies',
    hours: 'Every day · 08:00 – 20:00',
    freeConsult: 'Free consultation',
    freeConsultText: 'We help with the design until it fits',
    visit: 'Visit',
    connect: 'Connect',
    chatWhatsApp: 'Chat on WhatsApp →',
    madeWithLove: 'Made with love.',
    navCatalog: 'Menu',
    navHow: 'How to order',
    cart: 'Cart',
    cartItems: (n: number) => `${n} item${n === 1 ? '' : 's'} in cart`,
    orderNow: 'Order now →',
    viewDetail: 'View details →',
    viewDetailOf: (name: string) => `View details of ${name}`,
    ingredientsShort: 'Ingredients: ',
    perItem: 'per item',
    pcs: 'pcs',
    add: '+ Add',
    servings: 'Portion',
    readyIn: 'Ready in',
    storage: 'Storage',
    ingredients: 'Ingredients',
    contains: '⚠️ Contains',
    chooseSize: 'Choose a size',
    toCart: 'Go to cart',
    addToCart: '+ Add to cart',
    cartTitle: 'Your order',
    cartEmpty: 'Your cart is empty. Pick a favourite cake first 🧁',
    nameLabel: 'Your name',
    namePlaceholder: 'e.g. Dicky',
    dateLabel: 'Pickup / delivery date',
    earliestNote: (date: string, product: string, days: number) =>
      `Earliest ${date} — ${product} needs ${days} day${days === 1 ? '' : 's'} to prepare.`,
    allReady: 'Everything is in stock and can be picked up today.',
    noteLabel: 'Notes (optional)',
    notePlaceholder: 'Cake lettering, delivery address, etc.',
    total: 'Total',
    sendOrder: 'Send order via WhatsApp',
    sendNote: 'WhatsApp will open with your order details already filled in.',
    pricePending: 'Price coming soon',
    prevPhoto: 'Previous photo',
    nextPhoto: 'Next photo',
    photoN: (n: number) => `Photo ${n}`,
    decrease: 'Decrease quantity',
    increase: 'Increase quantity',
    unavailable: ' (unavailable)',
    waGreeting: (brand: string) => `Hello ${brand}! 👋`,
    waIntro: 'I would like to order:',
    waAskPrice: 'please let me know the price',
    waName: 'Name',
    waDate: 'Pickup date',
    waNote: 'Notes',
    waClosing: 'Please confirm availability & delivery fee. Thank you 🙏',
    waChat: (brand: string) => `Hello ${brand}, I have a few questions 🙂`,
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    daysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    monthsLong: [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December',
    ],
    relative: ['Today', 'Tomorrow', 'In 2 days'],
    metaTitle: 'Homemade Cakes',
    metaDescription:
      'Homemade cakes baked to order: lapis legit, sponge cakes, brownies, and iced coffee with no preservatives. Pick a size, set the quantity, and order straight through WhatsApp.',
  },
};

export type Strings = (typeof STRINGS)['id'];

export function strings(lang: Lang = current): Strings {
  return STRINGS[lang];
}

export function useLang() {
  const lang = useSyncExternalStore(subscribe, getLang, getLang);
  return { lang, t: STRINGS[lang], setLang };
}

type ProductText = Partial<
  Pick<Product, 'name' | 'description' | 'story' | 'servings' | 'readyIn' | 'storage' | 'ingredients' | 'allergens' | 'badge'>
>;

const PRODUCT_EN: Record<string, ProductText> = {
  'lapis-legit-prune': {
    name: 'Prune Lapis Legit',
    description: 'Indonesian thousand-layer cake with whole prunes in every layer.',
    story:
      'The egg-yolk batter is baked one thin layer at a time, with prunes tucked between the layers. The result is a dense, spiced cake with a sweet-tart prune in every slice. A favourite gift for Christmas, Eid, and Lunar New Year.',
    ingredients: ['Egg yolks', 'Butter', 'Sugar', 'Wheat flour', 'Spekkoek spices', 'Prunes'],
  },
  'lapis-legit-original': {
    name: 'Original Lapis Legit',
    description: 'Classic thousand-layer cake, thin tight layers rich with butter and spice.',
    story:
      'The plain version with no filling, so the butter, egg yolk, and spekkoek spices shine. Each layer is baked one by one until golden, so the stripes show clearly when sliced.',
    ingredients: ['Egg yolks', 'Butter', 'Sugar', 'Wheat flour', 'Spekkoek spices'],
  },
  'brownies-almond': {
    name: 'Almond Brownies',
    description: 'Fudgy baked brownies topped with sliced almonds.',
    story:
      'Baked brownies with a thin crackly top and a dense, moist centre. Topped with sliced almonds that toast in the oven until crisp and fragrant.',
    ingredients: ['Dark chocolate', 'Butter', 'Eggs', 'Sugar', 'Wheat flour', 'Sliced almonds'],
  },
  'bolu-gulung': {
    name: 'Bolu Gulung (Cake Log)',
    description: 'Soft sponge layered with cream, topped with grated cheese or chocolate sprinkles.',
    story:
      'Soft sponge cake wrapped in cream and fully covered in topping. The cheese version is sweet and savoury with plenty of grated cheese; the chocolate one is coated in ganache and sprinkles. Great as a gift or for family gatherings.',
    ingredients: ['Eggs', 'Wheat flour', 'Sugar', 'Butter', 'Cheddar cheese', 'Chocolate sprinkles'],
  },
  'marmer-cake': {
    name: 'Marble Cake',
    description: 'Vanilla-chocolate marble butter cake baked in a bundt pan.',
    story:
      'Vanilla and chocolate batters are swirled together in a bundt pan, so every slice has its own marble pattern. Dense yet soft and buttery — perfect with tea or coffee.',
    ingredients: ['Butter', 'Eggs', 'Sugar', 'Wheat flour', 'Milk', 'Cocoa powder'],
  },
  'bolu-kurma': {
    name: 'Date Cake',
    description: 'Soft butter cake with chunks of sweet dates.',
    story:
      'Soft butter cake with dates inside and on top. The sweetness comes naturally from the dates, so it never feels heavy. A favourite gift during Ramadan and Eid.',
    ingredients: ['Dates', 'Butter', 'Eggs', 'Sugar', 'Wheat flour'],
  },
  'bolu-keju': {
    name: 'Cheese Cake Loaf',
    description: 'Soft butter cake topped with baked grated cheese.',
    story:
      'Butter cake topped with grated cheese that bakes to a golden crust. Gently sweet with a savoury cheese finish — an easy afternoon snack.',
    ingredients: ['Butter', 'Eggs', 'Sugar', 'Wheat flour', 'Cheddar cheese'],
  },
  'bolu-nangka': {
    name: 'Jackfruit Cake',
    description: 'Soft butter cake fragrant with jackfruit.',
    story:
      'Butter cake with pieces of jackfruit folded into the batter, so the aroma fills the room the moment you open the box. Soft and moist.',
    ingredients: ['Jackfruit', 'Butter', 'Eggs', 'Sugar', 'Wheat flour'],
  },
  'bolu-pisang-keju': {
    name: 'Banana Cheese Cake',
    description: 'Moist banana cake topped with grated cheese.',
    story:
      'Ripe bananas are mashed into the batter to keep the cake moist and fragrant, then topped with grated cheese before baking. Sweet banana meets savoury cheese.',
    ingredients: ['Banana', 'Butter', 'Eggs', 'Sugar', 'Wheat flour', 'Cheddar cheese'],
  },
  'kopi-susu': {
    name: 'Bottled Iced Coffee',
    description: 'Creamy milk coffee in a bottle, ready to drink cold.',
    story:
      'Homemade milk coffee in a bottle, creamy and not too sweet. Keep it in the fridge and shake before drinking. Order in bulk for office events or gatherings.',
    ingredients: ['Coffee', 'Milk', 'Palm sugar'],
  },
};

const PHRASES_EN: Record<string, string> = {
  '1 loyang': '1 whole cake',
  '1 loyang bundt': '1 bundt cake',
  '1 loaf': '1 loaf',
  '1 roll': '1 log',
  '1 botol': '1 bottle',
  Keju: 'Cheese',
  'Cokelat Meses': 'Chocolate sprinkles',
  'Pesan H-1': 'Order 1 day ahead',
  'Pesan H-3': 'Order 3 days ahead',
  'Ready stock': 'In stock',
  'Best Seller': 'Best Seller',
  Favorit: 'Favourite',
  Musiman: 'Seasonal',
  'Suhu ruang tertutup, lebih awet di chiller': 'Room temperature, sealed; keeps longer chilled',
  'Suhu ruang 3 hari / chiller 1 minggu': '3 days at room temp / 1 week chilled',
  'Suhu ruang 2 hari / chiller 5 hari': '2 days at room temp / 5 days chilled',
  'Suhu ruang 3 hari': '3 days at room temperature',
  'Chiller, tahan 3 hari': 'Chilled, keeps 3 days',
  Gluten: 'Gluten',
  Telur: 'Eggs',
  Susu: 'Milk',
  Kacang: 'Nuts',
  Kafein: 'Caffeine',
};

export function phrase(text: string, lang: Lang = current): string {
  return lang === 'en' ? PHRASES_EN[text] ?? text : text;
}

export function localizeProduct(p: Product, lang: Lang = current): Product {
  if (lang === 'id') return p;
  const en = PRODUCT_EN[p.id] ?? {};
  return {
    ...p,
    name: en.name ?? p.name,
    description: en.description ?? p.description,
    story: en.story ?? p.story,
    servings: en.servings ?? phrase(p.servings, lang),
    readyIn: en.readyIn ?? phrase(p.readyIn, lang),
    storage: en.storage ?? phrase(p.storage, lang),
    ingredients: en.ingredients ?? p.ingredients,
    allergens: en.allergens ?? p.allergens.map((a) => phrase(a, lang)),
    badge: p.badge ? phrase(p.badge, lang) : p.badge,
  };
}
