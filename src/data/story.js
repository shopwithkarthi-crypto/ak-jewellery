import { IMAGES } from './images';

/** Chapter 02: heritage pillars. */
export const HERITAGE_PILLARS = [
  {
    id: 'hands',
    title: { en: 'Craft passed hand to hand', ta: 'கைமாறி வந்த கலை' },
    text: {
      en: 'In Tamil Nadu, goldsmithing has long been learned at the bench, from one generation of artisans to the next. Our pieces are made by craftspeople trained in that tradition.',
      ta: 'தமிழ்நாட்டில் பொற்கொல்லர் கலை தலைமுறை தலைமுறையாகப் பட்டறையிலேயே கற்றுக்கொள்ளப்படுகிறது. அந்த மரபில் பயிற்சி பெற்ற கலைஞர்களால் எங்கள் நகைகள் உருவாக்கப்படுகின்றன.',
    },
  },
  {
    id: 'motifs',
    title: { en: 'Motifs from the temple', ta: 'கோயிலிலிருந்து வந்த வடிவங்கள்' },
    text: {
      en: 'The lotus, the peacock, the mango and the figure of Lakshmi appear on temple walls and on bridal necklaces alike. Our designs begin there.',
      ta: 'தாமரை, மயில், மாங்காய், லக்ஷ்மி உருவம்: இவை கோயில் சுவர்களிலும் மணப்பெண் நகைகளிலும் ஒருசேரக் காணப்படுகின்றன. எங்கள் வடிவமைப்புகள் அங்கிருந்தே தொடங்குகின்றன.',
    },
  },
  {
    id: 'trust',
    title: { en: 'Gold you can verify', ta: 'சரிபார்க்கக்கூடிய தங்கம்' },
    text: {
      en: 'Purity is stated and hallmarked. Weight is shown before you decide. Trust between a family and its jeweller is built on exactly these details.',
      ta: 'தூய்மை குறிப்பிடப்பட்டு ஹால்மார்க் செய்யப்படுகிறது. நீங்கள் முடிவெடுக்கும் முன்பே எடை காட்டப்படுகிறது. ஒரு குடும்பத்துக்கும் அதன் நகைக்கடைக்கும் இடையிலான நம்பிக்கை இந்த விவரங்களால்தான் உருவாகிறது.',
    },
  },
];

/** Chapter 03: from raw gold to finished jewellery. A true sequence. */
export const CRAFT_STEPS = [
  {
    id: 'select',
    image: IMAGES.craftStone,
    title: { en: 'Choosing the metal and stones', ta: 'உலோகமும் கற்களும் தேர்வு' },
    text: {
      en: 'Every piece starts with gold of the stated purity, and stones chosen one at a time for colour and cut.',
      ta: 'ஒவ்வொரு நகையும் குறிப்பிட்ட தூய்மையுள்ள தங்கத்துடனும், நிறம் மற்றும் வெட்டுக்காக ஒவ்வொன்றாகத் தேர்ந்தெடுக்கப்பட்ட கற்களுடனும் தொடங்குகிறது.',
    },
  },
  {
    id: 'shape',
    image: IMAGES.craftFlame,
    title: { en: 'Melting, drawing and shaping', ta: 'உருக்குதல், இழுத்தல், வடிவமைத்தல்' },
    text: {
      en: 'The gold is melted, drawn into wire and sheet, then shaped by hand over the flame into links, collets and the frame of the design.',
      ta: 'தங்கம் உருக்கப்பட்டு, கம்பியாகவும் தகடாகவும் இழுக்கப்பட்டு, தீயின் மேல் கைகளால் இணைப்புகளாகவும் கற்குழிகளாகவும் வடிவமைக்கப்படுகிறது.',
    },
  },
  {
    id: 'set',
    image: IMAGES.craftSetting,
    title: { en: 'Chasing and setting', ta: 'நகாசு வேலையும் கல் பதித்தலும்' },
    text: {
      en: 'Motifs are raised and chased with fine punches. Kemp, pearls and diamonds are set one by one, each collet closed by hand.',
      ta: 'நுண்ணிய உளிகளால் வடிவங்கள் எழுப்பிச் செதுக்கப்படுகின்றன. கெம்பு, முத்து, வைரம் ஒவ்வொன்றாகப் பதிக்கப்பட்டு கைகளால் மூடப்படுகின்றன.',
    },
  },
  {
    id: 'finish',
    image: IMAGES.craftLoupe,
    title: { en: 'Finishing under the loupe', ta: 'உருப்பெருக்கியின் கீழ் இறுதி மெருகு' },
    text: {
      en: 'Every joint, clasp and setting is checked under magnification, then polished bright or given an antique finish.',
      ta: 'ஒவ்வொரு இணைப்பும், கொக்கியும், பதிப்பும் உருப்பெருக்கியின் கீழ் சரிபார்க்கப்பட்டு, பளபளப்பாக அல்லது ஆன்டிக் மெருகுடன் முடிக்கப்படுகிறது.',
    },
  },
  {
    id: 'hallmark',
    image: IMAGES.craftFinished,
    claim: 'bisHallmark',
    title: { en: 'Weighed and hallmarked', ta: 'எடையிடுதலும் ஹால்மார்க்கும்' },
    text: {
      en: 'The finished piece is weighed, its gross and net weights recorded, and gold jewellery is BIS hallmarked with a unique HUID.',
      ta: 'முடிந்த நகை எடைபோடப்பட்டு மொத்த மற்றும் நிகர எடை பதிவு செய்யப்படுகிறது. தங்க நகைகள் தனித்துவமான HUID எண்ணுடன் BIS ஹால்மார்க் செய்யப்படுகின்றன.',
    },
    textWithoutClaim: {
      en: 'The finished piece is weighed and its gross and net weights are recorded before it reaches you.',
      ta: 'முடிந்த நகை எடைபோடப்பட்டு, மொத்த மற்றும் நிகர எடை பதிவு செய்யப்பட்ட பின்னரே உங்களிடம் வருகிறது.',
    },
  },
];

/** Chapter 05: traditional Tamil bridal ornaments, head to waist. */
export const BRIDAL_ORNAMENTS = [
  {
    id: 'nethi-chutti',
    name: { en: 'Nethi Chutti', ta: 'நெத்திச்சுட்டி' },
    aka: { en: 'Maang tikka', ta: 'மாங் டிக்கா' },
    image: IMAGES.brideTikka,
    text: {
      en: 'Follows the centre parting to rest on the forehead.',
      ta: 'வகிட்டைத் தொடர்ந்து நெற்றியில் அமரும் அணிகலன்.',
    },
    product: 'pearl-nethi-chutti',
  },
  {
    id: 'jimikki',
    name: { en: 'Jimikki', ta: 'ஜிமிக்கி' },
    image: IMAGES.jimikkiPearl,
    text: {
      en: 'Bell-shaped earrings, often finished with pearl drops.',
      ta: 'மணி வடிவக் காதணி, பெரும்பாலும் முத்துத் தொங்கல்களுடன்.',
    },
    product: 'pearl-drop-jimikki',
  },
  {
    id: 'kasu-malai',
    name: { en: 'Kasu Malai', ta: 'காசு மாலை' },
    image: IMAGES.brideYellow,
    text: {
      en: 'A necklace of gold coins, traditionally embossed with Lakshmi.',
      ta: 'லக்ஷ்மி உருவம் பொறித்த தங்கக் காசுகளால் ஆன மாலை.',
    },
    product: 'lakshmi-kasu-malai',
  },
  {
    id: 'haram',
    name: { en: 'Haram', ta: 'ஆரம்' },
    image: IMAGES.goldLayers,
    text: {
      en: 'A long necklace that falls below the chest, often layered.',
      ta: 'மார்புக்குக் கீழே நீளும் நீண்ட மாலை, பெரும்பாலும் அடுக்குகளாக.',
    },
    product: 'kanchi-layered-haram',
  },
  {
    id: 'vanki',
    name: { en: 'Vanki', ta: 'வங்கி' },
    image: IMAGES.vanki,
    text: {
      en: 'An armlet worn on the upper arm, with a V-shaped front.',
      ta: 'மேல் கையில் அணியும், V வடிவ முகப்புள்ள கைவளை.',
    },
    product: 'bridal-vanki',
  },
  {
    id: 'oddiyanam',
    name: { en: 'Oddiyanam', ta: 'ஒட்டியாணம்' },
    image: IMAGES.dancer,
    text: {
      en: 'A waist belt that holds the pleats of the silk saree in place.',
      ta: 'பட்டுப் புடவையின் மடிப்புகளைத் தாங்கும் இடுப்பு அணிகலன்.',
    },
    product: 'temple-oddiyanam',
  },
  {
    id: 'temple',
    name: { en: 'Temple jewellery', ta: 'கோயில் நகைகள்' },
    image: IMAGES.templeNecklace,
    text: {
      en: 'Designs drawn from temple deities and architecture, set with kemp.',
      ta: 'கோயில் தெய்வங்கள், கட்டிடக்கலையிலிருந்து உருவான, கெம்பு பதித்த வடிவங்கள்.',
    },
    product: 'lakshmi-temple-necklace-set',
  },
];

/** Chapter 06: tradition and modernity. */
export const TRADITION_MODERN = {
  traditional: {
    image: IMAGES.templeNecklace,
    label: { en: 'Tradition', ta: 'மரபு' },
    title: { en: 'Kemp, hand-chased gold, temple motifs', ta: 'கெம்பு, கைவேலைத் தங்கம், கோயில் வடிவங்கள்' },
    text: {
      en: 'Fuller forms made for ceremony, with stones set in hand-raised collets.',
      ta: 'சடங்குகளுக்காக உருவான நிறைவான வடிவங்கள்; கைகளால் எழுப்பிய குழிகளில் பதித்த கற்கள்.',
    },
  },
  contemporary: {
    image: IMAGES.gridPendant,
    label: { en: 'Today', ta: 'இன்று' },
    title: { en: 'Lighter lines, diamonds, everyday wear', ta: 'லேசான கோடுகள், வைரங்கள், அன்றாட அணிகலன்' },
    text: {
      en: 'The same motifs, drawn finer, for the office, for travel and for evenings out.',
      ta: 'அதே வடிவங்கள், இன்னும் நுணுக்கமாக: அலுவலகத்துக்கும், பயணத்துக்கும், மாலை நிகழ்வுகளுக்கும்.',
    },
  },
};

/** Trust indicators. Items with a `claim` only render when that claim is enabled in CLAIMS. */
export const TRUST_ITEMS = [
  {
    id: 'hallmark',
    icon: 'ShieldCheck',
    claim: 'bisHallmark',
    title: { en: 'BIS hallmark verification', ta: 'BIS ஹால்மார்க் சரிபார்ப்பு' },
    text: {
      en: 'Every gold piece carries a six-digit HUID that you can check yourself in the BIS CARE app.',
      ta: 'ஒவ்வொரு தங்க நகையிலும் உள்ள ஆறு இலக்க HUID எண்ணை BIS CARE செயலியில் நீங்களே சரிபார்க்கலாம்.',
    },
  },
  {
    id: 'pricing',
    icon: 'Receipt',
    claim: 'transparentPricing',
    title: { en: 'Transparent pricing', ta: 'வெளிப்படையான விலை' },
    text: {
      en: 'Your estimate lists gold value, making charges, stone value and GST separately, at the day’s rate.',
      ta: 'உங்கள் மதிப்பீட்டில் தங்க மதிப்பு, செய்கூலி, கல் மதிப்பு, GST ஆகியவை அன்றைய விலையில் தனித்தனியாகக் காட்டப்படும்.',
    },
  },
  {
    id: 'quality',
    icon: 'Gem',
    claim: 'qualityAssurance',
    title: { en: 'Quality assurance', ta: 'தர உத்தரவாதம்' },
    text: {
      en: 'Gross and net weight, purity and stone details are recorded for every piece and shown on your bill.',
      ta: 'ஒவ்வொரு நகைக்கும் மொத்த, நிகர எடை, தூய்மை, கல் விவரங்கள் பதிவு செய்யப்பட்டு உங்கள் பில்லில் காட்டப்படும்.',
    },
  },
  {
    id: 'secure',
    icon: 'LockKeyhole',
    title: { en: 'Secure enquiries', ta: 'பாதுகாப்பான விசாரணைகள்' },
    text: {
      en: 'Your details are used only to answer your enquiry. This website never asks for payment information.',
      ta: 'உங்கள் விவரங்கள் உங்கள் விசாரணைக்குப் பதிலளிக்க மட்டுமே பயன்படுத்தப்படும். இந்த இணையதளம் கட்டண விவரங்களைக் கேட்பதில்லை.',
    },
  },
  {
    id: 'assist',
    icon: 'Headset',
    title: { en: 'Customer assistance', ta: 'வாடிக்கையாளர் உதவி' },
    text: {
      en: 'Talk to us on WhatsApp, by phone or in the showroom, in Tamil or English.',
      ta: 'வாட்ஸ்அப், தொலைபேசி அல்லது ஷோரூமில், தமிழிலோ ஆங்கிலத்திலோ எங்களுடன் பேசுங்கள்.',
    },
  },
];

/**
 * SAMPLE testimonials, clearly labelled in the UI. Replace with verified
 * customer reviews (with their permission) before launch.
 */
export const TESTIMONIALS = [
  {
    id: 't1',
    sample: true,
    location: { en: 'Madurai', ta: 'மதுரை' },
    purchase: { en: 'Bridal set', ta: 'மணப்பெண் நகைத் தொகுப்பு' },
    quote: {
      en: 'We saw the gold rate, the weight and the making charges for every piece before deciding. My mother said it was the easiest bridal purchase she has made.',
      ta: 'முடிவெடுக்கும் முன்பே ஒவ்வொரு நகையின் தங்க விலை, எடை, செய்கூலி எல்லாவற்றையும் பார்த்தோம். இதுவரை வாங்கியதிலேயே இதுதான் எளிதான மணப்பெண் நகை வாங்குதல் என்றார் என் அம்மா.',
    },
  },
  {
    id: 't2',
    sample: true,
    location: { en: 'Coimbatore', ta: 'கோயம்புத்தூர்' },
    purchase: { en: 'Temple necklace', ta: 'கோயில் நெக்லஸ்' },
    quote: {
      en: 'I wanted a lighter temple necklace I could wear again after the wedding. They redrew the design twice until it felt right.',
      ta: 'திருமணத்துக்குப் பிறகும் அணியக்கூடிய லேசான கோயில் நெக்லஸ் வேண்டும் என்றேன். சரியாக அமையும் வரை வடிவமைப்பை இரண்டு முறை மாற்றி வரைந்தார்கள்.',
    },
  },
  {
    id: 't3',
    sample: true,
    location: { en: 'Chennai', ta: 'சென்னை' },
    purchase: { en: 'Diamond earrings', ta: 'வைரக் காதணிகள்' },
    quote: {
      en: 'I asked about a pair of earrings on WhatsApp late at night and had photos and weights by the next morning.',
      ta: 'இரவு தாமதமாக வாட்ஸ்அப்பில் ஒரு ஜோடி காதணி பற்றிக் கேட்டேன்; மறுநாள் காலையிலேயே புகைப்படங்களும் எடையும் வந்துவிட்டன.',
    },
  },
  {
    id: 't4',
    sample: true,
    location: { en: 'Tiruchirappalli', ta: 'திருச்சிராப்பள்ளி' },
    purchase: { en: "Men's chain", ta: 'ஆண்கள் சங்கிலி' },
    quote: {
      en: "We bought my father's sixtieth-birthday chain here. They checked the HUID with us at the counter before billing.",
      ta: 'என் அப்பாவின் அறுபதாம் பிறந்தநாள் சங்கிலியை இங்கே வாங்கினோம். பில் போடும் முன் கவுண்டரிலேயே எங்களுடன் HUID எண்ணைச் சரிபார்த்தார்கள்.',
    },
  },
];
