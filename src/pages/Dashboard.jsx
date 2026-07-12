import React from "react";
import { motion } from "framer-motion";

// ─────────────────────────────────────────────────────────────────────────────
// 99 Names
// ─────────────────────────────────────────────────────────────────────────────
const NAMES = [
  { n: 1,  ar: "ٱللَّه",            tr: "Allah",           en: "The Greatest Name" },
  { n: 2,  ar: "ٱلرَّحْمَٰن",        tr: "Ar-Rahman",        en: "The Most Gracious" },
  { n: 3,  ar: "ٱلرَّحِيم",         tr: "Ar-Raheem",        en: "The Most Merciful" },
  { n: 4,  ar: "ٱلْمَلِك",          tr: "Al-Malik",         en: "The Sovereign" },
  { n: 5,  ar: "ٱلْقُدُّوس",        tr: "Al-Quddus",        en: "The Most Holy" },
  { n: 6,  ar: "ٱلسَّلَام",         tr: "As-Salam",         en: "The Source of Peace" },
  { n: 7,  ar: "ٱلْمُؤْمِن",        tr: "Al-Mu'min",        en: "The Guardian of Faith" },
  { n: 8,  ar: "ٱلْمُهَيْمِن",      tr: "Al-Muhaymin",      en: "The Protector" },
  { n: 9,  ar: "ٱلْعَزِيز",         tr: "Al-Aziz",          en: "The Almighty" },
  { n: 10, ar: "ٱلْجَبَّار",        tr: "Al-Jabbar",        en: "The Compeller" },
  { n: 11, ar: "ٱلْمُتَكَبِّر",     tr: "Al-Mutakabbir",    en: "The Supreme" },
  { n: 12, ar: "ٱلْخَالِق",         tr: "Al-Khaliq",        en: "The Creator" },
  { n: 13, ar: "ٱلْبَارِئ",         tr: "Al-Bari",          en: "The Originator" },
  { n: 14, ar: "ٱلْمُصَوِّر",       tr: "Al-Musawwir",      en: "The Fashioner" },
  { n: 15, ar: "ٱلْغَفَّار",        tr: "Al-Ghaffar",       en: "The Forgiving" },
  { n: 16, ar: "ٱلْقَهَّار",        tr: "Al-Qahhar",        en: "The Subduer" },
  { n: 17, ar: "ٱلْوَهَّاب",        tr: "Al-Wahhab",        en: "The Bestower" },
  { n: 18, ar: "ٱلرَّزَّاق",        tr: "Ar-Razzaq",        en: "The Provider" },
  { n: 19, ar: "ٱلْفَتَّاح",        tr: "Al-Fattah",        en: "The Opener" },
  { n: 20, ar: "ٱلْعَلِيم",         tr: "Al-Alim",          en: "The All-Knowing" },
  { n: 21, ar: "ٱلْقَابِض",         tr: "Al-Qabid",         en: "The Restrainer" },
  { n: 22, ar: "ٱلْبَاسِط",         tr: "Al-Basit",         en: "The Extender" },
  { n: 23, ar: "ٱلْخَافِض",         tr: "Al-Khafid",        en: "The Abaser" },
  { n: 24, ar: "ٱلرَّافِع",         tr: "Ar-Rafi",          en: "The Exalter" },
  { n: 25, ar: "ٱلْمُعِز",          tr: "Al-Mu'izz",        en: "The Bestower of Honour" },
  { n: 26, ar: "ٱلْمُذِل",          tr: "Al-Mudhill",       en: "The Humiliator" },
  { n: 27, ar: "ٱلسَّمِيع",         tr: "As-Sami",          en: "The All-Hearing" },
  { n: 28, ar: "ٱلْبَصِير",         tr: "Al-Basir",         en: "The All-Seeing" },
  { n: 29, ar: "ٱلْحَكَم",          tr: "Al-Hakam",         en: "The Judge" },
  { n: 30, ar: "ٱلْعَدْل",          tr: "Al-Adl",           en: "The Just" },
  { n: 31, ar: "ٱللَّطِيف",         tr: "Al-Latif",         en: "The Subtle One" },
  { n: 32, ar: "ٱلْخَبِير",         tr: "Al-Khabir",        en: "The All-Aware" },
  { n: 33, ar: "ٱلْحَلِيم",         tr: "Al-Halim",         en: "The Forbearing" },
  { n: 34, ar: "ٱلْعَظِيم",         tr: "Al-Azim",          en: "The Magnificent" },
  { n: 35, ar: "ٱلْغَفُور",         tr: "Al-Ghafur",        en: "The All-Forgiving" },
  { n: 36, ar: "ٱلشَّكُور",         tr: "Ash-Shakur",       en: "The Appreciative" },
  { n: 37, ar: "ٱلْعَلِيّ",         tr: "Al-Ali",           en: "The Most High" },
  { n: 38, ar: "ٱلْكَبِير",         tr: "Al-Kabir",         en: "The Greatest" },
  { n: 39, ar: "ٱلْحَفِيظ",         tr: "Al-Hafiz",         en: "The Preserver" },
  { n: 40, ar: "ٱلْمُقِيت",         tr: "Al-Muqit",         en: "The Nourisher" },
  { n: 41, ar: "ٱلْحَسِيب",         tr: "Al-Hasib",         en: "The Reckoner" },
  { n: 42, ar: "ٱلْجَلِيل",         tr: "Al-Jalil",         en: "The Majestic" },
  { n: 43, ar: "ٱلْكَرِيم",         tr: "Al-Karim",         en: "The Most Generous" },
  { n: 44, ar: "ٱلرَّقِيب",         tr: "Ar-Raqib",         en: "The Watchful" },
  { n: 45, ar: "ٱلْمُجِيب",         tr: "Al-Mujib",         en: "The Responsive" },
  { n: 46, ar: "ٱلْوَاسِع",         tr: "Al-Wasi",          en: "The All-Encompassing" },
  { n: 47, ar: "ٱلْحَكِيم",         tr: "Al-Hakim",         en: "The All-Wise" },
  { n: 48, ar: "ٱلْوَدُود",         tr: "Al-Wadud",         en: "The Loving" },
  { n: 49, ar: "ٱلْمَجِيد",         tr: "Al-Majid",         en: "The All-Glorious" },
  { n: 50, ar: "ٱلْبَاعِث",         tr: "Al-Ba'ith",        en: "The Resurrector" },
  { n: 51, ar: "ٱلشَّهِيد",         tr: "Ash-Shahid",       en: "The Witness" },
  { n: 52, ar: "ٱلْحَق",            tr: "Al-Haqq",          en: "The Truth" },
  { n: 53, ar: "ٱلْوَكِيل",         tr: "Al-Wakil",         en: "The Trustee" },
  { n: 54, ar: "ٱلْقَوِي",          tr: "Al-Qawwi",         en: "The Most Strong" },
  { n: 55, ar: "ٱلْمَتِين",         tr: "Al-Matin",         en: "The Firm" },
  { n: 56, ar: "ٱلْوَلِي",          tr: "Al-Wali",          en: "The Protecting Friend" },
  { n: 57, ar: "ٱلْحَمِيد",         tr: "Al-Hamid",         en: "The Praiseworthy" },
  { n: 58, ar: "ٱلْمُحْصِي",        tr: "Al-Muhsi",         en: "The All-Enumerating" },
  { n: 59, ar: "ٱلْمُبْدِئ",        tr: "Al-Mubdi",         en: "The Originator" },
  { n: 60, ar: "ٱلْمُعِيد",         tr: "Al-Mu'id",         en: "The Restorer" },
  { n: 61, ar: "ٱلْمُحْيِي",        tr: "Al-Muhyi",         en: "The Giver of Life" },
  { n: 62, ar: "ٱلْمُمِيت",         tr: "Al-Mumit",         en: "The Bringer of Death" },
  { n: 63, ar: "ٱلْحَي",            tr: "Al-Hayy",          en: "The Ever-Living" },
  { n: 64, ar: "ٱلْقَيُّوم",        tr: "Al-Qayyum",        en: "The Self-Subsisting" },
  { n: 65, ar: "ٱلْوَاجِد",         tr: "Al-Wajid",         en: "The Finder" },
  { n: 66, ar: "ٱلْمَاجِد",         tr: "Al-Majid",         en: "The Noble" },
  { n: 67, ar: "ٱلْوَاحِد",         tr: "Al-Wahid",         en: "The Unique" },
  { n: 68, ar: "ٱلْأَحَد",          tr: "Al-Ahad",          en: "The One" },
  { n: 69, ar: "ٱلصَّمَد",          tr: "As-Samad",         en: "The Eternal" },
  { n: 70, ar: "ٱلْقَادِر",         tr: "Al-Qadir",         en: "The All-Powerful" },
  { n: 71, ar: "ٱلْمُقْتَدِر",      tr: "Al-Muqtadir",      en: "The Omnipotent" },
  { n: 72, ar: "ٱلْمُقَدِّم",       tr: "Al-Muqaddim",      en: "The Expediter" },
  { n: 73, ar: "ٱلْمُؤَخِّر",       tr: "Al-Mu'akhkhir",    en: "The Delayer" },
  { n: 74, ar: "ٱلْأَوَّل",         tr: "Al-Awwal",         en: "The First" },
  { n: 75, ar: "ٱلْآخِر",           tr: "Al-Akhir",         en: "The Last" },
  { n: 76, ar: "ٱلظَّاهِر",         tr: "Az-Zahir",         en: "The Manifest" },
  { n: 77, ar: "ٱلْبَاطِن",         tr: "Al-Batin",         en: "The Hidden" },
  { n: 78, ar: "ٱلْوَالِي",         tr: "Al-Wali",          en: "The Governor" },
  { n: 79, ar: "ٱلْمُتَعَالِي",     tr: "Al-Muta'ali",      en: "The Supremely Exalted" },
  { n: 80, ar: "ٱلْبَر",            tr: "Al-Barr",          en: "The Source of All Good" },
  { n: 81, ar: "ٱلتَّوَّاب",        tr: "At-Tawwab",        en: "The Acceptor of Repentance" },
  { n: 82, ar: "ٱلْمُنْتَقِم",      tr: "Al-Muntaqim",      en: "The Avenger" },
  { n: 83, ar: "ٱلْعَفُو",          tr: "Al-Afuww",         en: "The Pardoner" },
  { n: 84, ar: "ٱلرَّءُوف",         tr: "Ar-Ra'uf",         en: "The Most Kind" },
  { n: 85, ar: "مَالِكُ ٱلْمُلْك",  tr: "Malik-ul-Mulk",    en: "Owner of all Sovereignty" },
  { n: 86, ar: "ذُو ٱلْجَلَال",     tr: "Dhul-Jalali",      en: "Lord of Majesty & Bounty" },
  { n: 87, ar: "ٱلْمُقْسِط",        tr: "Al-Muqsit",        en: "The Equitable" },
  { n: 88, ar: "ٱلْجَامِع",         tr: "Al-Jami",          en: "The Gatherer" },
  { n: 89, ar: "ٱلْغَنِي",          tr: "Al-Ghani",         en: "The Self-Sufficient" },
  { n: 90, ar: "ٱلْمُغْنِي",        tr: "Al-Mughni",        en: "The Enricher" },
  { n: 91, ar: "ٱلْمَانِع",         tr: "Al-Mani",          en: "The Preventer of Harm" },
  { n: 92, ar: "ٱلضَّار",           tr: "Ad-Darr",          en: "The Distresser" },
  { n: 93, ar: "ٱلنَّافِع",         tr: "An-Nafi",          en: "The Propitious" },
  { n: 94, ar: "ٱلنُّور",           tr: "An-Nur",           en: "The Light" },
  { n: 95, ar: "ٱلْهَادِي",         tr: "Al-Hadi",          en: "The Guide" },
  { n: 96, ar: "ٱلْبَدِيع",         tr: "Al-Badi",          en: "The Incomparable" },
  { n: 97, ar: "ٱلْبَاقِي",         tr: "Al-Baqi",          en: "The Everlasting" },
  { n: 98, ar: "ٱلْوَارِث",         tr: "Al-Warith",        en: "The Inheritor" },
  { n: 99, ar: "ٱلصَّبُور",         tr: "As-Sabur",         en: "The Patient" },
];

// ─────────────────────────────────────────────────────────────────────────────
// Design Tokens (Midnight & Royal Gold)
// ─────────────────────────────────────────────────────────────────────────────
const THEME = {
  bg: "#020617", // Slate 950
  gold: "#D4AF37", // Classic Royal Gold
  goldLight: "#FDE68A",
  goldDark: "#927117",
  cardBg: "linear-gradient(180deg, rgba(30, 41, 59, 0.3) 0%, rgba(15, 23, 42, 0.4) 100%)",
  cardHoverBg: "linear-gradient(180deg, rgba(30, 41, 59, 0.5) 0%, rgba(15, 23, 42, 0.6) 100%)",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
};

// ─────────────────────────────────────────────────────────────────────────────
// SVG Arabesque Divider
// ─────────────────────────────────────────────────────────────────────────────
const ArabesqueDivider = () => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", maxWidth: "600px", margin: "32px auto" }}>
    <div style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, transparent, ${THEME.goldDark})` }} />
    <svg width="48" height="24" viewBox="0 0 48 24" style={{ margin: "0 16px" }}>
      <path d="M24 2C24 2 30 12 46 12C30 12 24 22 24 22C24 22 18 12 2 12C18 12 24 2 24 2Z" fill="none" stroke={THEME.gold} strokeWidth="1.5" />
      <circle cx="24" cy="12" r="3" fill={THEME.goldLight} />
    </svg>
    <div style={{ flex: 1, height: "1px", background: `linear-gradient(90deg, ${THEME.goldDark}, transparent)` }} />
  </div>
);

// ─────────────────────────────────────────────────────────────────────────────
// Featured Card (Allah)
// ─────────────────────────────────────────────────────────────────────────────
function FeaturedCard({ name }) {
  return (
    <motion.div
      initial="idle"
      whileHover="hover"
      whileTap="tap"
      variants={{
        idle: { scale: 1, y: 0 },
        hover: { scale: 1.02, y: -4 },
        tap: { scale: 0.98, y: 0 },
      }}
      style={{
        position: "relative",
        padding: "48px 32px 36px",
        borderRadius: "24px",
        background: "linear-gradient(145deg, rgba(15, 23, 42, 0.8) 0%, rgba(2, 6, 23, 0.9) 100%)",
        border: `1px solid rgba(212, 175, 55, 0.3)`,
        boxShadow: `0 20px 50px -10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.1), 0 0 30px rgba(212, 175, 55, 0.1)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        cursor: "pointer",
        overflow: "hidden",
        width: "clamp(260px, 25vw, 340px)",
        margin: "0 auto",
      }}
      transition={{ type: "spring", stiffness: 300, damping: 25 }}
    >
      {/* Background Glow inside card */}
      <motion.div
        variants={{ idle: { opacity: 0.3 }, hover: { opacity: 0.6 } }}
        transition={{ duration: 0.4 }}
        style={{
          position: "absolute", top: -50, right: -50, width: 200, height: 200,
          background: `radial-gradient(circle, rgba(212, 175, 55, 0.15) 0%, transparent 70%)`,
          pointerEvents: "none"
        }}
      />

      {/* Arabic text */}
      <motion.span
        variants={{
          idle: { color: "#FFFFFF", textShadow: `0 0 20px rgba(212, 175, 55, 0.5)` },
          hover: { color: "#FFFFFF", textShadow: `0 0 30px rgba(212, 175, 55, 0.9)` },
        }}
        transition={{ duration: 0.3 }}
        style={{
          zIndex: 2,
          fontFamily: "'Amiri', serif",
          fontSize: "clamp(48px, 4.5vw, 64px)",
          lineHeight: 1.2,
          textAlign: "center",
        }}
      >
        {name.ar}
      </motion.span>

      {/* Transliteration */}
      <motion.span
        variants={{ idle: { color: THEME.goldLight }, hover: { color: "#FFFFFF", y: -2 } }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          zIndex: 2,
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(14px, 1.2vw, 16px)",
          fontWeight: 500,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          textAlign: "center",
        }}
      >
        {name.tr}
      </motion.span>

      {/* Meaning */}
      <motion.span
        variants={{ idle: { color: "#FFFFFF" }, hover: { color: "#FFFFFF", y: -2 } }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          zIndex: 2,
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(14px, 1.4vw, 18px)",
          fontWeight: 400,
          textAlign: "center",
        }}
      >
        {name.en}
      </motion.span>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Regular Card
// ─────────────────────────────────────────────────────────────────────────────
function Card({ name }) {
  return (
    <motion.div
      initial="idle"
      whileHover="hover"
      whileTap="tap"
      variants={{
        idle: { scale: 1, y: 0, borderColor: "rgba(212, 175, 55, 0.1)" },
        hover: { scale: 1.05, y: -8, borderColor: "rgba(212, 175, 55, 0.6)" },
        tap: { scale: 0.96, y: 0 },
      }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      style={{
        position: "relative",
        padding: "36px 20px 28px",
        borderRadius: "16px",
        background: THEME.cardBg,
        border: "1px solid",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.03), 0 4px 20px rgba(0,0,0,0.3)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12,
        cursor: "pointer",
        overflow: "hidden",
        height: "100%", // stretch to row height
      }}
    >
      {/* Sweeping Hover Shine Effect */}
      <motion.div
        variants={{
          idle: { opacity: 0, left: "-100%" },
          hover: { opacity: 1, left: "200%" }
        }}
        transition={{ duration: 1.5, ease: "easeInOut", repeat: Infinity }}
        style={{
          position: "absolute",
          top: 0, bottom: 0,
          width: "50%",
          background: "linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.15), transparent)",
          transform: "skewX(-20deg)",
          zIndex: 1,
          pointerEvents: "none"
        }}
      />
      
      {/* Background Hover Shimmer */}
      <motion.div
        variants={{ idle: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.4 }}
        style={{
          position: "absolute", inset: 0, zIndex: 0, pointerEvents: "none",
          background: THEME.cardHoverBg,
        }}
      />
      
      {/* Golden Glow on hover */}
      <motion.div
        variants={{ idle: { opacity: 0 }, hover: { opacity: 1 } }}
        transition={{ duration: 0.3 }}
        style={{
          position: "absolute", bottom: -30, left: "50%", transform: "translateX(-50%)",
          width: 120, height: 60,
          background: "radial-gradient(ellipse, rgba(212, 175, 55, 0.35) 0%, transparent 70%)",
          pointerEvents: "none", zIndex: 0,
        }}
      />

      {/* Number Badge */}
      <motion.div
        variants={{ idle: { opacity: 0.9 }, hover: { opacity: 1 } }}
        style={{
          position: "absolute", top: 14, left: 16, zIndex: 2,
          fontSize: 11, fontFamily: "'Outfit', sans-serif",
          color: THEME.gold, letterSpacing: "0.05em", fontWeight: 500,
        }}
      >
        {String(name.n).padStart(2, "0")}
      </motion.div>

      {/* Arabic */}
      <motion.span
        variants={{
          idle: { color: THEME.goldLight, y: 0 },
          hover: { color: "#FFFFFF", y: -4, textShadow: `0 0 20px rgba(212,175,55,0.6)` },
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          zIndex: 2,
          fontFamily: "'Amiri', serif",
          fontSize: "clamp(32px, 3vw, 46px)",
          lineHeight: 1.4,
          textAlign: "center",
          marginTop: 6,
        }}
      >
        {name.ar}
      </motion.span>

      {/* Transliteration */}
      <motion.span
        variants={{ 
          idle: { color: THEME.gold, y: 0 }, 
          hover: { color: THEME.goldLight, y: -2 } 
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          zIndex: 2,
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(11px, 1vw, 13px)",
          fontWeight: 600,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          textAlign: "center",
          marginTop: 8,
        }}
      >
        {name.tr}
      </motion.span>

      {/* Meaning */}
      <motion.span
        variants={{ 
          idle: { color: THEME.textPrimary, y: 0 }, 
          hover: { color: "#FFFFFF", y: -2 } 
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        style={{
          zIndex: 2,
          fontFamily: "'Outfit', sans-serif",
          fontSize: "clamp(12px, 1.2vw, 15px)",
          fontWeight: 400,
          textAlign: "center",
          lineHeight: 1.5,
        }}
      >
        {name.en}
      </motion.span>
    </motion.div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main Dashboard
// ─────────────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const [viewMode, setViewMode] = React.useState("double");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Outfit:wght@300;400;500;600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { height: 100%; background: ${THEME.bg}; color: ${THEME.textPrimary}; }

        /* Smooth Scrolling Container */
        .page-scroll {
          height: 100vh;
          overflow-y: auto;
          overflow-x: hidden;
          -webkit-overflow-scrolling: touch;
          scroll-behavior: smooth;
        }

        /* Custom Scrollbar */
        .page-scroll::-webkit-scrollbar { width: 8px; }
        .page-scroll::-webkit-scrollbar-track { background: transparent; }
        .page-scroll::-webkit-scrollbar-thumb { background: rgba(212, 175, 55, 0.15); border-radius: 4px; border: 2px solid ${THEME.bg}; }
        .page-scroll::-webkit-scrollbar-thumb:hover { background: rgba(212, 175, 55, 0.3); }

        /* Premium Noise Overlay */
        .noise-overlay {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.035;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
        }

        /* Ambient Glow Background */
        .ambient-glow {
          position: fixed; inset: 0; z-index: 0; pointer-events: none;
          background: radial-gradient(circle at 50% 0%, rgba(212, 175, 55, 0.08) 0%, rgba(2, 6, 23, 1) 70%);
        }

        /* Responsive Grid */
        .names-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 20px;
          padding: 0 40px 120px;
          position: relative;
          z-index: 10;
        }
        
        .header-content {
          position: relative;
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 60px 24px 40px;
          text-align: center;
        }

        /* Mobile View Toggle Styles */
        .mobile-toggle-wrapper {
          display: none; /* hidden on desktop */
          justify-content: center;
          margin-bottom: 24px;
          position: relative;
          z-index: 10;
        }
        .mobile-toggle {
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(212, 175, 55, 0.2);
          border-radius: 30px;
          display: flex;
          padding: 4px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        }
        .mobile-toggle button {
          background: transparent;
          border: none;
          color: #94A3B8;
          padding: 10px 28px;
          border-radius: 26px;
          font-family: 'Outfit', sans-serif;
          font-size: 11px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .mobile-toggle button.active {
          background: rgba(212, 175, 55, 0.15);
          color: #D4AF37;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.05);
        }

        @media (max-width: 1600px) { .names-grid { grid-template-columns: repeat(6, 1fr); } }
        @media (max-width: 1400px) { .names-grid { grid-template-columns: repeat(5, 1fr); } }
        @media (max-width: 1100px) { .names-grid { grid-template-columns: repeat(4, 1fr); } }
        @media (max-width: 850px) { 
          .names-grid { grid-template-columns: repeat(3, 1fr); padding: 0 24px 100px; gap: 16px; }
          .header-content { padding: 40px 16px 30px; }
        }
        @media (max-width: 600px) { 
          .names-grid { grid-template-columns: repeat(2, 1fr); padding: 0 16px 100px; gap: 12px; } 
        }
        @media (max-width: 500px) { 
          .names-grid:not(.mobile-single) { grid-template-columns: repeat(2, 1fr); }
          .names-grid.mobile-single { grid-template-columns: 1fr; }
          .mobile-toggle-wrapper { display: flex; }
        }
      `}</style>

      {/* Background Elements */}
      <div className="ambient-glow" />
      <div className="noise-overlay" />

      {/* Main Content Area */}
      <div className="page-scroll">
        
        <motion.header
          className="header-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Premium Hero Title Section */}
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "relative",
            marginBottom: "48px",
            width: "100%",
          }}>
            
            {/* Subtle glow behind title */}
            <div style={{
              position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
              width: "300px", height: "150px",
              background: "radial-gradient(ellipse, rgba(212, 175, 55, 0.15) 0%, transparent 60%)",
              pointerEvents: "none", zIndex: 0,
            }} />

            {/* Bismillah */}
            <p style={{
              fontFamily: "'Amiri', serif",
              fontSize: "clamp(22px, 2vw, 28px)",
              color: THEME.goldLight,
              marginBottom: "24px",
              opacity: 0.8,
              zIndex: 1,
            }}>
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>

            {/* Main Arabic Title - Metallic Gold Effect */}
            <h1 style={{
              fontFamily: "'Amiri', serif",
              fontSize: "clamp(48px, 6.5vw, 84px)",
              fontWeight: 700, 
              lineHeight: 1.5,
              background: `linear-gradient(180deg, #FFFFFF 0%, ${THEME.gold} 100%)`,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.5)) drop-shadow(0 0 40px rgba(212,175,55,0.2))",
              padding: "24px 0 16px", // prevent clipping of tall Arabic accents (ascenders/descenders)
              zIndex: 1,
            }}>
              أَسْمَاءُ اللَّهِ الْحُسْنَى
            </h1>

            {/* Subtitle framed by delicate lines */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "20px",
              marginTop: "12px",
              zIndex: 1,
            }}>
              <div style={{ width: "clamp(30px, 5vw, 80px)", height: "1px", background: `linear-gradient(90deg, transparent, ${THEME.gold})` }} />
              <p style={{
                fontFamily: "'Outfit', sans-serif",
                fontSize: "clamp(11px, 1vw, 13px)",
                fontWeight: 500, color: THEME.goldLight,
                letterSpacing: "0.4em", textTransform: "uppercase", 
              }}>
                The 99 Beautiful Names of Allah
              </p>
              <div style={{ width: "clamp(30px, 5vw, 80px)", height: "1px", background: `linear-gradient(90deg, ${THEME.gold}, transparent)` }} />
            </div>
          </div>

          {/* Ayat Box - Editorial Layout */}
          <div style={{
            position: "relative",
            padding: "24px 40px",
            marginBottom: "56px",
            maxWidth: "700px",
            textAlign: "center",
          }}>
            {/* Corner ornaments for the Ayat box */}
            <div style={{ position: "absolute", top: 0, left: 0, width: 12, height: 12, borderTop: `1px solid ${THEME.gold}`, borderLeft: `1px solid ${THEME.gold}`, opacity: 0.5 }} />
            <div style={{ position: "absolute", top: 0, right: 0, width: 12, height: 12, borderTop: `1px solid ${THEME.gold}`, borderRight: `1px solid ${THEME.gold}`, opacity: 0.5 }} />
            <div style={{ position: "absolute", bottom: 0, left: 0, width: 12, height: 12, borderBottom: `1px solid ${THEME.gold}`, borderLeft: `1px solid ${THEME.gold}`, opacity: 0.5 }} />
            <div style={{ position: "absolute", bottom: 0, right: 0, width: 12, height: 12, borderBottom: `1px solid ${THEME.gold}`, borderRight: `1px solid ${THEME.gold}`, opacity: 0.5 }} />

            <p style={{
              fontFamily: "'Amiri', serif",
              fontSize: "clamp(26px, 2.5vw, 36px)", // Slightly larger as it's shorter
              color: THEME.textPrimary, 
              lineHeight: 1.8,
              marginBottom: "16px",
              textShadow: `0 2px 10px rgba(212,175,55,0.1)`,
            }}>
              وَمَن يَتَوَكَّلْ عَلَى ٱللَّهِ فَهُوَ حَسْبُهُۥٓ
            </p>
            <p style={{
              fontFamily: "'Outfit', sans-serif", 
              fontSize: "clamp(13px, 1.1vw, 15px)",
              color: THEME.textSecondary, 
              letterSpacing: "0.08em",
              fontWeight: 300,
            }}>
              "And whoever puts their trust in Allah, then He alone is sufficient for them"
              <span style={{ display: "block", marginTop: "6px", color: THEME.gold, fontSize: "0.85em", letterSpacing: "0.15em", textTransform: "uppercase" }}>Quran 65:3</span>
            </p>
          </div>

          {/* Featured Card */}
          <FeaturedCard name={NAMES[0]} />
          
          <div style={{ height: "16px" }} /> {/* Spacer */}
        </motion.header>

        {/* Mobile View Toggle */}
        <div className="mobile-toggle-wrapper">
          <div className="mobile-toggle">
            <button 
              onClick={() => setViewMode("single")}
              className={viewMode === "single" ? "active" : ""}
            >
              Single
            </button>
            <button 
              onClick={() => setViewMode("double")}
              className={viewMode === "double" ? "active" : ""}
            >
              Double
            </button>
          </div>
        </div>

        {/* GRID for names 2-99 */}
        <motion.div
          className={`names-grid ${viewMode === 'single' ? 'mobile-single' : ''}`}
          dir="rtl"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.015 } },
          }}
        >
          {NAMES.slice(1).map((name) => (
            <motion.div
              key={name.n}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 25 } },
              }}
              style={{ height: "100%" }} // stretch wrapper to row height
            >
              <Card name={name} />
            </motion.div>
          ))}
        </motion.div>
        
        {/* Bottom Fade Mask */}
        <div style={{
          position: "fixed", bottom: 0, left: 0, right: 0, height: "100px",
          background: `linear-gradient(0deg, ${THEME.bg} 0%, transparent 100%)`,
          pointerEvents: "none", zIndex: 20,
        }} />
      </div>
    </>
  );
}
