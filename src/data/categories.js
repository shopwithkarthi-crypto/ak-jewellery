import { IMAGES } from './images';

export const CATEGORIES = [
  {
    slug: 'gold',
    name: { en: 'Gold Jewellery', ta: 'தங்க நகைகள்' },
    short: { en: 'Gold', ta: 'தங்கம்' },
    description: {
      en: 'Hallmarked 22K gold, from fine chains to carved heirloom bangles.',
      ta: 'ஹால்மார்க் செய்யப்பட்ட 22K தங்கம்: மெல்லிய சங்கிலிகள் முதல் செதுக்கிய பாரம்பரிய வளையல்கள் வரை.',
    },
    image: IMAGES.goldBangleStack,
  },
  {
    slug: 'diamond',
    name: { en: 'Diamond Jewellery', ta: 'வைர நகைகள்' },
    short: { en: 'Diamond', ta: 'வைரம்' },
    description: {
      en: 'Diamonds set in 18K gold for light that lasts.',
      ta: '18K தங்கத்தில் பதிக்கப்பட்ட வைரங்கள்.',
    },
    image: IMAGES.emeraldNecklace,
  },
  {
    slug: 'silver',
    name: { en: 'Silver Jewellery', ta: 'வெள்ளி நகைகள்' },
    short: { en: 'Silver', ta: 'வெள்ளி' },
    description: {
      en: '92.5 sterling silver, polished and oxidised, for every day.',
      ta: 'அன்றாடம் அணிய 92.5 ஸ்டெர்லிங் வெள்ளி நகைகள்.',
    },
    image: IMAGES.silverBracelets,
  },
  {
    slug: 'bridal',
    name: { en: 'Bridal Jewellery', ta: 'மணப்பெண் நகைகள்' },
    short: { en: 'Bridal', ta: 'மணப்பெண்' },
    description: {
      en: 'Complete bridal sets, from nethi chutti to oddiyanam.',
      ta: 'நெத்திச்சுட்டி முதல் ஒட்டியாணம் வரை முழுமையான மணப்பெண் நகைத் தொகுப்புகள்.',
    },
    image: IMAGES.brideGreen,
  },
  {
    slug: 'temple',
    name: { en: 'Temple Jewellery', ta: 'கோயில் நகைகள்' },
    short: { en: 'Temple', ta: 'கோயில்' },
    description: {
      en: 'Deities, peacocks and lotus motifs, set with kemp stones.',
      ta: 'தெய்வ உருவங்கள், மயில், தாமரை வடிவங்களுடன் கெம்பு கற்கள் பதித்த நகைகள்.',
    },
    image: IMAGES.dancer,
  },
  {
    slug: 'antique',
    name: { en: 'Antique Jewellery', ta: 'ஆன்டிக் நகைகள்' },
    short: { en: 'Antique', ta: 'ஆன்டிக்' },
    description: {
      en: 'Matte, aged-gold finishes that look handed down.',
      ta: 'பரம்பரையாக வந்தது போன்ற மங்கிய தங்க மெருகுடன்.',
    },
    image: IMAGES.kempBangleStack,
  },
  {
    slug: 'daily-wear',
    name: { en: 'Daily Wear', ta: 'தினசரி அணிகலன்கள்' },
    short: { en: 'Daily wear', ta: 'தினசரி' },
    description: {
      en: 'Light pieces for work, college and everything in between.',
      ta: 'அலுவலகம், கல்லூரி என எல்லா நாளுக்கும் ஏற்ற லேசான நகைகள்.',
    },
    image: IMAGES.goldCollarChain,
  },
  {
    slug: 'mens',
    name: { en: "Men's Jewellery", ta: 'ஆண்களுக்கான நகைகள்' },
    short: { en: "Men's", ta: 'ஆண்கள்' },
    description: {
      en: 'Chains, kadas and bands with a solid, quiet weight.',
      ta: 'உறுதியான சங்கிலிகள், காப்புகள் மற்றும் மோதிரங்கள்.',
    },
    image: IMAGES.goldChainsWall,
  },
];

export const getCategory = (slug) => CATEGORIES.find((c) => c.slug === slug);
