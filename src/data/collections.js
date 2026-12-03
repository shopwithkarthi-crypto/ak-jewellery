import { IMAGES } from './images';

/**
 * Curated collections. `family` drives the colour tone of each panel in the
 * horizontal "Timeless Collections" chapter on the homepage.
 */
export const COLLECTIONS = [
  {
    slug: 'heritage',
    name: { en: 'The Heritage Collection', ta: 'பாரம்பரியத் தொகுப்பு' },
    family: { en: 'Gold', ta: 'தங்கம்' },
    tone: '#F3ECE1',
    description: {
      en: 'Hand-finished 22K gold in forms Tamil families have worn for generations: harams, kasu malai and carved bangles.',
      ta: 'தலைமுறைகளாக தமிழ்க் குடும்பங்கள் அணிந்து வந்த வடிவங்களில் 22K தங்கம்: ஆரம், காசு மாலை, செதுக்கிய வளையல்கள்.',
    },
    image: IMAGES.goldLayers,
  },
  {
    slug: 'temple-treasures',
    name: { en: 'Temple Treasures', ta: 'கோயில் பொக்கிஷங்கள்' },
    family: { en: 'Temple', ta: 'கோயில்' },
    tone: '#EFE3D3',
    description: {
      en: 'Lakshmi, peacocks and lotus buds, set with kemp and pearl, after the ornaments of temple sculpture.',
      ta: 'கோயில் சிற்பங்களின் அணிகலன்களைப் போல் லக்ஷ்மி, மயில், தாமரை மொட்டு வடிவங்கள்; கெம்பு, முத்து பதித்தவை.',
    },
    image: IMAGES.templeNecklace,
  },
  {
    slug: 'modern-classics',
    name: { en: 'Modern Classics', ta: 'நவீன கிளாசிக்ஸ்' },
    family: { en: 'Diamond', ta: 'வைரம்' },
    tone: '#ECEAE6',
    description: {
      en: 'Clean lines, considered diamonds and 18K gold: pieces that work as well with a blazer as with a saree.',
      ta: 'எளிய கோடுகள், தேர்ந்தெடுத்த வைரங்கள், 18K தங்கம்: புடவைக்கும் நவீன உடைக்கும் பொருந்தும்.',
    },
    image: IMAGES.gridPendant,
  },
  {
    slug: 'bridal-edit',
    name: { en: 'The Bridal Edit', ta: 'மணப்பெண் தொகுப்பு' },
    family: { en: 'Bridal', ta: 'மணப்பெண்' },
    tone: '#F1E4DE',
    description: {
      en: 'Everything for the muhurtham, assembled piece by piece with you: from nethi chutti to oddiyanam.',
      ta: 'முகூர்த்தத்துக்குத் தேவையான அனைத்தும், நெத்திச்சுட்டி முதல் ஒட்டியாணம் வரை, உங்களுடன் சேர்ந்து தேர்வு செய்யப்படுகிறது.',
    },
    image: IMAGES.brideGreen,
  },
  {
    slug: 'antique-revival',
    name: { en: 'Antique Revival', ta: 'ஆன்டிக் மறுமலர்ச்சி' },
    family: { en: 'Antique', ta: 'ஆன்டிக்' },
    tone: '#EDE4D6',
    description: {
      en: 'Matte gold, rubies and polki in an aged finish, made new but meant to look inherited.',
      ta: 'மங்கிய மெருகுடன் தங்கம், மாணிக்கம், போல்கி: புதிதாகச் செய்தாலும் பரம்பரை நகை போலத் தோன்றும்.',
    },
    image: IMAGES.kempBangleStack,
  },
  {
    slug: 'everyday-elegance',
    name: { en: 'Everyday Elegance', ta: 'அன்றாட நேர்த்தி' },
    family: { en: 'Daily wear', ta: 'தினசரி' },
    tone: '#F5F0E8',
    description: {
      en: 'Featherlight chains, slim bangles and small studs you will forget you are wearing.',
      ta: 'அணிந்திருப்பதையே மறக்கச் செய்யும் லேசான சங்கிலிகள், மெல்லிய வளையல்கள், சிறிய தோடுகள்.',
    },
    image: IMAGES.braceletWrist,
  },
  {
    slug: 'festive',
    name: { en: 'Festive Collection', ta: 'பண்டிகைத் தொகுப்பு' },
    family: { en: 'Festive', ta: 'பண்டிகை' },
    tone: '#EEE6D5',
    description: {
      en: 'Chokers, jimikki and layered malas for Deepavali, Pongal and every family function.',
      ta: 'தீபாவளி, பொங்கல் மற்றும் குடும்ப விழாக்களுக்கான அட்டிகை, ஜிமிக்கி, அடுக்கு மாலைகள்.',
    },
    image: IMAGES.festiveGreen,
  },
];

/**
 * Order of the horizontal "Timeless Collections" chapter: it moves from gold to
 * diamond, temple and antique first, then the occasion-led edits.
 */
export const FEATURED_COLLECTION_SLUGS = [
  'heritage',
  'modern-classics',
  'temple-treasures',
  'antique-revival',
  'bridal-edit',
  'everyday-elegance',
  'festive',
];

export const getCollection = (slug) => COLLECTIONS.find((c) => c.slug === slug);
