export type PopTone = 'sun' | 'cobalt' | 'mint' | 'coral' | 'black';

export interface ImageSlotConfig {
  id: string;
  title: string;
  ratioLabel: string;
  aspectClass: string;
  hint: string;
  /**
   * Drop your photo into /public/images/ and paste its path here,
   * for example: './images/hero-black-bag.jpg'
   */
  src: string;
  alt: string;
  tone: PopTone;
  fit?: 'cover' | 'contain';
}

export interface FeatureItem {
  id: string;
  number: string;
  title: string;
  tagline: string;
  detail: string;
  tone: PopTone;
  imageSlot: ImageSlotConfig;
}

export interface ProblemItem {
  title: string;
  description: string;
}

export interface ComparisonRow {
  option: string;
  pros: string;
  cons: string;
  verdict: string;
  isWinner?: boolean;
}

export interface ChannelItem {
  title: string;
  description: string;
  tone: PopTone;
}

export const SITE_CONFIG = {
  brandName: 'SmartCarry',
  tagline: 'One bag. Zero crushed bread. Hands-free home.',
  subtitle: 'A lightweight grocery upgrade made exclusively in Matte Black.',
  colorwayNote: 'One color only — classic Matte Black',
  posterLine: 'Upgrade your ₹150 tote before your next milk run.',

  // Paste your real official YouTube links here before publishing to GitHub Pages
  youtubeChannelUrl: 'https://www.youtube.com/@smartcarryofficial',
  /**
   * Paste only your official YouTube video ID here
   * Example: from https://www.youtube.com/watch?v=ABC123xyz -> 'ABC123xyz'
   * Leave empty ('') until your video is uploaded.
   */
  youtubeVideoId: '',

  team: {
    school: 'Cyboard School, 9A',
    members: ['Subhash', 'Atira', 'Hitanshi', 'Aditya', 'Rehan', 'Vishakhan'],
  },

  pricing: {
    mrp: 999,
    regular: 799,
    everyday: 699,
    launch: 599,
    twoPack: 1299,
    twoPackSavings: 299,
    extraPod: 199,
    launchNote: 'First 50 Buyers Only',
  },
};

export const IMAGE_SLOTS: Record<'hero' | 'studioFront' | 'studioDeployed' | 'studioStowed' | 'studioMacro', ImageSlotConfig> = {
  hero: {
    id: 'hero',
    title: 'SmartCarry Packed Upright',
    ratioLabel: '4:3 Lifestyle',
    aspectClass: 'aspect-[4/3]',
    hint: 'Matte Black SmartCarry standing upright on a kitchen counter packed with bread and produce.',
    src: './assets/aistudio/Gemini_Generated_Image_b206f84f4c76be01_eae8dca3.png',
    alt: 'Matte Black SmartCarry standing upright on an oak kitchen counter packed with uncrushed bread, greens, and apples',
    tone: 'sun',
  },
  studioFront: {
    id: 'studio-front',
    title: 'Front Studio View',
    ratioLabel: '1:1 Studio',
    aspectClass: 'aspect-square',
    hint: 'Clean front studio shot of the Matte Black bag.',
    src: './assets/aistudio/Gemini_Generated_Image_a299da1c14127b64_981c1cb3.png',
    alt: 'Front studio view of the Matte Black SmartCarry grocery bag',
    tone: 'sun',
  },
  studioDeployed: {
    id: 'studio-deployed',
    title: 'Backpack Straps Out',
    ratioLabel: '1:1 Studio',
    aspectClass: 'aspect-square',
    hint: 'Rear view with padded backpack straps ready.',
    src: './assets/aistudio/Gemini_Generated_Image_32f5c18d7ff29498_32866628.png',
    alt: 'Back view of Matte Black SmartCarry with padded backpack straps deployed',
    tone: 'coral',
  },
  studioStowed: {
    id: 'studio-stowed',
    title: 'Straps Stowed Away',
    ratioLabel: '1:1 Studio',
    aspectClass: 'aspect-square',
    hint: 'Rear view with straps tucked neatly into the pocket.',
    src: './assets/aistudio/Gemini_Generated_Image_521ee0ad0c310413_662a0302.png',
    alt: 'Back view of Matte Black SmartCarry with backpack straps stowed inside pocket',
    tone: 'cobalt',
  },
  studioMacro: {
    id: 'studio-macro',
    title: 'Woven Patch Detail',
    ratioLabel: '1:1 Macro',
    aspectClass: 'aspect-square',
    hint: 'Close-up of the woven Matte Black fabric and stitched SmartCarry patch.',
    src: './assets/aistudio/Gemini_Generated_Image_74dbd572b0101f8c_2722c253.png',
    alt: 'Macro close-up of woven Matte Black SmartCarry fabric and stitched logo patch',
    tone: 'black',
  },
};

export const PROBLEMS: ProblemItem[] = [
  {
    title: 'They collapse at checkout',
    description: 'No structure — bread gets squished and groceries roll everywhere before you reach home.',
  },
  {
    title: 'Cold mixes with dry',
    description: 'Ice cream pressed next to bread. Chilled bottles sweating right onto soft fruit.',
  },
  {
    title: 'They kill your hands',
    description: 'Thin cloth straps dig straight into your palms and shoulders on every walk home.',
  },
];

export const FEATURES: FeatureItem[] = [
  {
    id: 'box-frame',
    number: '01',
    title: 'Box-Structured Frame',
    tagline: 'Stands upright — no collapse, ever.',
    detail: 'Firm sides keep bread, eggs, and soft produce protected from checkout counter to kitchen.',
    tone: 'sun',
    imageSlot: {
      id: 'feature-frame',
      title: 'Standing Upright Shot',
      ratioLabel: '4:3 Frame',
      aspectClass: 'aspect-[4/3]',
      hint: 'Side profile showing the rigid box-structured walls standing completely upright.',
      src: './assets/aistudio/Gemini_Generated_Image_02e2628ecf3d6879_0ca24206.png',
      alt: 'Side profile of the Matte Black SmartCarry standing rigidly upright',
      tone: 'sun',
      fit: 'contain',
    },
  },
  {
    id: 'thermal-pod',
    number: '02',
    title: 'Zip-Out Thermal Pod',
    tagline: 'Cold food stays cold, sealed, and separate.',
    detail: 'Silver insulated liner zips out cleanly to keep milk, curd, and frozen items away from dry food.',
    tone: 'cobalt',
    imageSlot: {
      id: 'feature-thermal',
      title: 'Thermal Pod In Use',
      ratioLabel: '4:3 Photo',
      aspectClass: 'aspect-[4/3]',
      hint: 'Silver insulated thermal pod filled with chilled milk, yogurt, and ice cream beside dry bread.',
      src: './assets/aistudio/Gemini_Generated_Image_8f94bad490513461_0780c6d5.png',
      alt: 'SmartCarry silver thermal pod holding chilled milk, yogurt, and ice cream beside dry sliced bread',
      tone: 'cobalt',
    },
  },
  {
    id: 'bottle-sleeves',
    number: '03',
    title: 'Upright Bottle Sleeves',
    tagline: 'No rolling, no spills, bottles stay put.',
    detail: 'Two corner sleeves hold tall water, oil, and milk bottles straight up during the whole trip.',
    tone: 'mint',
    imageSlot: {
      id: 'feature-bottles',
      title: 'Bottle Sleeves In Use',
      ratioLabel: '4:3 Photo',
      aspectClass: 'aspect-[4/3]',
      hint: 'Glass milk bottle and steel bottle standing upright beside bread and closed thermal pod.',
      src: './assets/aistudio/Gemini_Generated_Image_c12e9d1a241d6046_3d506be5.png',
      alt: 'Tall glass milk bottle and stainless steel bottle standing upright in SmartCarry sleeves',
      tone: 'mint',
    },
  },
  {
    id: 'backpack-straps',
    number: '04',
    title: 'Stowable Backpack Straps',
    tagline: 'Go hands-free from checkout to doorstep.',
    detail: 'Carry it like a tote in the aisle, then pull out padded straps and walk home comfortably.',
    tone: 'coral',
    imageSlot: {
      id: 'feature-straps',
      title: 'Hands-Free Backpack Mode',
      ratioLabel: '4:3 Photo',
      aspectClass: 'aspect-[4/3]',
      hint: 'Shopper wearing the Matte Black SmartCarry hands-free on both shoulders.',
      src: './assets/aistudio/Gemini_Generated_Image_f9d3429b43650d74_aee4ecb8.png',
      alt: 'Shopper wearing the Matte Black SmartCarry bag hands-free as a backpack outside apartments',
      tone: 'coral',
    },
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    option: 'Floppy Totes',
    pros: 'Cheap',
    cons: 'Zero structure, collapses, crushes food',
    verdict: 'Not enough',
  },
  {
    option: 'Heavy Crates',
    pros: 'Structured',
    cons: 'Bulky, heavy to walk with',
    verdict: 'Too heavy',
  },
  {
    option: 'Separate Coolers',
    pros: 'Keeps food cold',
    cons: 'Extra bag to juggle, shoulder strain',
    verdict: 'Two bags?!',
  },
  {
    option: 'SmartCarry',
    pros: 'All-in-one, lightweight, structured',
    cons: '—',
    verdict: 'One bag wins',
    isWinner: true,
  },
];

export const SELL_CHANNELS: ChannelItem[] = [
  {
    title: 'Society Pop-Ups',
    description: 'Apartment complexes — catch shoppers right at home.',
    tone: 'sun',
  },
  {
    title: 'Kirana & Supermarket Tie-Ups',
    description: 'Right at the checkout where floppy totes give up.',
    tone: 'cobalt',
  },
  {
    title: 'WhatsApp & Instagram',
    description: 'Fast, direct updates straight from our launch team.',
    tone: 'mint',
  },
  {
    title: 'Give ₹100, Get ₹100',
    description: 'Share SmartCarry with a neighbor and both save ₹100.',
    tone: 'coral',
  },
];

export const PRICE_LADDER = [
  { label: 'MRP', amount: 999, strike: true },
  { label: 'Regular', amount: 799, strike: true },
  { label: 'Everyday', amount: 699, strike: true },
  { label: 'Launch', amount: 599, strike: false },
];

export const DIMENSIONS = [
  { label: 'Outer size (W × D × H)', value: '42 × 24 × 33 cm', note: '~33 L total volume' },
  { label: 'Zip-out thermal pod', value: '14 × 20 × 26 cm', note: '~7 L insulated cold bay' },
  { label: 'Center dry bay', value: '19 × 22 × 31 cm', note: 'Fits upright bread loaf' },
  { label: 'Bottle sleeves (×2)', value: '9.5 cm Ø × 22 cm', note: 'Up to 1 L tall bottles' },
  { label: 'Empty weight', value: '680 g', note: 'Lighter than plastic crates' },
  { label: 'Max carry load', value: '12 kg', note: 'Folded flat: ~7 cm deep' },
];

export const MATERIALS = [
  {
    part: 'Outer shell',
    metric: '600D',
    material: 'Coated polyester',
    why: 'Water-resistant. Wipe-clean. Scuff-proof.',
    tone: 'sun' as PopTone,
  },
  {
    part: 'Rigid frame',
    metric: '2.5 mm',
    material: 'PP honey-board',
    why: 'Stands square. Zero sag ever.',
    tone: 'mint' as PopTone,
  },
  {
    part: 'Thermal pod',
    metric: '5 mm',
    material: 'EPE + PEVA foil',
    why: 'Locks cold in for 2–3 hrs.',
    tone: 'cobalt' as PopTone,
  },
  {
    part: 'Load straps',
    metric: '38 mm',
    material: 'Seatbelt webbing',
    why: 'Box-X stitched for 12 kg.',
    tone: 'coral' as PopTone,
  },
];

export const COST_BREAKDOWN = [
  { item: '600D outer fabric, lining & Matte Black webbing', cost: 95 },
  { item: 'Zip-out PEVA foil thermal pod (5 mm EPE foam)', cost: 58 },
  { item: 'Stitching, box-X bar-tacks & QC labor', cost: 55 },
  { item: '2.5 mm PP rigid frame & reinforced base board', cost: 48 },
  { item: '#8 zippers, sliders, buckles & padded straps', cost: 44 },
  { item: 'Woven SmartCarry patch, polybag & local freight', cost: 35 },
];

export const UNIT_ECONOMICS = {
  totalCost: 335,
  batchNote: 'Estimated unit cost at a 500-bag batch in India',
  tiers: [
    { label: 'Launch Deal', price: 599, margin: 264, pct: '44.1%' },
    { label: 'Everyday', price: 699, margin: 364, pct: '52.1%' },
    { label: 'Regular', price: 799, margin: 464, pct: '58.1%' },
  ],
};

export const PREMIUM_POINTS = [
  {
    title: 'Box-X reinforced stitching',
    description: 'Every handle and backpack strap anchor gets cross-box stitching built for 12 kg loads.',
  },
  {
    title: 'Zero-sag internal boards',
    description: 'Even when half full, hidden PP panels keep bread and eggs upright instead of collapsing.',
  },
  {
    title: 'Wipe-clean inside & out',
    description: 'Water-resistant 600D exterior and heat-sealed foil liner clean up in seconds with a damp cloth.',
  },
  {
    title: 'Made to replace 500+ bags',
    description: 'Reusable Matte Black construction built for years of grocery runs, not one trip home.',
  },
];

