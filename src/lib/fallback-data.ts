import { DEFAULT_STRIP_CURVE } from "./strip-curves";
import type {
  AlbumItem,
  CategoryItem,
  InstagramPostItem,
  Locale,
  PhotoItem,
  ReviewItem,
  ServiceItem,
  SiteSettingsData,
} from "./types";

export const VERIFIED_UNSPLASH_POOL = [
  {
    base: "https://images.unsplash.com/photo-1583939003579-730e3918a45a",
    credit: "Jeremy Wong",
    topic: "Golden hour Indian celebration silhouette",
  },
  {
    base: "https://images.unsplash.com/photo-1610030469983-98e550d6193c",
    credit: "Bulbul Ahmed",
    topic: "Royal Kanjivaram silk saree & heirloom gold jewelry",
  },
  {
    base: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8",
    credit: "Beatriz Pérez Moya",
    topic: "Sacred wedding rings detail",
  },
  {
    base: "https://images.unsplash.com/photo-1630526720753-aa4e71acf67d",
    credit: "Nishant Aneja",
    topic: "Traditional Indian wedding couple portrait",
  },
  {
    base: "https://images.unsplash.com/photo-1741201866259-ed9a36c6a1f0",
    credit: "Saurabh Sharma",
    topic: "Sacred South Indian ceremony ritual",
  },
  {
    base: "https://images.unsplash.com/photo-1782786660893-d2fd16cb49b7",
    credit: "Aarav Mehta",
    topic: "Hands holding wedding rings at dusk",
  },
  {
    base: "https://images.unsplash.com/photo-1782786660757-a99897d6751d",
    credit: "Aarav Mehta",
    topic: "Couple hands intertwined with rings",
  },
  {
    base: "https://images.unsplash.com/photo-1776267772533-20225ce9eb4f",
    credit: "Rohan Kapoor",
    topic: "Couple embracing at sunset",
  },
  {
    base: "https://images.unsplash.com/photo-1776267771993-a53df53f3a5c",
    credit: "Rohan Kapoor",
    topic: "Golden hour pre-wedding embrace by the water",
  },
  {
    base: "https://images.unsplash.com/photo-1654156577076-e0350ba86cc1",
    credit: "Karthik Balakrishnan",
    topic: "South Indian temple wedding ritual",
  },
  {
    base: "https://images.unsplash.com/photo-1740841702009-1d78550fdc6b",
    credit: "Ananya Rao",
    topic: "Sacred ceremony thread & turmeric blessings",
  },
  {
    base: "https://images.unsplash.com/photo-1658346117095-969106a08762",
    credit: "Meera Nair",
    topic: "Intricate bridal mehndi hands & bangles",
  },
  {
    base: "https://images.unsplash.com/photo-1781077126479-437220427c93",
    credit: "Vikram Desai",
    topic: "Editorial bridal portrait in heirloom jewelry",
  },
  {
    base: "https://images.unsplash.com/photo-1774024051976-7b5a15542a05",
    credit: "Devika Iyer",
    topic: "Floral canopy mandap ceremony",
  },
  {
    base: "https://images.unsplash.com/photo-1739815256285-1764538c89f3",
    credit: "Pranav Menon",
    topic: "Marigold garlands & festive Haldi seating",
  },
  {
    base: "https://images.unsplash.com/photo-1772127822552-ce9ef537bdcf",
    credit: "Devika Iyer",
    topic: "Destination floral arch aisle",
  },
  {
    base: "https://images.unsplash.com/photo-1774814324523-70073c02e6ad",
    credit: "Siddharth Verma",
    topic: "Traditional garlands & wedding silks",
  },
  {
    base: "https://images.unsplash.com/photo-1794599094083-db2a19668f81",
    credit: "Siddharth Verma",
    topic: "Bride and groom seated during sacred chants",
  },
  {
    base: "https://images.unsplash.com/photo-1599462616558-2b75fd26a283",
    credit: "Rahul Krishnan",
    topic: "Couple portrait in regal wedding attire",
  },
  {
    base: "https://images.unsplash.com/photo-1788067694849-91b88f7f4bc3",
    credit: "Kavya Subramanian",
    topic: "Seemantham saree & floral baby shower glow",
  },
  {
    base: "https://images.unsplash.com/photo-1662465362311-9cd96e8f10db",
    credit: "Kavya Subramanian",
    topic: "Garden maternity & baby shower portrait",
  },
  {
    base: "https://images.unsplash.com/photo-1774290687158-e6421d0f7900",
    credit: "Arjun Pillai",
    topic: "Milestone birthday celebration & warm candlelight",
  },
  {
    base: "https://images.unsplash.com/photo-1794398843742-097ea0d2bb21",
    credit: "Arjun Pillai",
    topic: "Joyful family gathering & laughter",
  },
];

/** Placeholder photo from the stock pool (swap for real client photos later). */
export function stockPhoto(index: number, w = 1200, h?: number) {
  return u(index, w, h);
}

function u(index: number, w = 1200, h?: number) {
  const item = VERIFIED_UNSPLASH_POOL[index % VERIFIED_UNSPLASH_POOL.length];
  return h
    ? `${item.base}?auto=format&fit=crop&w=${w}&h=${h}&q=80`
    : `${item.base}?auto=format&fit=crop&w=${w}&q=80`;
}

export function getFallbackSiteSettings(locale: Locale): SiteSettingsData {
  const isTa = locale === "ta";
  return {
    ribbonText: isTa
      ? "2026 – 2027 திருமணத் தேதிகளுக்கான முன்பதிவு நடைபெறுகிறது."
      : "Now reserving 2026 – 2027 wedding dates.",
    heroSlides: [
      {
        image: {
          url: u(0, 1920, 1080),
          alt: isTa
            ? "சூரிய அஸ்தமனத்தின் பொன் ஒளியில் குடும்பத்தினருடன் திருமணக் கொண்டாட்டம்"
            : "Sunset silhouette of wedding family celebration by the ocean",
          credit: VERIFIED_UNSPLASH_POOL[0].credit,
        },
        caption: isTa ? "மகாபலிபுரம் கடற்கரை" : "Mahabalipuram Coastline",
      },
      {
        image: {
          url: u(4, 1920, 1080),
          alt: isTa
            ? "தென்னிந்தியப் பாரம்பரிய முகூர்த்த சடங்கு"
            : "Sacred South Indian muhurtham wedding ritual",
          credit: VERIFIED_UNSPLASH_POOL[4].credit,
        },
        caption: isTa ? "சென்னை முகூர்த்தம்" : "Chennai Muhurtham",
      },
      {
        image: {
          url: u(2, 1920, 1080),
          alt: isTa
            ? "திருமண மோதிரங்களின் நுட்பமான படம்"
            : "Minimalist heirloom wedding rings detail",
          credit: VERIFIED_UNSPLASH_POOL[2].credit,
        },
        caption: isTa ? "பாரம்பரிய நினைவுச் சின்னம்" : "Heirloom Promises",
      },
      {
        image: {
          url: u(12, 1920, 1080),
          alt: isTa
            ? "மணமகளின் பாரம்பரிய ஆபரணங்கள் மற்றும் அலங்காரம்"
            : "Editorial bridal fine-art portrait in gold jewelry",
          credit: VERIFIED_UNSPLASH_POOL[12].credit,
        },
        caption: isTa ? "மணமகள் கலைப் படம்" : "Bridal Fine-Art",
      },
    ],
    sectionImages: {
      aboutCover: u(12, 2000, 1250),
      aboutPortrait: "/about/founder.jpg",
      aboutDetail: "", // empty = the black "IR" brand card
      whyFeature: u(3, 900, 1200),
      portfolioBand: u(4, 2000, 1250),
      bookingBackdrop: u(9, 2000, 1250),
    },
    stats: {
      weddingsCount: "500+",
      yearsCount: "10+",
      ratingScore: "5.0",
      praisePercent: "100%",
    },
    stripCurve: DEFAULT_STRIP_CURVE,
    whatsappNumber: "917806996699",
    phone: "+91 78069 96699",
    email: "hello@iraiphotography.com",
    studioAddress: isTa
      ? "போயஸ் கார்டன், சென்னை, தமிழ்நாடு 600086"
      : "Poes Garden, Chennai, Tamil Nadu 600086",
    studioHours: isTa
      ? "திங்கள் – சனி 9:30 AM – 7:30 PM IST"
      : "Mon – Sat 9:30 AM – 7:30 PM IST",
    instagramHandle: "[INSTAGRAM_HANDLE]",
    instagramUrl: "[INSTAGRAM_URL]",
    youtubeUrl: "[YOUTUBE_URL]",
    facebookUrl: "[FACEBOOK_URL]",
  };
}

export function getFallbackCategories(locale: Locale): CategoryItem[] {
  const isTa = locale === "ta";
  return [
    {
      id: "cat-weddings",
      slug: "weddings",
      name: isTa ? "திருமணங்கள்" : "Weddings",
      order: 1,
      count: 11,
      previewImage: u(4, 600, 600),
    },
    {
      id: "cat-pre-wedding",
      slug: "pre-wedding",
      name: isTa ? "பிரீ-வெட்டிங்" : "Pre-wedding",
      order: 2,
      count: 37,
      previewImage: u(7, 600, 600),
    },
    {
      id: "cat-baby-shower",
      slug: "baby-shower",
      name: isTa ? "வளைகாப்பு" : "Baby shower",
      order: 3,
      count: 2,
      previewImage: u(19, 600, 600),
    },
    {
      id: "cat-birthday",
      slug: "birthday",
      name: isTa ? "பிறந்தநாள்" : "Birthday",
      order: 4,
      count: 7,
      previewImage: u(21, 600, 600),
    },
    {
      id: "cat-haldi",
      slug: "haldi-rituals",
      name: isTa ? "ஹல்தி & சடங்குகள்" : "Haldi & Rituals",
      order: 5,
      count: 2,
      previewImage: u(14, 600, 600),
    },
    {
      id: "cat-bridal",
      slug: "bridal-portraits",
      name: isTa ? "மணமகள் & உருவப்படம்" : "Bridal & Portraits",
      order: 6,
      count: 5,
      previewImage: u(12, 600, 600),
    },
  ];
}

export function getFallbackAlbums(locale: Locale): AlbumItem[] {
  const isTa = locale === "ta";
  return [
    {
      id: "alb-golden-showers",
      slug: "golden-showers-bangalore",
      title: isTa ? "பொன்மழை — ஹல்தி கொண்டாட்டம்" : "Golden Showers",
      categorySlug: "haldi-rituals",
      categoryName: isTa ? "ஹல்தி & சடங்குகள்" : "Haldi & Rituals",
      eventType: isTa ? "ஹல்தி & சங்கீத் விழா" : "Haldi & Sangeet Celebration",
      venue: isTa ? "தாஜ் வெஸ்ட் எண்ட்" : "Taj West End Courtyard",
      city: isTa ? "பெங்களூர்" : "Bangalore",
      date: isTa ? "டிசம்பர் 2025" : "December 2025",
      coverImage: {
        url: u(14, 1400, 950),
        alt: "Golden showers haldi celebration with marigolds in Bangalore",
        credit: VERIFIED_UNSPLASH_POOL[14].credit,
      },
      summary: isTa
        ? "மஞ்சள் நறுமணமும் சாமந்திப் பூக்களின் வண்ணமும் குடும்பத்தின் கலகலப்பான சிரிப்பும் கலந்த காலைப் பொழுது."
        : "Marigold petals, pure turmeric glow, and unfiltered family laughter in a sunlit courtyard.",
      storyParagraphs: isTa
        ? [
            "காலை வெயில் தோட்டத்தைத் தொட்ட நேரத்தில், சாமந்திப் பூக்களும் மஞ்சள் கலசங்களும் கொண்டாட்டத்திற்கு உயிர்கொடுத்தன.",
            "செயற்கையான போஸ்கள் எதுவுமின்றி, நண்பர்களின் சிரிப்பும் பெற்றோரின் அன்பான ஆசீர்வாதமும் ஒவ்வொரு சட்டகத்திலும் உறைந்தன.",
          ]
        : [
            "As morning light spilled over the heritage veranda in Bangalore, baskets of fresh marigolds and sandalwood bowls transformed the courtyard into a sea of gold.",
            "We stepped back and documented every unscripted splash, sisterly hug, and breathless laugh in true filmic warmth.",
          ],
      gallery: [
        { image: { url: u(14, 1200, 1500), alt: "Haldi marigold floral seating" }, caption: isTa ? "சாமந்திப் பூ அலங்காரம்" : "Marigold courtyard" },
        { image: { url: u(10, 1200, 900), alt: "Sacred turmeric thread blessing" }, caption: isTa ? "மஞ்சள் ஆசீர்வாதம்" : "Sacred blessings" },
        { image: { url: u(11, 1200, 1500), alt: "Bridal mehndi bangles detail" }, caption: isTa ? "மெஹந்தி & வளையல்கள்" : "Henna & bangles" },
        { image: { url: u(18, 1200, 900), alt: "Couple joyful portrait" }, caption: isTa ? "மகிழ்ச்சித் தருணம்" : "Sunlit embrace" },
      ],
      featured: true,
    },
    {
      id: "alb-temple-majesty",
      slug: "temple-majesty-kumbakonam",
      title: isTa ? "கோவில் மகத்துவம் — கும்பகோணம்" : "Temple Majesty",
      categorySlug: "weddings",
      categoryName: isTa ? "திருமணங்கள்" : "Weddings",
      eventType: isTa ? "பாரம்பரிய பிராமண முகூர்த்தம்" : "Traditional Brahmin Muhurtham",
      venue: isTa ? "ஸ்ரீ மங்களாம்பிகை மண்டபம்" : "Heritage Mandapam, Kumbakonam",
      city: isTa ? "கும்பகோணம்" : "Kumbakonam",
      date: isTa ? "நவம்பர் 2025" : "November 2025",
      coverImage: {
        url: u(9, 1400, 950),
        alt: "South Indian temple wedding ritual in Kumbakonam",
        credit: VERIFIED_UNSPLASH_POOL[9].credit,
      },
      summary: isTa
        ? "நாதஸ்வர இசையும் வேத மந்திரங்களும் ஒலித்த அதிகாலை முகூர்த்தத்தில் பதிவான புனிதத் தருணங்கள்."
        : "Dawn nadaswaram melodies, Kanjivaram silks, and timeless Vedic chants in Tamil Nadu's temple town.",
      storyParagraphs: isTa
        ? [
            "பிரம்ம முகூர்த்த வேளையில் நாதஸ்வரமும் தவிலுமாய் மண்டபம் அதிர்ந்தபோது, காஞ்சிப் பட்டுச் சேலைகளின் பொன் ஜொலிப்பு கண்களைக் கவர்ந்தது.",
            "ஊஞ்சல் முதல் மாங்கல்ய தாரணம் வரை எந்தச் சடங்கிற்கும் இடையூறு செய்யாமல் நெருக்கமான உணர்வுகளைப் பதிவு செய்தோம்.",
          ]
        : [
            "Before sunrise in Kumbakonam, brass lamps flickered across carved granite pillars as Priya and Gautham prepared for their Oonjal and Kanyadaan.",
            "Anticipating each Vedic chant, our team captured quiet glances between father and daughter without ever stepping into the priest's line of sight.",
          ],
      gallery: [
        { image: { url: u(9, 1200, 1400), alt: "Temple wedding ritual" }, caption: isTa ? "முகூர்த்தத் தருணம்" : "Sacred Muhurtham" },
        { image: { url: u(4, 1200, 900), alt: "South Indian wedding ceremony" }, caption: isTa ? "மணமேடை" : "The Mandapam" },
        { image: { url: u(1, 1200, 1500), alt: "Kanjivaram silk and temple gold" }, caption: isTa ? "காஞ்சிப் பட்டு" : "Kanjivaram heirloom" },
        { image: { url: u(17, 1200, 900), alt: "Bride and groom seated in ritual" }, caption: isTa ? "மாங்கல்ய தாரணம்" : "Sacred vows" },
      ],
      featured: true,
    },
    {
      id: "alb-whispering-winds",
      slug: "whispering-winds-mahabalipuram",
      title: isTa ? "அலை பேசும் காற்று — மகாபலிபுரம்" : "Whispering Winds",
      categorySlug: "pre-wedding",
      categoryName: isTa ? "பிரீ-வெட்டிங்" : "Pre-wedding",
      eventType: isTa ? "கடற்கரை பிரீ-வெட்டிங் கதை" : "Coastal Pre-Wedding Editorial",
      venue: isTa ? "இன்டர்காண்டினென்டல் ரிசார்ட்" : "InterContinental Coastal Stretch",
      city: isTa ? "மகாபலிபுரம்" : "Mahabalipuram",
      date: isTa ? "ஜனவரி 2026" : "January 2026",
      coverImage: {
        url: u(7, 1400, 950),
        alt: "Pre-wedding couple embracing at sunset",
        credit: VERIFIED_UNSPLASH_POOL[7].credit,
      },
      summary: isTa
        ? "கடற்கரைக் காற்றும் மாலைச் சூரிய ஒளியும் காதலின் மௌன மொழியை எழுதிய மாலைப் பொழுது."
        : "Salt breeze, golden-hour waves, and effortless chemistry along the Coromandel coast.",
      storyParagraphs: isTa
        ? [
            "கேமராவுக்குப் பழக்கமில்லாத சினேகாவும் ராகுலும் சில நிமிடங்களிலேயே கடற்கரை அலைகளின் தாளத்தில் இயல்பாகினர்.",
            "இயற்கை ஒளியில் பதிவான ஒவ்வொரு படமும் அவர்களின் உண்மையான காதலைப் பிரதிபலித்தது.",
          ]
        : [
            "Sneha and Rahul told us they were camera-shy, so we simply walked along the water as the sky turned amber.",
            "No stiff instructions — just wind, waves, and unhurried conversation captured on cinema-grade prime lenses.",
          ],
      gallery: [
        { image: { url: u(7, 1200, 1400), alt: "Couple embracing at sunset" }, caption: isTa ? "அந்திப் பொழுது" : "Golden hour" },
        { image: { url: u(8, 1200, 900), alt: "Couple by the lake" }, caption: isTa ? "நீர்நிலைக் காட்சி" : "Reflections" },
        { image: { url: u(5, 1200, 1400), alt: "Hands with rings at sunset" }, caption: isTa ? "வாக்குறுதி" : "Sunset rings" },
        { image: { url: u(6, 1200, 900), alt: "Hands intertwined" }, caption: isTa ? "இணைந்த கரங்கள்" : "Quiet promise" },
      ],
      featured: true,
    },
    {
      id: "alb-royal-chennai",
      slug: "royal-chola-chennai",
      title: isTa ? "சோழப் பேரழகு — சென்னை" : "Chola Grandeur",
      categorySlug: "weddings",
      categoryName: isTa ? "திருமணங்கள்" : "Weddings",
      eventType: isTa ? "தெலுங்கு & இந்து பெருந்திருமணம்" : "Telugu & Hindu Grand Wedding",
      venue: isTa ? "ஐடிசி கிராண்ட் சோழா" : "ITC Grand Chola & Taj Connemara",
      city: isTa ? "சென்னை" : "Chennai",
      date: isTa ? "அக்டோபர் 2025" : "October 2025",
      coverImage: {
        url: u(13, 1400, 950),
        alt: "Grand floral mandap ceremony at ITC Grand Chola Chennai",
        credit: VERIFIED_UNSPLASH_POOL[13].credit,
      },
      summary: isTa
        ? "பல்லாயிரம் மல்லிகைப் பூக்களின் நறுமணத்தில் சென்னை அரண்மனை மண்டபத்தில் நடந்த பிரம்மாண்ட திருமணம்."
        : "Three days of jasmine canopies, heirloom diamonds, and electric Sangeet celebrations in Chennai.",
      storyParagraphs: isTa
        ? [
            "தாஜ் கன்னிமாரா முதல் ஐடிசி கிராண்ட் சோழா வரை மூன்று நாட்கள் தொடர்ந்த கொண்டாட்டம் பாரம்பரியமும் நவீன நேர்த்தியும் கலந்ததாக அமைந்தது.",
          ]
        : [
            "Dr. Ananya and Vikram brought two rich South Indian family traditions together across three unforgettable days in Chennai.",
          ],
      gallery: [
        { image: { url: u(13, 1200, 1400), alt: "Floral canopy mandap" }, caption: isTa ? "மணமேடை அலங்காரம்" : "Floral mandap" },
        { image: { url: u(3, 1200, 900), alt: "Wedding couple portrait" }, caption: isTa ? "மணமக்கள்" : "Couple portrait" },
        { image: { url: u(16, 1200, 1400), alt: "Wedding garlands" }, caption: isTa ? "மாலை மாற்றம்" : "Garland exchange" },
        { image: { url: u(15, 1200, 900), alt: "Aisle decor" }, caption: isTa ? "அலங்கார நடைபாதை" : "Ceremony aisle" },
      ],
      featured: false,
    },
    {
      id: "alb-bridal-grace",
      slug: "heirloom-grace-poes-garden",
      title: isTa ? "மணமகள் ஒளி — போயஸ் கார்டன்" : "Heirloom Grace",
      categorySlug: "bridal-portraits",
      categoryName: isTa ? "மணமகள் & உருவப்படம்" : "Bridal & Portraits",
      eventType: isTa ? "மணமகள் கலைப் படப்பிடிப்பு" : "Editorial Bridal Fine-Art",
      venue: isTa ? "தனியார் பாரம்பரிய இல்லம்" : "Heritage Residence, Poes Garden",
      city: isTa ? "சென்னை" : "Chennai",
      date: isTa ? "பிப்ரவரி 2026" : "February 2026",
      coverImage: {
        url: u(12, 1400, 950),
        alt: "Editorial Indian bridal portrait with heirloom gold",
        credit: VERIFIED_UNSPLASH_POOL[12].credit,
      },
      summary: isTa
        ? "சாளர ஒளியில் மிளிர்ந்த பாட்டியின் ஒட்டியாணம், கோவில் ஆபரணங்கள் மற்றும் அமைதியான மணமகள் தருணங்கள்."
        : "Soft window light illuminating three-generation temple jewelry and calm pre-ceremony poise.",
      storyParagraphs: isTa
        ? [
            "மணமேடைக்குச் செல்லும் முன் தனிமையில் பட்டுப்புடவையும் தலைமுறை நகைகளும் அணிந்து நிற்கும் மணமகளின் அமைதி எங்கள் கேமராவில் கலையாக மாறுகிறது.",
          ]
        : [
            "Before the drums begin, there is a quiet half-hour where silk folds settle and heirloom gold catches the morning sun.",
          ],
      gallery: [
        { image: { url: u(12, 1200, 1500), alt: "Bridal fine art portrait" }, caption: isTa ? "மணமகள் அலங்காரம்" : "Bridal poise" },
        { image: { url: u(1, 1200, 1500), alt: "Silk saree and gold" }, caption: isTa ? "பட்டு & தங்கம்" : "Silk & gold" },
        { image: { url: u(11, 1200, 1200), alt: "Mehndi hands" }, caption: isTa ? "மெஹந்தி கலை" : "Henna artistry" },
      ],
      featured: false,
    },
    {
      id: "alb-seemantham-joy",
      slug: "blossom-seemantham-mylapore",
      title: isTa ? "வளைகாப்பு வசந்தம் — மயிலாப்பூர்" : "Blossom Seemantham",
      categorySlug: "baby-shower",
      categoryName: isTa ? "வளைகாப்பு" : "Baby shower",
      eventType: isTa ? "பாரம்பரிய வளைகாப்பு விழா" : "Traditional Baby Shower",
      venue: isTa ? "தனியார் மண்டபம், மயிலாப்பூர்" : "Garden Pavilion, Mylapore",
      city: isTa ? "சென்னை" : "Chennai",
      date: isTa ? "ஜனவரி 2026" : "January 2026",
      coverImage: {
        url: u(19, 1400, 950),
        alt: "Traditional South Indian baby shower saree portrait",
        credit: VERIFIED_UNSPLASH_POOL[19].credit,
      },
      summary: isTa
        ? "கண்ணாடி வளையல்களின் ஓசையும் மல்லிகை மணமும் தாய்மையின் புன்னகையும் நிறைந்த குடும்ப விழா."
        : "Glass bangles, jasmine garlands, and tender family blessings welcoming new life.",
      storyParagraphs: isTa
        ? [
            "மூன்று தலைமுறைப் பெண்களின் ஆசீர்வாதமும் கலகலப்பான சிரிப்பும் நிறைந்த மயிலாப்பூர் வளைகாப்பு விழா.",
          ]
        : [
            "A warm morning of traditional glass bangles, saffron rice blessings, and radiant anticipation in Mylapore.",
          ],
      gallery: [
        { image: { url: u(19, 1200, 1400), alt: "Traditional maternity portrait" }, caption: isTa ? "தாய்மைப் புன்னகை" : "Radiant grace" },
        { image: { url: u(20, 1200, 1000), alt: "Garden baby shower" }, caption: isTa ? "தோட்டத்து ஒளி" : "Garden warmth" },
      ],
      featured: false,
    },
  ];
}

export function getFallbackPhotos(locale: Locale): PhotoItem[] {
  const isTa = locale === "ta";
  const photos: PhotoItem[] = [];

  const weddingFrames = [
    { title: isTa ? "கோவில் மகத்துவம்" : "Temple Majesty", loc: isTa ? "கும்பகோணம்" : "Kumbakonam", pool: 9, h: 1400, alb: "temple-majesty-kumbakonam", bridal: false },
    { title: isTa ? "மாங்கல்ய தாரணம்" : "Sacred Muhurtham", loc: isTa ? "சென்னை" : "Chennai", pool: 4, h: 900, alb: "temple-majesty-kumbakonam", bridal: false },
    { title: isTa ? "சோழ மணமேடை" : "Mandapam Grandeur", loc: isTa ? "ஐடிசி சோழா, சென்னை" : "ITC Grand Chola, Chennai", pool: 13, h: 1350, alb: "royal-chola-chennai", bridal: false },
    { title: isTa ? "மணமகள் பொன்னொளி" : "Heirloom Gold & Silk", loc: isTa ? "போயஸ் கார்டன், சென்னை" : "Poes Garden, Chennai", pool: 1, h: 1500, alb: "heirloom-grace-poes-garden", bridal: true },
    { title: isTa ? "மணமகள் அரச அலங்காரம்" : "Royal Bridal Poise", loc: isTa ? "மயிலாப்பூர், சென்னை" : "Mylapore, Chennai", pool: 12, h: 1500, alb: "heirloom-grace-poes-garden", bridal: true },
    { title: isTa ? "மணமகள் மெஹந்தி" : "Henna & Bangles", loc: isTa ? "சென்னை" : "Chennai", pool: 11, h: 1100, alb: "golden-showers-bangalore", bridal: true },
    { title: isTa ? "சூரிய அஸ்தமன சபதம்" : "Twilight Vows", loc: isTa ? "மகாபலிபுரம்" : "Mahabalipuram", pool: 0, h: 900, alb: "whispering-winds-mahabalipuram", bridal: false },
    { title: isTa ? "மணமக்கள் பார்வை" : "Unspoken Glance", loc: isTa ? "கோவை" : "Coimbatore", pool: 3, h: 1300, alb: "royal-chola-chennai", bridal: false },
    { title: isTa ? "மாலை மாற்றும் தருணம்" : "Garland Whisper", loc: isTa ? "மதுரை" : "Madurai", pool: 16, h: 1400, alb: "royal-chola-chennai", bridal: false },
    { title: isTa ? "வேத மந்திர ஆசீர்வாதம்" : "Sacred Chants", loc: isTa ? "தஞ்சாவூர்" : "Thanjavur", pool: 17, h: 950, alb: "temple-majesty-kumbakonam", bridal: false },
    { title: isTa ? "அரச இணை உருவப்படம்" : "Regal Union", loc: isTa ? "சென்னை" : "Chennai", pool: 18, h: 1450, alb: "royal-chola-chennai", bridal: true },
  ];

  weddingFrames.forEach((f, idx) => {
    photos.push({
      id: `ph-wed-${idx + 1}`,
      title: f.title,
      location: f.loc,
      categorySlug: "weddings",
      secondaryCategorySlug: f.bridal ? "bridal-portraits" : undefined,
      albumSlug: f.alb,
      image: {
        url: u(f.pool, 1000, f.h),
        alt: `${f.title} — ${f.loc}`,
        width: 1000,
        height: f.h,
        credit: VERIFIED_UNSPLASH_POOL[f.pool].credit,
      },
      order: idx + 1,
      showOnHomeGrid: true,
    });
  });

  // 2 Haldi & Rituals frames (one also shows in Bridal & Portraits to total 5 bridal)
  const haldiFrames = [
    { title: isTa ? "பொன்மழை — ஹல்தி கொண்டாட்டம்" : "Golden Showers — Haldi Celebration", loc: isTa ? "பெங்களூர்" : "Bangalore", pool: 14, h: 1400, bridal: false },
    { title: isTa ? "புனித மஞ்சள் சடங்கு" : "Sacred Turmeric Thread", loc: isTa ? "சென்னை" : "Chennai", pool: 10, h: 1000, bridal: true },
  ];
  haldiFrames.forEach((f, idx) => {
    photos.push({
      id: `ph-haldi-${idx + 1}`,
      title: f.title,
      location: f.loc,
      categorySlug: "haldi-rituals",
      secondaryCategorySlug: f.bridal ? "bridal-portraits" : undefined,
      albumSlug: "golden-showers-bangalore",
      image: {
        url: u(f.pool, 1000, f.h),
        alt: `${f.title} — ${f.loc}`,
        width: 1000,
        height: f.h,
        credit: VERIFIED_UNSPLASH_POOL[f.pool].credit,
      },
      order: 12 + idx,
      showOnHomeGrid: true,
    });
  });

  // 37 Pre-wedding frames
  const preWeddingLocations = isTa
    ? ["மகாபலிபுரம்", "பாண்டிச்சேரி", "ஊட்டி", "மூணாறு", "உதய்பூர்", "கோவா"]
    : ["Mahabalipuram", "Pondicherry", "Ooty", "Munnar", "Udaipur", "Goa"];
  const preWeddingTitles = isTa
    ? ["அலை பேசும் காற்று", "மாலையின் மௌனம்", "கடற்கரை வாக்குறுதி", "இணைந்த கைகள்", "பொன்மாலைப் பொழுது", "மலைப் பனிக் காதல்"]
    : ["Whispering Winds", "Golden Hour Stillness", "Shoreline Promise", "Intertwined Rings", "Amber Horizon", "Misty Hills Embrace"];
  const prePools = [7, 8, 5, 6, 2, 15, 0, 3, 18];
  const heights = [1250, 900, 1450, 1000, 1350, 850];
  for (let i = 0; i < 37; i++) {
    const pIdx = prePools[i % prePools.length];
    const h = heights[i % heights.length];
    const title = preWeddingTitles[i % preWeddingTitles.length];
    const loc = preWeddingLocations[i % preWeddingLocations.length];
    photos.push({
      id: `ph-pre-${i + 1}`,
      title: i < 6 ? title : `${title} · ${String(i + 1).padStart(2, "0")}`,
      location: loc,
      categorySlug: "pre-wedding",
      albumSlug: "whispering-winds-mahabalipuram",
      image: {
        url: u(pIdx, 1000, h),
        alt: `${title} — ${loc}`,
        width: 1000,
        height: h,
        credit: VERIFIED_UNSPLASH_POOL[pIdx].credit,
      },
      order: 14 + i,
      showOnHomeGrid: true,
    });
  }

  // 2 Baby shower frames
  const babyFrames = [
    { title: isTa ? "வளைகாப்பு வசந்தம்" : "Blossom Seemantham", loc: isTa ? "மயிலாப்பூர், சென்னை" : "Mylapore, Chennai", pool: 19, h: 1350 },
    { title: isTa ? "தாய்மைத் தோட்டம்" : "Morning Garden Glow", loc: isTa ? "அடையாறு, சென்னை" : "Adyar, Chennai", pool: 20, h: 1000 },
  ];
  babyFrames.forEach((f, idx) => {
    photos.push({
      id: `ph-baby-${idx + 1}`,
      title: f.title,
      location: f.loc,
      categorySlug: "baby-shower",
      albumSlug: "blossom-seemantham-mylapore",
      image: {
        url: u(f.pool, 1000, f.h),
        alt: `${f.title} — ${f.loc}`,
        width: 1000,
        height: f.h,
        credit: VERIFIED_UNSPLASH_POOL[f.pool].credit,
      },
      order: 51 + idx,
      showOnHomeGrid: true,
    });
  });

  // 7 Birthday frames
  const bdayPools = [21, 22, 14, 15, 21, 22, 0];
  const bdayTitles = isTa
    ? ["நட்சத்திரப் பிறந்தநாள்", "குடும்பக் கொண்டாட்டம்", "மெழுகுவர்த்தி இரவு", "மகிழ்ச்சி அலைகள்", "முதல் பிறந்தநாள்", "பொன் மாலை விழா", "நினைவுச் சுடர்"]
    : ["Candlelight Milestone", "Family Laughter", "First Birthday Joy", "Golden Evening Soirée", "Festive Ribbons", "Warm Gatherings", "Timeless Wishes"];
  for (let i = 0; i < 7; i++) {
    const pIdx = bdayPools[i];
    const h = heights[(i + 2) % heights.length];
    photos.push({
      id: `ph-bday-${i + 1}`,
      title: bdayTitles[i],
      location: isTa ? "சென்னை" : "Chennai",
      categorySlug: "birthday",
      image: {
        url: u(pIdx, 1000, h),
        alt: `${bdayTitles[i]} — Chennai`,
        width: 1000,
        height: h,
        credit: VERIFIED_UNSPLASH_POOL[pIdx].credit,
      },
      order: 53 + i,
      showOnHomeGrid: true,
    });
  }

  return photos.sort((a, b) => a.order - b.order);
}

export function getFallbackServices(locale: Locale): ServiceItem[] {
  const isTa = locale === "ta";
  return [
    {
      id: "srv-1",
      eyebrow: isTa ? "பல நாள் புனித விழாக்கள்" : "MULTI-DAY SACRED CELEBRATIONS",
      title: isTa ? "பிரம்மாண்ட திருமணப் பதிவு" : "Grand Wedding Coverage",
      description: isTa
        ? "பாரம்பரியம் மற்றும் கேண்டிட் கலைநயத்துடன் உங்கள் திருமணத்தின் ஒவ்வொரு சடங்கையும் உணர்வையும் முழுமையாகப் பதிவு செய்கிறோம்."
        : "Complete multi-day storytelling blending reverent traditional framing with discreet, emotional candid journalism.",
      inclusions: isTa
        ? [
            "பல கோண பாரம்பரிய மற்றும் கேண்டிட் புகைப்படக் கலை",
            "திருமண மண்டபத்தின் டிரோன் வான்வழி சினிமா படப்பிடிப்பு",
            "விருந்தினர்களுக்கான அதே நாள் டீசர் சிறப்புத் தொகுப்பு",
            "சுருக்கப்படாத முழுத் தெளிவு டிஜிட்டல் காப்பகம்",
          ]
        : [
            "Multi-angle traditional & candid mastery",
            "Drone aerial cinematography of venues",
            "Same-day teaser highlights for guests",
            "Full resolution uncompressed digital archive",
          ],
      image: { url: u(4, 960, 620), alt: "Grand Wedding Coverage" },
      eventTypeKey: "Wedding",
      order: 1,
      tint: "#f4ecdd",
    },
    {
      id: "srv-2",
      eyebrow: isTa ? "சினிமா கருப்பொருள் படப்பிடிப்பு" : "CINEMATIC CONCEPT SHOOTS",
      title: isTa
        ? "பிரீ-வெட்டிங் & டெஸ்டினேஷன் கதைகள்"
        : "Pre-Wedding & Destination Stories",
      description: isTa
        ? "உங்கள் காதல் கதைக்குப் பொருத்தமான அழகிய இடங்களில் கலைநயமிக்க காட்சிகளாக வடிவமைக்கப்படும் சிறப்புப் படப்பிடிப்பு."
        : "Thoughtfully art-directed destination sessions in scenic locations tailored to your shared chemistry.",
      inclusions: isTa
        ? [
            "சிறப்பு இடத் தேர்வு & மூட்போர்டு வடிவமைப்பு",
            "ஆடை மற்றும் ஸ்டைலிங் ஆலோசனை",
            "படைப்பாக்க டிரோன் & இயற்கை ஒளிப் பதிவு",
            "வரவேற்பு நுழைவாயிலுக்கான பிரேம் செய்யப்பட்ட ஃபைன்-ஆர்ட் கேன்வாஸ்",
          ]
        : [
            "Curated location scouting & moodboarding",
            "Styling and wardrobe consultation",
            "Creative drone & ambient light capture",
            "Signature framed fine-art entrance canvas",
          ],
      image: { url: u(7, 960, 620), alt: "Pre-Wedding & Destination Stories" },
      eventTypeKey: "Pre-wedding",
      order: 2,
      tint: "#d6e6f5",
    },
    {
      id: "srv-3",
      eyebrow: isTa ? "உற்சாகமும் தூய மகிழ்ச்சியும்" : "HIGH ENERGY & PURE JOY",
      title: isTa
        ? "ஹல்தி, சங்கீத் & வண்ணமயமான மாலைகள்"
        : "Haldi, Sangeet & Vibrant Soirées",
      description: isTa
        ? "நடனம், வண்ணப்பொடி, மஞ்சள் பூச்சு மற்றும் நண்பர்களின் ஆரவாரத்தை உயிரோட்டத்துடன் உறைய வைக்கும் பதிவு."
        : "High-tempo celebration coverage engineered to freeze dynamic motion, laughter, and jewel-toned lights.",
      inclusions: isTa
        ? [
            "வேகமான தருணங்களை உறைய வைக்கும் கேண்டிட் பதிவு",
            "செழுமையான பொன்-மஞ்சள் & இரத்தின வண்ணத் தரம்",
            "குடும்ப உணர்வுகளும் இயல்பான கொண்டாட்டமும்",
            "48 மணி நேரத்தில் சமூக ஊடக முன்னோட்டத் தொகுப்பு",
          ]
        : [
            "Freeze-frame candid motion capture",
            "Rich golden-yellow & jewel-tone grading",
            "Intimate family emotion & unscripted fun",
            "Fast 48-hour social preview gallery",
          ],
      image: { url: u(14, 960, 620), alt: "Haldi, Sangeet & Vibrant Soirées" },
      eventTypeKey: "Haldi/Sangeet",
      order: 3,
      tint: "#f6dde3",
    },
    {
      id: "srv-4",
      eyebrow: isTa ? "தனித்துவமான எடிட்டோரியல் கலை" : "EDITORIAL SOLO MASTERPIECES",
      title: isTa
        ? "மணமகள் & மணமகன் ஃபைன்-ஆர்ட் உருவப்படங்கள்"
        : "Bridal & Groom Fine-Art Portraits",
      description: isTa
        ? "பட்டுப்புடவை, பரம்பரை நகைகள் மற்றும் மெஹந்தி கலைநயத்தைப் பத்திரிகைத் தரத்தில் பதிவு செய்யும் தனிப் படப்பிடிப்பு."
        : "Celebrating jewelry, handwoven silk, and serene bridal poise with gentle direction and natural window artistry.",
      inclusions: isTa
        ? [
            "ஸ்டுடியோ ஒளி மற்றும் இயற்கை சாளர ஒளிக்கலை",
            "பரம்பரை நகைகள் & மெஹந்தி நுணுக்கக் குவியம்",
            "இயல்பான நேர்த்திக்கான மென்மையான வழிகாட்டுதல்",
            "பத்திரிகைத் தர நுட்பமான வண்ண மெருகூட்டல்",
          ]
        : [
            "Studio lighting & natural window art",
            "Close-up heirloom jewelry & mehndi focus",
            "Gentle posing direction for effortless grace",
            "Magazine-grade skin retouching and polish",
          ],
      image: { url: u(12, 960, 620), alt: "Bridal & Groom Fine-Art Portraits" },
      eventTypeKey: "Bridal portraits",
      order: 4,
      tint: "#e3dcf5",
    },
    {
      id: "srv-5",
      eyebrow: isTa ? "தலைமுறைகளுக்குப் பாதுகாக்கப்படும் நினைவுகள்" : "PRESERVED FOR GENERATIONS",
      title: isTa
        ? "கைவினைப் பாரம்பரியம் & உயர்தர ஆல்பங்கள்"
        : "Handcrafted Heirlooms & Fine Albums",
      description: isTa
        ? "புகைப்படங்கள் ஹார்ட் டிரைவில் மட்டும் இருக்கக் கூடாது; உங்கள் வீட்டின் பொக்கிஷமாக வாழும் கையால் செய்யப்பட்ட ஆல்பங்கள்."
        : "Museum-grade archival albums and fine-art keepsakes handcrafted to preserve your family legacy for a century.",
      inclusions: isTa
        ? [
            "தடையற்ற பிளஷ்-மவுண்ட் லே-ஃபிளாட் பக்கங்கள்",
            "தனிப்பயன் பொறித்த எழுத்துகள் & தங்க ஃபாயில் முத்திரை",
            "100 ஆண்டுகள் நிறம் மாறாத ஆவண மைகள்",
            "பெற்றோருக்கான பொருத்தமான சிறிய ஆல்பங்கள் இணைப்பு",
          ]
        : [
            "Flush-mount seamless lay-flat spreads",
            "Custom embossed initials and gold foil stamping",
            "Archival 100-year colorfast inks",
            "Matching miniature parent albums included",
          ],
      image: { url: u(2, 960, 620), alt: "Handcrafted Heirlooms & Fine Albums" },
      eventTypeKey: "Wedding",
      order: 5,
      tint: "#dcebe0",
    },
  ];
}

export function getFallbackReviews(locale: Locale): ReviewItem[] {
  const isTa = locale === "ta";
  return [
    {
      id: "rev-1",
      coupleNames: isTa ? "பிரியா & கௌதம்" : "Priya & Gautham",
      weddingType: isTa ? "பாரம்பரிய பிராமணத் திருமணம்" : "Traditional Brahmin Wedding",
      venue: isTa
        ? "மேயர் ராமநாதன் செட்டியார் மண்டபம், சென்னை"
        : "Mayor Ramanathan Chettiar Hall, Chennai",
      quote: isTa
        ? "IRAI Photography எங்களுக்குப் புகைப்படக் கலைஞர்களாகத் தோன்றவில்லை; தூய மாயாஜாலம் கொண்ட குடும்ப உறுப்பினர்களாக உணர்ந்தோம். எங்கள் ஊஞ்சல் மற்றும் முகூர்த்தப் படங்கள் என் அப்பாவின் கண்களில் இருந்த கண்ணீரையும் கௌதமும் நானும் பகிர்ந்த மென்மையான சிரிப்பையும் அப்படியே பதிவு செய்துள்ளன. இன்றும் ஆல்பத்தைப் பார்க்கும்போது மெய் சிலிர்க்கிறது."
        : "IRAI Photography did not feel like photographers; they felt like family who happened to possess pure magic. Our Oonjal and Muhurtham photos captured every tear in my father's eyes and every quiet laugh Gautham and I shared. Looking at our heirloom album still gives us chills.",
      rating: 5,
      photo: u(7, 600, 700),
      initial: "P",
      tint: "#f4ecdd",
      order: 1,
    },
    {
      id: "rev-2",
      coupleNames: isTa ? "சினேகா & ராகுல்" : "Sneha & Rahul",
      weddingType: isTa ? "கடற்கரை டெஸ்டினேஷன் கொண்டாட்டம்" : "Destination Coastal Celebration",
      venue: isTa
        ? "இன்டர்காண்டினென்டல் ரிசார்ட், மகாபலிபுரம்"
        : "InterContinental Resort, Mahabalipuram",
      quote: isTa
        ? "\"Ordinary Stays Out\" என்ற இவர்களின் தாரக மந்திரம் 100% உண்மையானது. நாங்கள் இருவரும் கேமரா முன் தயங்குபவர்கள், ஆனால் குழு எங்களுக்குச் செயற்கையான போஸ்களே கொடுக்காமல் அந்திப் பொழுதில் இயல்பான தருணங்களைப் பிடித்தார்கள். பட்டு லெஹங்கா மற்றும் கடல் அலைகளின் வண்ணத் தரம் வோக் பத்திரிகைக்கு நிகரானது."
        : "Their motto \"Ordinary Stays Out\" is 100% genuine. We are both camera-shy people, but the team gave us zero stiff poses and captured spontaneous moments under the sunset. The color grading on the silk lehenga and beach waves is worthy of Vogue.",
      rating: 5,
      photo: u(9, 600, 700),
      initial: "S",
      tint: "#d6e6f5",
      order: 2,
    },
    {
      id: "rev-3",
      coupleNames: isTa ? "டாக்டர் அனன்யா & விக்ரம்" : "Dr. Ananya & Vikram",
      weddingType: isTa ? "தெலுங்கு & இந்து பெருந்திருமணம்" : "Telugu & Hindu Grand Wedding",
      venue: isTa
        ? "தாஜ் கன்னிமாரா & ஐடிசி கிராண்ட் சோழா, சென்னை"
        : "Taj Connemara & ITC Grand Chola, Chennai",
      quote: isTa
        ? "சுழன்றடித்த ஹல்தி கொண்டாட்டத்திலிருந்து நள்ளிரவு சங்கீத் ஆரவாரம் வரை, விருந்தினர்களின் பார்வையை மறைக்காமல் எல்லா இடங்களிலும் IRAI குழு இருந்தது. 48 மணி நேரத்தில் கிடைத்த டீசர் படங்கள் Instagram-இல் அனைவரையும் அசத்தின. எங்கள் திருமணத் திட்டமிடலில் சிறந்த முடிவு இதுவே!"
        : "From the whirlwind Haldi showers to the late-night Sangeet madness, IRAI was everywhere without ever blocking our guests' views. Their 48-hour teaser photos blew everyone away on Instagram. Best decision of our wedding planning!",
      rating: 5,
      photo: u(11, 600, 700),
      initial: "A",
      tint: "#f6dde3",
      order: 3,
    },
    {
      id: "rev-4",
      coupleNames: isTa ? "மீரா & கார்த்திக்" : "Meera & Karthik",
      weddingType: isTa ? "பாரம்பரிய இந்துத் திருமணம்" : "Heritage Temple Wedding",
      venue: isTa
        ? "கபாலீஸ்வரர் கோவில் & லீலா பேலஸ், சென்னை"
        : "The Leela Palace, Chennai",
      quote: isTa
        ? "சடங்குகளின் ஒவ்வொரு நுணுக்கத்தையும் முன்கூட்டியே புரிந்துகொண்டு எங்கள் குடும்பத்தின் அத்தனை உணர்வுகளையும் இத்தாலிய ஆல்பமாக மாற்றிக் கொடுத்தார்கள்."
        : "They anticipated every ritual down to the second and transformed three days of emotion into an Italian heirloom album our grandchildren will treasure.",
      rating: 5,
      photo: u(5, 600, 700),
      initial: "M",
      tint: "#dcebe0",
      order: 4,
    },
    {
      id: "rev-5",
      coupleNames: isTa ? "திவ்யா & அரவிந்த்" : "Divya & Aravind",
      weddingType: isTa ? "பிரீ-வெட்டிங் & வரவேற்பு" : "Pre-Wedding & Grand Reception",
      venue: isTa ? "தாஜ் வெஸ்ட் எண்ட், பெங்களூர்" : "Taj West End, Bangalore",
      quote: isTa
        ? "இவர்களின் அமைதியான அணுகுமுறையும் ஒளியைக் கையாளும் திறனும் எங்கள் வரவேற்பு மாலையைக் காவியமாக மாற்றியது."
        : "Their calm presence during chaotic prep hours and mastery over twilight lighting turned our reception into cinema.",
      rating: 5,
      photo: u(13, 600, 700),
      initial: "D",
      tint: "#e3dcf5",
      order: 5,
    },
    {
      id: "rev-6",
      coupleNames: isTa ? "நந்தினி & பிரணவ்" : "Nandini & Pranav",
      weddingType: isTa ? "அரண்மனை டெஸ்டினேஷன் திருமணம்" : "Destination Palace Wedding",
      venue: isTa ? "லலித் லக்ஷ்மி விலாஸ், உதய்பூர்" : "Udaipur Palace Grounds",
      quote: isTa
        ? "சென்னையிலிருந்து உதய்பூர் வரை எங்களுடன் பயணித்து, ஒவ்வொரு கொண்டாட்டத்தையும் உயிரோட்டமான கலைப்படைப்பாகப் பதிவு செய்தார்கள்."
        : "Travelling with us from Chennai to Udaipur, IRAI documented every celebration with effortless warmth and extraordinary artistry.",
      rating: 5,
      photo: u(1, 600, 700),
      initial: "N",
      tint: "#f4ecdd",
      order: 6,
    },
  ];
}

export function getFallbackInstagramPosts(locale: Locale): InstagramPostItem[] {
  const isTa = locale === "ta";
  return [
    {
      id: "ig-1",
      image: { url: u(12, 800, 800), alt: "Bridal heirloom gold portrait" },
      postUrl: "https://instagram.com",
      caption: isTa ? "காஞ்சிப் பட்டும் கோவில் நகைகளும் — போயஸ் கார்டன்" : "Kanjivaram silk & temple gold in soft morning light",
      order: 1,
    },
    {
      id: "ig-2",
      image: { url: u(14, 800, 800), alt: "Haldi marigold petals" },
      postUrl: "https://instagram.com",
      caption: isTa ? "பெங்களூர் ஹல்தி பொன்மழை" : "Golden showers in Bangalore — pure unscripted joy",
      order: 2,
    },
    {
      id: "ig-3",
      image: { url: u(7, 800, 800), alt: "Coastal sunset pre-wedding" },
      postUrl: "https://instagram.com",
      caption: isTa ? "மகாபலிபுரம் அந்திப் பொழுது" : "Whispering winds along the Mahabalipuram coast",
      order: 3,
    },
    {
      id: "ig-4",
      image: { url: u(9, 800, 800), alt: "Temple Muhurtham ritual" },
      postUrl: "https://instagram.com",
      caption: isTa ? "கும்பகோணம் அதிகாலை முகூர்த்தம்" : "Dawn rituals at the heritage mandapam, Kumbakonam",
      order: 4,
    },
    {
      id: "ig-5",
      image: { url: u(11, 800, 800), alt: "Bridal mehndi bangles" },
      postUrl: "https://instagram.com",
      caption: isTa ? "மணமகளின் மெஹந்தி கதைகள்" : "Henna stories and heirloom glass bangles",
      order: 5,
    },
    {
      id: "ig-6",
      image: { url: u(2, 800, 800), alt: "Wedding rings detail" },
      postUrl: "https://instagram.com",
      caption: isTa ? "காலத்தால் அழியாத வாக்குறுதிகள்" : "Heirloom promises — Ordinary Stays Out",
      order: 6,
    },
  ];
}
