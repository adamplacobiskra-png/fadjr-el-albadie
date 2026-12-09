import { Cormorant_Garamond, Plus_Jakarta_Sans, Cairo } from "next/font/google";
import "./globals.css";
import { HOTEL_INFO, HOTEL_GEO, IMG, SITE_URL } from "../data/hotelData";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-cairo",
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "فندق فجر البديع بسكرة | Hôtel Fadjr El-Albadie — Biskra",
  description:
    "الموقع الرسمي لفندق فجر البديع بسكرة (Hôtel Fadjr El-Albadie) — RPV8+XGG, Biskra 07001. غرف فردية، بسرير كبير، ثلاثية، غرفة العرسان، مطعم وموقف سيارات. الحجز هاتفياً: 033 51 34 65.",
  alternates: { canonical: "/" },
  keywords: [
    "فندق فجر البديع بسكرة",
    "Hôtel Fadjr El-Albadie",
    "hôtel Biskra",
    "hotel Biskra",
    "فندق بسكرة",
  ],
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Hôtel Fadjr El-Albadie",
    title: "فندق فجر البديع بسكرة | Hôtel Fadjr El-Albadie",
    description: "RPV8+XGG, Biskra 07001 • 033 51 34 65",
    images: [{ url: IMG.facade, alt: "فندق فجر البديع بسكرة" }],
    locale: "ar_DZ",
    alternateLocale: ["fr_DZ", "en_US"],
  },
  twitter: {
    card: "summary_large_image",
    title: "فندق فجر البديع بسكرة | Hôtel Fadjr El-Albadie",
    images: [IMG.facade],
  },
};

export const viewport = { themeColor: "#0E1520" };

const abs = (path) => new URL(path, SITE_URL).toString();

const hotelJsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  "@id": `${SITE_URL}/#hotel`,
  name: HOTEL_INFO.nameLatin,
  alternateName: [HOTEL_INFO.nameAr, "Fadjr El-Albadie Hotel Biskra"],
  url: SITE_URL,
  telephone: "+213 33 51 34 65",
  image: [
    IMG.facade, IMG.lobby, IMG.single, IMG.grandLit,
    IMG.triple, IMG.bridal, IMG.restaurant, IMG.parking,
  ].map(abs),
  address: {
    "@type": "PostalAddress",
    streetAddress: "RPV8+XGG",
    addressLocality: "Biskra",
    postalCode: "07001",
    addressCountry: "DZ",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: HOTEL_GEO.latitude,
    longitude: HOTEL_GEO.longitude,
  },
  hasMap: HOTEL_INFO.googleMapsUrl,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: HOTEL_INFO.rating,
    bestRating: "5",
    worstRating: "1",
    ratingCount: HOTEL_INFO.reviewsCount,
  },
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Restaurant", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
  ],
  availableLanguage: ["ar", "fr", "en"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ar"
      className={`${cormorant.variable} ${jakarta.variable} ${cairo.variable}`}
    >
      <body className="bg-[#0E1520] text-[#F5F0E6] antialiased selection:bg-[#D4AF6A] selection:text-[#0E1520]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
