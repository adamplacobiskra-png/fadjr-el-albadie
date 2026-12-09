"use client";

import React, { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  Star,
  Utensils,
  Car,
  BedDouble,
  Copy,
  Check,
  ExternalLink,
  X,
  Sparkles,
} from "lucide-react";
import { HOTEL_INFO, ROOM_CATEGORIES, IMG } from "../data/hotelData";

const TRANSLATIONS = {
  ar: {
    dir: "rtl",
    nav: {
      home: "الرئيسية",
      rooms: "الغرف",
      dining: "المطعم",
      amenities: "الخدمات",
      contact: "الموقع والتواصل",
      bookNow: "احجز الآن",
    },
    hero: {
      badge: "ضيافة أصيلة • بسكرة، الجزائر",
      title: "فندق فجر البديع بسكرة",
      subtitleLatin: "Hôtel Fadjr El-Albadie",
      desc: "إقامة مريحة في مدينة بسكرة. غرف مجهزة، قاعة مطعم، وموقف سيارات أمام الفندق مع حجز مبدئي مباشر عبر الهاتف.",
      ctaRooms: "استكشف الغرف",
      ctaCall: "اتصل الآن: 033 51 34 65",
      ratingLabel: "تقييم جوجل (11 تقييماً)",
    },
    quickBar: {
      checkIn: "تاريخ الوصول",
      checkOut: "تاريخ المغادرة",
      guests: "النزلاء",
      roomType: "نوع الغرفة",
      submit: "طلب حجز مبدئي",
    },
    lobbySection: {
      eyebrow: "الاستقبال والترحيب",
      title: "بهو الاستقبال في فندق فجر البديع",
      desc: "يرحب بكم فريق الاستقبال في فندق فجر البديع بسكرة في بهو أنيق ومجهز لراحتكم، مع إمكانية الاستفسار المباشر عن توفر الغرف والأسعار عبر الهاتف.",
      plusCodeLabel: "رمز الموقع الجغرافي (Plus Code)",
      copyBtn: "نسخ الرمز",
      copiedBtn: "تم النسخ",
    },
    rooms: {
      eyebrow: "الإقامة والغرف",
      title: "الغرف المتوفرة في الفندق",
      subtitle: "اختر الفئة المناسبة لإقامتك في بسكرة — الأسعار تُؤكَّد عند الطلب مع الاستقبال.",
      detailsBtn: "التفاصيل وطلب الحجز",
      bookThisRoom: "اطلب هذه الغرفة الآن",
      rateOnRequest: "السعر عند الطلب (تأكيد هاتفي)",
    },
    dining: {
      eyebrow: "المطعم والضيافة",
      title: "قاعة مطعم فندق فجر البديع",
      desc: "يضم الفندق قاعة مطعم مكيفة مهيأة لاستقبال النزلاء وتقديم الوجبات في أجواء مريحة ومنظمة.",
    },
    amenities: {
      eyebrow: "مرافق الفندق",
      title: "خدماتنا ومرافقنا",
      items: [
        {
          icon: "rooms",
          title: "غرف متنوعة",
          desc: "غرف فردية، غرف بسرير كبير، غرف ثلاثية، وغرفة خاصة للعرسان.",
        },
        {
          icon: "restaurant",
          title: "مطعم في الفندق",
          desc: "قاعة مطعم داخلية مكيفة لخدمة ضيوف الفندق.",
        },
        {
          icon: "parking",
          title: "مرأب وموقف سيارات",
          desc: "مساحة مخصصة لركن السيارات مباشرة أمام واجهة الفندق.",
        },
        {
          icon: "reception",
          title: "استقبال وحجز هاتفي",
          desc: "تواصل مباشر مع إدارة الفندق على الرقم 033 51 34 65 لتأكيد الحجز.",
        },
      ],
    },
    location: {
      eyebrow: "الموقع والاتصال",
      title: "الوصول إلى فندق فجر البديع بسكرة",
      addressTitle: "الموقع الرسمي على الخريطة",
      phoneTitle: "الهاتف المباشر للحجز والاستفسار",
      openMaps: "فتح الاتجاهات في Google Maps",
      formTitle: "نموذج طلب حجز مبدئي",
      formNote: "هذا النموذج يجهز طلبك المبدئي لتأكيده هاتفياً مع الاستقبال على الرقم 033 51 34 65.",
      nameLabel: "الاسم الكامل",
      phoneLabel: "رقم هاتفك",
      notesLabel: "ملاحظات إضافية",
      callNowBtn: "اتصال مباشر بالاستقبال",
      parkingAlt: "مرأب وموقف السيارات أمام فندق فجر البديع بسكرة",
    },
    footer: {
      desc: "فندق فجر البديع بسكرة (Hôtel Fadjr El-Albadie) — RPV8+XGG, Biskra 07001.",
      rights: "جميع الحقوق محفوظة.",
    },
  },
  fr: {
    dir: "ltr",
    nav: {
      home: "ACCUEIL",
      rooms: "CHAMBRES",
      dining: "RESTAURANT",
      amenities: "SERVICES",
      contact: "CONTACT",
      bookNow: "RÉSERVER",
    },
    hero: {
      badge: "HOSPITALITÉ AUTHENTIQUE • BISKRA, ALGÉRIE",
      title: "Hôtel Fadjr El-Albadie",
      subtitleLatin: "فندق فجر البديع بسكرة — Élégance & Confort",
      desc: "Séjournez à Biskra dans un cadre accueillant. Chambres individuelles, grand lit, triples, chambre des mariés, restaurant et parking devant l'hôtel.",
      ctaRooms: "DÉCOUVRIR LES CHAMBRES",
      ctaCall: "APPELER : 033 51 34 65",
      ratingLabel: "Note Google (11 avis)",
    },
    quickBar: {
      checkIn: "ARRIVÉE",
      checkOut: "DÉPART",
      guests: "VOYAGEURS",
      roomType: "TYPE DE CHAMBRE",
      submit: "DEMANDER DISPONIBILITÉ",
    },
    lobbySection: {
      eyebrow: "ACCUEIL & RÉCEPTION",
      title: "Le Hall de l'Hôtel Fadjr El-Albadie",
      desc: "Notre équipe vous accueille dans le hall de réception de l'Hôtel Fadjr El-Albadie à Biskra. Contactez directement le 033 51 34 65 pour vérifier les disponibilités et tarifs.",
      plusCodeLabel: "Code Plus Google Maps",
      copyBtn: "Copier le code",
      copiedBtn: "Copié",
    },
    rooms: {
      eyebrow: "HÉBERGEMENT",
      title: "Nos Catégories de Chambres",
      subtitle: "Tarifs sur demande et confirmation directe par téléphone auprès de la réception.",
      detailsBtn: "Détails & Réservation",
      bookThisRoom: "Demander cette chambre",
      rateOnRequest: "Tarif sur demande (confirmation téléphonique)",
    },
    dining: {
      eyebrow: "RESTAURATION",
      title: "Salle de Restaurant de l'Hôtel",
      desc: "L'établissement dispose d'une salle de restaurant climatisée pour accueillir ses résidents dans un cadre convivial.",
    },
    amenities: {
      eyebrow: "PRESTATIONS",
      title: "Services & Équipements",
      items: [
        {
          icon: "rooms",
          title: "Chambres Variées",
          desc: "Chambres individuelles, grand lit, triples et chambre des mariés.",
        },
        {
          icon: "restaurant",
          title: "Restaurant sur Place",
          desc: "Salle de restaurant climatisée au sein de l'hôtel.",
        },
        {
          icon: "parking",
          title: "Parking Devant l'Hôtel",
          desc: "Espace de stationnement situé directement devant la façade.",
        },
        {
          icon: "reception",
          title: "Réservation Téléphonique",
          desc: "Contact direct au 033 51 34 65 pour toute demande de séjour.",
        },
      ],
    },
    location: {
      eyebrow: "ACCÈS & CONTACT",
      title: "Localisation à Biskra",
      addressTitle: "Adresse Google Maps",
      phoneTitle: "Téléphone Direct Réception",
      openMaps: "Itinéraire sur Google Maps",
      formTitle: "Demande de Réservation Préliminaire",
      formNote: "Préparez votre demande puis appelez directement la réception au 033 51 34 65 pour confirmation.",
      nameLabel: "Nom complet",
      phoneLabel: "Votre téléphone",
      notesLabel: "Notes complémentaires",
      callNowBtn: "Appeler le 033 51 34 65",
      parkingAlt: "Parking devant l'Hôtel Fadjr El-Albadie, Biskra",
    },
    footer: {
      desc: "Hôtel Fadjr El-Albadie (فندق فجر البديع بسكرة) — RPV8+XGG, Biskra 07001.",
      rights: "Tous droits réservés.",
    },
  },
  en: {
    dir: "ltr",
    nav: {
      home: "HOME",
      rooms: "ROOMS & SUITES",
      dining: "DINING",
      amenities: "SERVICES",
      contact: "CONTACT",
      bookNow: "BOOK NOW",
    },
    hero: {
      badge: "AUTHENTIC HOSPITALITY • BISKRA, ALGERIA",
      title: "Hôtel Fadjr El-Albadie",
      subtitleLatin: "فندق فجر البديع بسكرة — Warmth & Comfort",
      desc: "A welcoming stay in Biskra featuring single, double, triple, and bridal rooms, an on-site restaurant, and front parking with direct phone booking.",
      ctaRooms: "DISCOVER ROOMS",
      ctaCall: "CALL: 033 51 34 65",
      ratingLabel: "Google Rating (11 reviews)",
    },
    quickBar: {
      checkIn: "CHECK-IN",
      checkOut: "CHECK-OUT",
      guests: "GUESTS",
      roomType: "ROOM TYPE",
      submit: "CHECK AVAILABILITY",
    },
    lobbySection: {
      eyebrow: "RECEPTION & LOUNGE",
      title: "Fadjr El-Albadie Lobby",
      desc: "Our front desk welcomes guests into a comfortable lobby in Biskra. Call 033 51 34 65 directly to confirm room availability and rates.",
      plusCodeLabel: "Google Maps Plus Code",
      copyBtn: "Copy Code",
      copiedBtn: "Copied",
    },
    rooms: {
      eyebrow: "ACCOMMODATION",
      title: "Our Room Categories",
      subtitle: "Rates available on request and confirmed directly by phone with reception.",
      detailsBtn: "Details & Inquiry",
      bookThisRoom: "Request This Room",
      rateOnRequest: "Rate on request (phone confirmation)",
    },
    dining: {
      eyebrow: "RESTAURANT",
      title: "On-Site Dining Hall",
      desc: "The hotel features an air-conditioned restaurant hall serving guests in a pleasant setting.",
    },
    amenities: {
      eyebrow: "FACILITIES",
      title: "Hotel Services & Amenities",
      items: [
        {
          icon: "rooms",
          title: "Varied Room Types",
          desc: "Single, Grand Lit double, triple, and dedicated bridal rooms.",
        },
        {
          icon: "restaurant",
          title: "On-Site Restaurant",
          desc: "Air-conditioned restaurant hall inside the hotel.",
        },
        {
          icon: "parking",
          title: "Front Parking Area",
          desc: "Dedicated parking spaces directly in front of the hotel.",
        },
        {
          icon: "reception",
          title: "Direct Phone Booking",
          desc: "Call reception directly at 033 51 34 65 for inquiries.",
        },
      ],
    },
    location: {
      eyebrow: "LOCATION & CONTACT",
      title: "Find Us in Biskra",
      addressTitle: "Official Location",
      phoneTitle: "Direct Reception Phone",
      openMaps: "Open Directions in Google Maps",
      formTitle: "Preliminary Booking Inquiry",
      formNote: "Fill in your stay details and call reception directly at 033 51 34 65 to confirm.",
      nameLabel: "Full Name",
      phoneLabel: "Your Phone Number",
      notesLabel: "Additional Notes",
      callNowBtn: "Call 033 51 34 65",
      parkingAlt: "Parking area in front of Hôtel Fadjr El-Albadie, Biskra",
    },
    footer: {
      desc: "Hôtel Fadjr El-Albadie (فندق فجر البديع بسكرة) — RPV8+XGG, Biskra 07001.",
      rights: "All rights reserved.",
    },
  },
};

function ServiceIcon({ type }) {
  const cls = "w-6 h-6 text-[#D4AF6A]";
  switch (type) {
    case "rooms":
      return <BedDouble className={cls} />;
    case "restaurant":
      return <Utensils className={cls} />;
    case "parking":
      return <Car className={cls} />;
    default:
      return <Phone className={cls} />;
  }
}

export default function FadjrElAlbadiePage() {
  const [lang, setLang] = useState("ar");
  const t = TRANSLATIONS[lang];
  const isRtl = t.dir === "rtl";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  const [copiedCode, setCopiedCode] = useState(false);
  const [selectedRoom, setSelectedRoom] = useState(null);

  const [bookingForm, setBookingForm] = useState({
    fullName: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    roomType: "grand-lit",
    notes: "",
  });

  const handleCopyPlusCode = () => {
    navigator.clipboard?.writeText(HOTEL_INFO.plusCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <div dir={t.dir} className="min-h-screen bg-[#0E1520] text-[#F5F0E6]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 bg-[#0E1520]/90 backdrop-blur-md border-b border-[#D4AF6A]/20">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-4">
          {/* Crest & Brand */}
          <a href="#home" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full border-2 border-[#D4AF6A] bg-[#141E2C] flex items-center justify-center shadow-md">
              <span className="font-serif font-bold text-base text-[#D4AF6A] tracking-widest">
                FB
              </span>
            </div>
            <div>
              <div className="font-display font-bold text-lg sm:text-xl text-[#F5F0E6] leading-tight">
                {HOTEL_INFO.nameAr}
              </div>
              <div className="text-[11px] text-[#D4AF6A] tracking-wider uppercase">
                {HOTEL_INFO.nameLatin}
              </div>
            </div>
          </a>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-xs font-semibold tracking-wider text-[#F5F0E6]/85">
            <a href="#home" className="hover:text-[#D4AF6A] transition">{t.nav.home}</a>
            <a href="#rooms" className="hover:text-[#D4AF6A] transition">{t.nav.rooms}</a>
            <a href="#dining" className="hover:text-[#D4AF6A] transition">{t.nav.dining}</a>
            <a href="#amenities" className="hover:text-[#D4AF6A] transition">{t.nav.amenities}</a>
            <a href="#contact" className="hover:text-[#D4AF6A] transition">{t.nav.contact}</a>
          </nav>

          {/* Language Switcher & Book Button */}
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center rounded-lg border border-[#D4AF6A]/30 bg-[#141E2C] p-0.5 text-xs font-bold">
              {["ar", "fr", "en"].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-2.5 py-1 rounded-md uppercase transition ${
                    lang === code
                      ? "bg-[#D4AF6A] text-[#0E1520]"
                      : "text-[#F5F0E6]/75 hover:text-[#D4AF6A]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 border border-[#D4AF6A] text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0E1520] text-xs font-bold px-4 py-2.5 rounded-lg transition"
            >
              {t.nav.bookNow}
            </a>
          </div>
        </div>
      </header>

      {/* 1. HERO SECTION */}
      <section id="home" className="relative">
        <div className="relative min-h-[82vh] flex items-center overflow-hidden">
          <img
            src={IMG.facade}
            alt={`${t.hero.title} — ${HOTEL_INFO.nameAr}`}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className={`absolute inset-0 ${
              isRtl
                ? "bg-gradient-to-l from-[#0E1520] via-[#0E1520]/85 to-[#0E1520]/25"
                : "bg-gradient-to-r from-[#0E1520] via-[#0E1520]/85 to-[#0E1520]/25"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1520] via-transparent to-[#0E1520]/40" />

          <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#D4AF6A] uppercase mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.hero.badge}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-[#F5F0E6] mb-3">
                {t.hero.title}
              </h1>
              <p className="font-serif text-xl sm:text-2xl text-[#D4AF6A] mb-5">
                {t.hero.subtitleLatin}
              </p>

              <p className="text-sm sm:text-base text-[#F5F0E6]/80 leading-relaxed mb-7 max-w-xl">
                {t.hero.desc}
              </p>

              {/* Verified Google Rating Pill */}
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#141E2C]/90 border border-[#D4AF6A]/35 mb-8">
                <div className="flex items-center gap-1 text-[#D4AF6A]">
                  <Star className="w-4 h-4 fill-[#D4AF6A]" />
                  <span className="font-bold text-sm">{HOTEL_INFO.rating}</span>
                </div>
                <span className="text-xs text-[#F5F0E6]/75">{t.hero.ratingLabel}</span>
                <span className="text-[#D4AF6A]/40">•</span>
                <span className="text-xs text-[#D4AF6A] font-mono">{HOTEL_INFO.plusCode}</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#rooms"
                  className="bg-[#D4AF6A] hover:bg-[#c49d56] text-[#0E1520] font-bold text-xs tracking-wider uppercase px-6 py-4 rounded-lg transition shadow-lg"
                >
                  {t.hero.ctaRooms}
                </a>
                <a
                  href={`tel:${HOTEL_INFO.phoneInternational}`}
                  className="border border-[#D4AF6A]/60 hover:border-[#D4AF6A] bg-[#141E2C]/70 text-[#F5F0E6] font-bold text-xs tracking-wider px-6 py-4 rounded-lg transition inline-flex items-center gap-2"
                  dir="ltr"
                >
                  <Phone className="w-4 h-4 text-[#D4AF6A]" />
                  {t.hero.ctaCall}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Glassmorphic Booking Bar */}
        <div className="max-w-6xl mx-auto px-4 -mt-12 relative z-20">
          <div className="bg-[#141E2C]/95 backdrop-blur-xl border border-[#D4AF6A]/35 rounded-2xl p-4 sm:p-5 shadow-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#D4AF6A] mb-1.5">
                {t.quickBar.checkIn}
              </label>
              <input
                type="date"
                value={bookingForm.checkIn}
                onChange={(e) => setBookingForm({ ...bookingForm, checkIn: e.target.value })}
                className="w-full rounded-lg bg-[#0E1520] border border-[#D4AF6A]/25 px-3 py-2.5 text-xs text-[#F5F0E6]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#D4AF6A] mb-1.5">
                {t.quickBar.checkOut}
              </label>
              <input
                type="date"
                value={bookingForm.checkOut}
                onChange={(e) => setBookingForm({ ...bookingForm, checkOut: e.target.value })}
                className="w-full rounded-lg bg-[#0E1520] border border-[#D4AF6A]/25 px-3 py-2.5 text-xs text-[#F5F0E6]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#D4AF6A] mb-1.5">
                {t.quickBar.guests}
              </label>
              <select
                value={bookingForm.guests}
                onChange={(e) => setBookingForm({ ...bookingForm, guests: e.target.value })}
                className="w-full rounded-lg bg-[#0E1520] border border-[#D4AF6A]/25 px-3 py-2.5 text-xs text-[#F5F0E6]"
              >
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#D4AF6A] mb-1.5">
                {t.quickBar.roomType}
              </label>
              <select
                value={bookingForm.roomType}
                onChange={(e) => setBookingForm({ ...bookingForm, roomType: e.target.value })}
                className="w-full rounded-lg bg-[#0E1520] border border-[#D4AF6A]/25 px-3 py-2.5 text-xs text-[#F5F0E6]"
              >
                {ROOM_CATEGORIES.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name[lang]}
                  </option>
                ))}
              </select>
            </div>

            <a
              href="#contact"
              className="w-full bg-[#D4AF6A] hover:bg-[#c49d56] text-[#0E1520] font-bold text-xs uppercase tracking-wider py-3 px-4 rounded-lg text-center transition"
            >
              {t.quickBar.submit}
            </a>
          </div>
        </div>
      </section>

      {/* 2. LOBBY & WELCOME SECTION */}
      <section className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="rounded-2xl overflow-hidden border border-[#D4AF6A]/30 shadow-2xl h-80 sm:h-96">
            <img
              src={IMG.lobby}
              alt={t.lobbySection.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF6A]">
              {t.lobbySection.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-5">
              {t.lobbySection.title}
            </h2>
            <p className="text-sm sm:text-base text-[#F5F0E6]/80 leading-relaxed mb-7">
              {t.lobbySection.desc}
            </p>

            {/* Plus Code Copy Box */}
            <div className="p-4 rounded-xl bg-[#141E2C] border border-[#D4AF6A]/30 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="text-[11px] text-[#D4AF6A] font-semibold">
                  {t.lobbySection.plusCodeLabel}
                </div>
                <div className="font-mono text-sm font-bold mt-0.5" dir="ltr">
                  {HOTEL_INFO.plusCode}
                </div>
              </div>
              <button
                onClick={handleCopyPlusCode}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0E1520] border border-[#D4AF6A]/40 text-xs font-semibold text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0E1520] transition"
              >
                {copiedCode ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedCode ? t.lobbySection.copiedBtn : t.lobbySection.copyBtn}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ROOMS SECTION */}
      <section id="rooms" className="py-20 px-4 bg-[#141E2C]/60 border-y border-[#D4AF6A]/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF6A]">
              {t.rooms.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-3">
              {t.rooms.title}
            </h2>
            <p className="text-sm text-[#F5F0E6]/75">{t.rooms.subtitle}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ROOM_CATEGORIES.map((room) => (
              <div
                key={room.id}
                className="bg-[#0E1520] rounded-2xl overflow-hidden border border-[#D4AF6A]/25 flex flex-col justify-between hover:border-[#D4AF6A] transition"
              >
                <div>
                  <div className="h-52 overflow-hidden">
                    <img
                      src={room.image}
                      alt={room.name[lang]}
                      className="w-full h-full object-cover hover:scale-105 transition duration-500"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-xs font-semibold text-[#D4AF6A] mb-1">
                      {room.capacity[lang]}
                    </div>
                    <h3 className="font-display text-xl font-bold mb-2">{room.name[lang]}</h3>
                    <p className="text-xs text-[#F5F0E6]/75 leading-relaxed mb-4">
                      {room.description[lang]}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {room.features[lang].map((feat, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2.5 py-1 rounded-full bg-[#141E2C] border border-[#D4AF6A]/20 text-[#F5F0E6]/90"
                        >
                          {feat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <button
                    onClick={() => setSelectedRoom(room)}
                    className="w-full py-2.5 px-4 rounded-xl border border-[#D4AF6A] text-[#D4AF6A] hover:bg-[#D4AF6A] hover:text-[#0E1520] text-xs font-bold transition"
                  >
                    {t.rooms.detailsBtn}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. RESTAURANT SECTION */}
      <section id="dining" className="py-20 px-4 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF6A]">
              {t.dining.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 mb-5">
              {t.dining.title}
            </h2>
            <p className="text-sm sm:text-base text-[#F5F0E6]/80 leading-relaxed mb-6">
              {t.dining.desc}
            </p>
            <a
              href={`tel:${HOTEL_INFO.phoneInternational}`}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF6A] text-[#0E1520] font-bold text-xs"
              dir="ltr"
            >
              <Phone className="w-4 h-4" />
              {HOTEL_INFO.phoneDisplay}
            </a>
          </div>

          <div className="rounded-2xl overflow-hidden border border-[#D4AF6A]/30 shadow-2xl h-80 sm:h-96">
            <img
              src={IMG.restaurant}
              alt={t.dining.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. AMENITIES SECTION */}
      <section id="amenities" className="py-20 px-4 bg-[#141E2C]/60 border-y border-[#D4AF6A]/15">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF6A]">
              {t.amenities.eyebrow}
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2">
              {t.amenities.title}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.amenities.items.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#0E1520] border border-[#D4AF6A]/25 rounded-2xl p-6 hover:border-[#D4AF6A] transition"
              >
                <div className="w-12 h-12 rounded-xl bg-[#141E2C] border border-[#D4AF6A]/30 flex items-center justify-center mb-4">
                  <ServiceIcon type={item.icon} />
                </div>
                <h3 className="font-display text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-xs text-[#F5F0E6]/75 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LOCATION, PARKING & CONTACT */}
      <section id="contact" className="py-20 px-4 bg-[#141E2C]/60 border-t border-[#D4AF6A]/20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">
          {/* Left: Parking photo + Map + Direct Contact */}
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D4AF6A]">
                {t.location.eyebrow}
              </span>
              <h2 className="font-display text-3xl font-bold mt-2 mb-4">
                {t.location.title}
              </h2>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#D4AF6A]/30 aspect-[16/10]">
              <img
                src={IMG.parking}
                alt={t.location.parkingAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#0E1520] border border-[#D4AF6A]/25">
                <div className="text-xs font-bold text-[#D4AF6A] mb-1">
                  {t.location.addressTitle}
                </div>
                <p className="text-sm font-mono">{HOTEL_INFO.plusCode}</p>
                <a
                  href={HOTEL_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#D4AF6A] hover:underline mt-2"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  {t.location.openMaps}
                </a>
              </div>

              <div className="p-4 rounded-xl bg-[#0E1520] border border-[#D4AF6A]/25">
                <div className="text-xs font-bold text-[#D4AF6A] mb-1">
                  {t.location.phoneTitle}
                </div>
                <a
                  href={`tel:${HOTEL_INFO.phoneInternational}`}
                  className="text-lg font-bold text-[#F5F0E6] hover:text-[#D4AF6A]"
                  dir="ltr"
                >
                  {HOTEL_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="h-64 rounded-2xl overflow-hidden border border-[#D4AF6A]/30">
              <iframe
                title="Carte Hôtel Fadjr El-Albadie Biskra"
                src={HOTEL_INFO.mapEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right: Preliminary Booking Inquiry Card */}
          <div className="bg-[#0E1520] border border-[#D4AF6A]/35 rounded-3xl p-6 sm:p-8 h-fit">
            <h3 className="font-display text-2xl sm:text-3xl font-bold mb-3">
              {t.location.formTitle}
            </h3>
            <p className="text-xs text-[#D4AF6A] bg-[#141E2C] border border-[#D4AF6A]/25 rounded-xl p-3.5 mb-6 leading-relaxed">
              {t.location.formNote}
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1.5">{t.location.nameLabel}</label>
                <input
                  type="text"
                  value={bookingForm.fullName}
                  onChange={(e) => setBookingForm({ ...bookingForm, fullName: e.target.value })}
                  className="w-full rounded-xl bg-[#141E2C] border border-[#D4AF6A]/25 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">{t.location.phoneLabel}</label>
                <input
                  type="tel"
                  dir="ltr"
                  value={bookingForm.phone}
                  onChange={(e) => setBookingForm({ ...bookingForm, phone: e.target.value })}
                  className="w-full rounded-xl bg-[#141E2C] border border-[#D4AF6A]/25 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.quickBar.checkIn}</label>
                  <input
                    type="date"
                    value={bookingForm.checkIn}
                    onChange={(e) => setBookingForm({ ...bookingForm, checkIn: e.target.value })}
                    className="w-full rounded-xl bg-[#141E2C] border border-[#D4AF6A]/25 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">{t.quickBar.checkOut}</label>
                  <input
                    type="date"
                    value={bookingForm.checkOut}
                    onChange={(e) => setBookingForm({ ...bookingForm, checkOut: e.target.value })}
                    className="w-full rounded-xl bg-[#141E2C] border border-[#D4AF6A]/25 px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">{t.quickBar.roomType}</label>
                <select
                  value={bookingForm.roomType}
                  onChange={(e) => setBookingForm({ ...bookingForm, roomType: e.target.value })}
                  className="w-full rounded-xl bg-[#141E2C] border border-[#D4AF6A]/25 px-3.5 py-2.5 text-sm"
                >
                  {ROOM_CATEGORIES.map((r) => (
                    <option key={r.id} value={r.id}>
                      {r.name[lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1.5">{t.location.notesLabel}</label>
                <textarea
                  rows={3}
                  value={bookingForm.notes}
                  onChange={(e) => setBookingForm({ ...bookingForm, notes: e.target.value })}
                  className="w-full rounded-xl bg-[#141E2C] border border-[#D4AF6A]/25 px-3.5 py-2.5 text-sm"
                />
              </div>

              <a
                href={`tel:${HOTEL_INFO.phoneInternational}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#D4AF6A] hover:bg-[#c49d56] text-[#0E1520] font-bold py-3.5 px-6 rounded-xl transition text-sm"
              >
                <Phone className="w-4 h-4" />
                {t.location.callNowBtn}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#090E16] border-t border-[#D4AF6A]/20 py-10 px-4 text-center text-xs text-[#F5F0E6]/65">
        <p className="font-semibold text-[#F5F0E6] mb-1">{t.footer.desc}</p>
        <p>
          © {new Date().getFullYear()} {HOTEL_INFO.nameAr} ({HOTEL_INFO.nameLatin}). {t.footer.rights}
        </p>
      </footer>

      {/* ROOM DETAILS MODAL */}
      {selectedRoom && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#141E2C] border border-[#D4AF6A] rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl">
            <div className="relative h-64 sm:h-72">
              <img
                src={selectedRoom.image}
                alt={selectedRoom.name[lang]}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedRoom(null)}
                className="absolute top-3 end-3 w-9 h-9 rounded-full bg-[#0E1520]/80 text-white flex items-center justify-center hover:bg-[#D4AF6A] hover:text-[#0E1520]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <div className="text-xs font-bold text-[#D4AF6A] mb-1">
                {selectedRoom.capacity[lang]} • {t.rooms.rateOnRequest}
              </div>
              <h3 className="font-display text-2xl font-bold mb-3">{selectedRoom.name[lang]}</h3>
              <p className="text-sm text-[#F5F0E6]/80 leading-relaxed mb-5">
                {selectedRoom.description[lang]}
              </p>
              <a
                href={`tel:${HOTEL_INFO.phoneInternational}`}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#D4AF6A] text-[#0E1520] font-bold py-3 rounded-xl text-sm"
              >
                <Phone className="w-4 h-4" />
                {t.rooms.bookThisRoom} ({HOTEL_INFO.phoneDisplay})
              </a>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
