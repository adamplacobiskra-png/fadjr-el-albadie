export const HOTEL_INFO = {
  nameAr: "فندق فجر البديع بسكرة",
  nameLatin: "Hôtel Fadjr El-Albadie",
  plusCode: "RPV8+XGG, Biskra 07001",
  city: "Biskra, Algérie",
  phoneDisplay: "033 51 34 65",
  phoneInternational: "+21333513465",
  rating: "3.5",
  reviewsCount: 11,
  mapEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=5.7050%2C34.8350%2C5.7350%2C34.8550&layer=mapnik&marker=34.8449%2C5.7163",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=RPV8%2BXGG+Biskra+07001",
};

const IMG_DIR = "/images/fadjr-el-albadie/";
const img = (file) => encodeURI(IMG_DIR + file);

// Each of the 8 real photos is used exactly once on the page.
export const IMG = {
  facade: img("123.jpeg"),
  lobby: img("Gemini_Generated_Image_l1152bl1152bl115.jpeg"),
  single: img("غرفة فردية.jpeg"),
  grandLit: img("Chambre Grand Lit.jpeg"),
  triple: img("Chambre triple.jpeg"),
  bridal: img("غرفة العرسان.jpeg"),
  restaurant: img("مطعم.jpeg"),
  parking: img("مراب.jpeg"),
};

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://fadjr-el-albadie.vercel.app"
).replace(/\/$/, "");

// Approximate coordinates decoded from the Plus Code RPV8+XGG (Biskra).
export const HOTEL_GEO = { latitude: 34.8449, longitude: 5.7163 };

export const ROOM_CATEGORIES = [
  {
    id: "single",
    image: IMG.single,
    capacity: { ar: "شخص واحد", fr: "1 personne", en: "1 guest" },
    name: {
      ar: "غرفة فردية",
      fr: "Chambre Individuelle",
      en: "Single Room",
    },
    description: {
      ar: "غرفة فردية مريحة ومكيفة مجهزة بثلاجة صغيرة وهاتف داخلي وإضاءة هادئة لإقامة عملية في بسكرة.",
      fr: "Chambre individuelle climatisée équipée d'un mini-réfrigérateur et d'un téléphone interne pour un séjour calme à Biskra.",
      en: "Air-conditioned single room equipped with a mini-fridge and internal phone for a comfortable stay in Biskra.",
    },
    features: {
      ar: ["تكييف", "ثلاجة صغيرة", "هاتف داخلي", "السعر عند الطلب"],
      fr: ["Climatisation", "Mini-réfrigérateur", "Téléphone", "Tarif sur demande"],
      en: ["Air conditioning", "Mini-fridge", "Phone", "Rate on request"],
    },
  },
  {
    id: "grand-lit",
    image: IMG.grandLit,
    capacity: { ar: "شخص إلى شخصين", fr: "1 à 2 personnes", en: "1 to 2 guests" },
    name: {
      ar: "غرفة بسرير كبير (Grand Lit)",
      fr: "Chambre Grand Lit",
      en: "Grand Lit Double Room",
    },
    description: {
      ar: "غرفة بسرير خشبي كبير وطاولتي سرير جانبيتين بمصباحين وإضاءة دافئة.",
      fr: "Chambre avec grand lit en bois, deux tables de chevet avec lampes et un éclairage chaleureux.",
      en: "Room with a large wooden bed, two bedside tables with lamps and warm lighting.",
    },
    features: {
      ar: ["سرير كبير", "إضاءة دافئة", "طاولتا سرير", "السعر عند الطلب"],
      fr: ["Grand lit", "Éclairage chaleureux", "Tables de chevet", "Tarif sur demande"],
      en: ["Large bed", "Warm lighting", "Bedside tables", "Rate on request"],
    },
  },
  {
    id: "triple",
    image: IMG.triple,
    capacity: { ar: "3 أشخاص", fr: "3 personnes", en: "3 guests" },
    name: {
      ar: "غرفة ثلاثية (Triple)",
      fr: "Chambre Triple",
      en: "Triple Room",
    },
    description: {
      ar: "غرفة تضم ثلاثة أسرّة مفردة بأغطية بيضاء وبطانيات عنابية، مناسبة للمسافرين معاً.",
      fr: "Chambre dotée de trois lits individuels, draps blancs et plaids bordeaux, adaptée aux voyageurs en groupe.",
      en: "Room with three single beds, white linens and burgundy throws, suited to travellers together.",
    },
    features: {
      ar: ["3 أسرّة مفردة", "مصباح وطاولة سرير", "ستائر", "السعر عند الطلب"],
      fr: ["3 lits simples", "Lampe & chevet", "Rideaux", "Tarif sur demande"],
      en: ["3 single beds", "Lamp & nightstand", "Curtains", "Rate on request"],
    },
  },
  {
    id: "bridal",
    image: IMG.bridal,
    capacity: { ar: "للعرسان (شخصان)", fr: "Couples / Mariés", en: "Newlyweds (2 guests)" },
    name: {
      ar: "غرفة العرسان",
      fr: "Chambre des Mariés",
      en: "Bridal Room",
    },
    description: {
      ar: "غرفة مزينة بالبالونات وبتلات الورد والإضاءة الاحتفالية لاستقبال العرسان.",
      fr: "Chambre décorée de ballons, pétales de rose et guirlandes lumineuses pour accueillir les jeunes mariés.",
      en: "Room decorated with balloons, rose petals and string lights to welcome newlyweds.",
    },
    features: {
      ar: ["تجهيز خاص للعرسان", "سرير مزدوج", "خزانة ملابس", "السعر عند الطلب"],
      fr: ["Décoration mariés", "Lit double", "Dressing", "Tarif sur demande"],
      en: ["Bridal decor", "Double bed", "Wardrobe", "Rate on request"],
    },
  },
];
