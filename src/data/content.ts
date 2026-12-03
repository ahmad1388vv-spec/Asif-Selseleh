import { img, PHOTOS } from './images'

export interface BlogPost {
  slug: string
  title: string
  titleFa: string
  titlePs: string
  excerpt: string
  excerptFa: string
  excerptPs: string
  category: string
  date: string
  read: number
  image: string
  body: string[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'eleven-months-at-the-loom',
    title: 'Eleven months at the loom',
    titleFa: 'یازده ماه پای دار قالی',
    titlePs: 'یوولس میاشتې تر دار',
    excerpt:
      'Inside a Herat workshop where a single carpet is knotted by one pair of hands, from the first row to the last.',
    excerptFa:
      'در کارگاهی در هرات، جایی که یک قالی از نخستین رج تا آخرین رج با دو دست گره می‌خورد.',
    excerptPs: 'د هرات په یو ورکشاپ کې، چېرې چې یو کالی له لومړي قطار تر وروستي د یوې جوړې لاسونو غنډول کېږي.',
    category: 'Craft',
    date: '2026-11-12',
    read: 7,
    image: img(PHOTOS.rugWeave, 1400),
    body: [
      'The loom occupies the far wall of a room with one window. Light arrives at ten and leaves at three, which is why the weaver works in two sittings and stops when the colours stop telling the truth.',
      'A carpet this size takes eleven months. Two hundred and forty knots to the square inch, each one tied by hand around a cotton warp, then beaten down with a comb made from a walnut branch.',
      'What surprised us was the accounting. Every workshop keeps a notebook with the price of wool, the price of madder root, the number of days. The margin is thin and published. There is no mystery in the price — only in the work.',
      'Selseleh buys these carpets directly, photographs them in the same window light they were woven in, and ships them with a card that names the weaver.',
    ],
  },
  {
    slug: 'how-a-serum-is-pressed',
    title: 'How a serum is pressed',
    titleFa: 'سرم چگونه فشرده می‌شود',
    titlePs: 'سیرم څنګه فشرل کېږي',
    excerpt: 'Cold-pressing saffron and rosehip in a Tehran atelier, and why patience is an ingredient.',
    excerptFa: 'فشردن سرد زعفران و گل محمدی در آتلیه‌ای در تهران، و اینکه چرا شکیبایی یک مادهٔ اولیه است.',
    excerptPs: 'په تهران کې د زعفران او ګلاب سوړ فشار، او ولې صبر یو ماده ده.',
    category: 'Beauty',
    date: '2026-10-28',
    read: 5,
    image: img(PHOTOS.vanity, 1400),
    body: [
      'Heat is faster. Heat also destroys the thing you were trying to keep. At Atelier Nūr the oils are pressed cold, in small batches, and left to settle for a fortnight before they are bottled.',
      'The result is a serum that smells of the plant rather than of perfume, and that absorbs in seconds because nothing has been added to make it feel richer than it is.',
      'We asked how they decide a batch is ready. The answer was a finger and a wrist: if it disappears before you count to eight, it is ready.',
    ],
  },
  {
    slug: 'the-price-of-a-good-object',
    title: 'The price of a good object',
    titleFa: 'قیمت یک شیء خوب',
    titlePs: 'د یو ښه شي بیه',
    excerpt: 'What actually sits inside the number on a price tag — and why we publish our commission.',
    excerptFa: 'در عدد روی برچسب قیمت چه چیزهایی نشسته — و چرا کمیسیون خود را منتشر می‌کنیم.',
    excerptPs: 'د بیې په شمېره کې څه دي — او ولې خپل کمیسیون خپروو.',
    category: 'Marketplace',
    date: '2026-09-30',
    read: 6,
    image: img(PHOTOS.bagLeather, 1400),
    body: [
      'A leather tote that costs 289 dollars contains about 40 dollars of hide, 60 hours of work, a workshop rent, a tax, a shipping label and a margin. Once you know the shape of that, the number stops being arbitrary.',
      'Most marketplaces hide the split. We publish it: 10 to 15 percent, the same for every seller, never renegotiated after a good month.',
      'It makes for a less exciting pitch. It makes for a marketplace that is still here in ten years.',
    ],
  },
]

export const CAREERS = [
  {
    title: 'Senior Product Designer',
    dept: 'Design',
    location: 'Remote · Europe / Middle East',
    type: 'Full-time',
    blurb: 'Own the buying experience across three languages and two directions.',
  },
  {
    title: 'Seller Partnerships Lead',
    dept: 'Marketplace',
    location: 'Tehran or Dubai',
    type: 'Full-time',
    blurb: 'Find workshops worth representing and help them price with dignity.',
  },
  {
    title: 'Logistics Coordinator',
    dept: 'Operations',
    location: 'Herat',
    type: 'Full-time',
    blurb: 'Move fragile, valuable objects across borders without drama.',
  },
  {
    title: 'Content Editor (Persian)',
    dept: 'Editorial',
    location: 'Remote',
    type: 'Part-time',
    blurb: 'Write the journal in Persian as well as it reads in English.',
  },
]

export const PREMIUM_TIERS = [
  {
    id: 'atelier',
    name: 'Atelier',
    nameFa: 'آتلیه',
    namePs: 'اتلیه',
    priceUSD: 79,
    popular: false,
    perks: ['premium.benefit1', 'premium.benefit2'],
  },
  {
    id: 'silk-road',
    name: 'Silk Road',
    nameFa: 'جادهٔ ابریشم',
    namePs: 'ورېښم لار',
    priceUSD: 149,
    popular: true,
    perks: ['premium.benefit1', 'premium.benefit2', 'premium.benefit3'],
  },
  {
    id: 'patron',
    name: 'Patron',
    nameFa: 'حامی',
    namePs: 'ملاتړی',
    priceUSD: 289,
    popular: false,
    perks: ['premium.benefit1', 'premium.benefit2', 'premium.benefit3', 'premium.benefit4'],
  },
]

export const REVIEW_POOL = [
  { name: 'Laila A.', rating: 5, date: '2026-11-02', body: 'Arrived faster than expected and the packaging alone felt like a gift. The colour is deeper in person.' },
  { name: 'Reza M.', rating: 5, date: '2026-10-19', body: 'Third order from this maker. Nothing has ever arrived damaged, and the quality is consistent.' },
  { name: 'Mariam K.', rating: 4, date: '2026-09-27', body: 'Beautiful piece, slightly smaller than I imagined — measure before you order. Still very happy.' },
  { name: 'Jonas W.', rating: 5, date: '2026-08-14', body: 'The authenticity card and the maker’s note made this feel like buying from a person, not a warehouse.' },
]

export const AFFILIATE_TX = [
  { id: 'TX-8841', date: '2026-11-28', label: 'Order SLS-2471-AF · 8%', amountUSD: 24.1 },
  { id: 'TX-8790', date: '2026-11-14', label: 'Order SLS-2402-AF · 8%', amountUSD: 12.8 },
  { id: 'TX-8712', date: '2026-10-30', label: 'Order SLS-2318-AF · 8%', amountUSD: 46.4 },
  { id: 'TX-8650', date: '2026-10-11', label: 'Withdrawal · bank transfer', amountUSD: -60 },
]
