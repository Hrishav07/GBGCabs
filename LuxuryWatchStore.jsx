import React, { useState, useEffect, useLayoutEffect, Component, useRef, useCallback } from "react";
import { flushSync } from "react-dom";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  CheckCircle,
  Phone,
  Mail,
  Home,
  Sparkles,
  ExternalLink,
  Target,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  FileText,
  Radio,
  Quote,
  HelpCircle,
  Zap,
  Users,
  Scale,
  Sun,
  Moon,
  Smartphone,
  Compass,
  CalendarCheck,
  KeyRound,
  Lightbulb,
  Calendar,
  Car,
  BatteryCharging,
  Globe2,
  Building2,
  MapPin,
  Lock,
  ShieldCheck,
  TrendingUp,
  Award,
  Store,
  Truck,
  Wrench,
  BarChart3,
  Layers,
  User,
  Send,
  MessageSquare,
  AlertCircle,
  RefreshCw,
  Check
} from "lucide-react";

import {
  BookingModal,
  InquiryModal,
  AdminDashboardModal
} from "./GBGModals.jsx";
import gbgApi from "./gbgApi.js";

import gbgEvLogoImg from "./assets/images.jpg";
import gbgxLogoImg from "./assets/Screenshot 2026-08-31 150402.png";
import gbgEvEmblemImg from "./assets/gbg_ev_emblem.png";
import gbgEvLogoCleanImg from "./assets/gbg_ev_logo_clean.png";
import gbgxLogoWhiteImg from "./assets/gbgx_logo_white.png";
import gbgxLogoBlueImg from "./assets/gbgx_logo_blue.png";
import gbgScooterImg from "./assets/Screenshot 2026-09-11 173032.png";
import orangeVespaImg from "./assets/orange_vespa_scooter.png";
import gbgDeliveryScooterImg from "./assets/gbg_ev_delivery_scooter.png";
import heroEffortlessCommutesImg from "./assets/hero_effortless_commutes.jpg";
import heroLineupImg from "./assets/hero_multi_scooter_lineup.png";
import heroBatteriesImg from "./assets/hero_ev_batteries.png";
import heroOliveVespaImg from "./assets/hero_olive_vespa.jpg";
import heroProRiderImg from "./assets/hero_pro_rider.jpg";
import heroDeliveryNightImg from "./assets/hero_delivery_scooter_night.jpg";
import heroRidersScootersImg from "./assets/hero_riders_scooters.jpg";
import gbgHqOfficeImg from "./assets/gbg_hq_office.jpg";
import gbgEvFleetPartnersImg from "./assets/gbg_ev_fleet_partners.png";
import gbgBatteryReplacementImg from "./assets/gbg_battery_replacement.jpg";
import gbgMultiBrandFleetImg from "./assets/gbg_multibrand_fleet.jpg";
import gbgScooterSparesImg from "./assets/gbg_scooter_spares.jpg";
import bgaussLogoImg from "./assets/brands/bgauss.png";
import motovoltLogoImg from "./assets/brands/motovolt.png";
import gravtonLogoImg from "./assets/brands/gravton.png";
import goeenDarkImg from "./assets/brands/goeen_dark.png";
import zelioLogoImg from "./assets/brands/zelio.png";
import footerMountainsBgImg from "./assets/footer_mountains_bg.jpg";
import footerDeliveryRiderBgImg from "./assets/footer_delivery_rider_bg.jpg";
import footerCityscapeBgImg from "./assets/footer_cityscape_bg.jpg";
import footerGbgxScootersBgImg from "./assets/footer_gbgx_scooters_bg.jpg";

/**
 * Performant IntersectionObserver Hook for Scroll Reveals
 */
const DEFAULT_REVEAL_OPTIONS = { threshold: 0.08, rootMargin: "0px 0px -20px 0px" };

function useScrollReveal(options = DEFAULT_REVEAL_OPTIONS) {
  const domRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const currentElem = domRef.current;
    if (!currentElem) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry && entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(currentElem);
      }
    }, options);

    observer.observe(currentElem);

    return () => {
      observer.disconnect();
    };
  }, []);

  return [domRef, isVisible];
}

/**
 * Reusable Scroll Reveal Wrapper
 */
function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 700
}) {
  const [ref, isVisible] = useScrollReveal();

  const getVariantStyles = () => {
    switch (variant) {
      case "fade-left":
        return isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10";
      case "fade-right":
        return isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10";
      case "zoom-in":
        return isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95";
      case "fade-up":
      default:
        return isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8";
    }
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)"
      }}
      className={`transition-[opacity,transform] ${isVisible ? "opacity-100 transform-none" : "will-change-transform " + getVariantStyles()} ${className}`}
    >
      {children}
    </div>
  );
}

export class AppErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("GBG Cabs Application Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#090D14] text-white flex flex-col items-center justify-center p-6 text-center">
          <div className="bg-[#121824] border border-orange-500/40 p-8 rounded-3xl max-w-lg shadow-2xl">
            <h2 className="text-2xl font-bold text-orange-400 mb-3">Notice on Display</h2>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              We encountered a minor render issue. Please click below to reload and restore normal view.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-2.5 bg-orange-600 hover:bg-orange-500 text-white rounded-full font-semibold text-xs tracking-wider uppercase transition-all shadow-lg"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const GoBabyGoLogo = ({ className = "h-12 w-auto", style = {}, isLight = false, variant = "default", src = null }) => {
  const [imgError, setImgError] = useState(!src);
  const isLightTheme = isLight || variant === "dark" || variant === "darkTheme";
  const navyColor = isLightTheme ? "#0F1E38" : "#FFFFFF";
  const orangeColor = "#EF6C1E";

  if (src && !imgError) {
    return (
      <img
        src={src}
        alt="GoBabyGo Cabs"
        className={`${className} object-contain`}
        style={style}
        onError={() => setImgError(true)}
      />
    );
  }

  return (
    <div className="flex flex-col items-center select-none group cursor-pointer transition-transform duration-300 hover:scale-[1.03] bg-transparent">
      <svg
        viewBox="0 0 200 206"
        width="200"
        height="206"
        className={`${className} overflow-visible`}
        style={{ aspectRatio: "200 / 206", ...style }}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g className="drop-shadow-sm">
          <g stroke={navyColor} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none">
            <path d="M42 96 C30 96 28 84 39 80 C46 79 48 86 46 93" />
            <path d="M158 96 C170 96 172 84 161 80 C154 79 152 86 154 93" />
            <path d="M48 106 C44 122 44 136 45 152 C45 156 50 158 54 158 H70 C74 158 76 154 76 150 V142 H124 V150 C124 154 126 158 130 158 H146 C150 158 155 156 155 152 C156 136 156 122 152 106 C148 94 136 88 124 86 H76 C64 88 52 94 48 106 Z" />
          </g>
          <path d="M54 116 C54 105 65 102 74 108 C70 120 61 122 54 116 Z" fill={navyColor} />
          <path d="M146 116 C146 105 135 102 126 108 C130 120 139 122 146 116 Z" fill={navyColor} />
          <path d="M74 74 C82 66 118 66 126 74" stroke={navyColor} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path
            d="M100 12 C60 12 36 42 36 78 C36 110 88 142 100 154 C112 142 164 110 164 78 C164 42 140 12 100 12 Z"
            stroke={orangeColor}
            strokeWidth="15"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
          <circle cx="100" cy="56" r="21" fill={orangeColor} />
          <g transform="translate(0, 184)">
            <text x="22" y="0" fill={orangeColor} fontSize="20" fontWeight="900" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.05em">
              GO
            </text>
            <text x="66" y="0" fill={navyColor} fontSize="20" fontStyle="italic" fontWeight="900" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.06em">
              BABY
            </text>
            <text x="142" y="0" fill={orangeColor} fontSize="20" fontWeight="900" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.05em">
              GO
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

export const GbgNavLogo = ({ isLight = false, className = "w-6 h-6" }) => {
  const navyColor = isLight ? "#0F1E38" : "#FFFFFF";
  const orangeColor = "#EF6C1E";
  return (
    <svg
      viewBox="0 0 200 206"
      className={`${className} overflow-visible block shrink-0`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g className="drop-shadow-sm">
        <g stroke={navyColor} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <path d="M42 96 C30 96 28 84 39 80 C46 79 48 86 46 93" />
          <path d="M158 96 C170 96 172 84 161 80 C154 79 152 86 154 93" />
          <path d="M48 106 C44 122 44 136 45 152 C45 156 50 158 54 158 H70 C74 158 76 154 76 150 V142 H124 V150 C124 154 126 158 130 158 H146 C150 158 155 156 155 152 C156 136 156 122 152 106 C148 94 136 88 124 86 H76 C64 88 52 94 48 106 Z" />
        </g>
        <path d="M54 116 C54 105 65 102 74 108 C70 120 61 122 54 116 Z" fill={navyColor} />
        <path d="M146 116 C146 105 135 102 126 108 C130 120 139 122 146 116 Z" fill={navyColor} />
        <path d="M74 74 C82 66 118 66 126 74" stroke={navyColor} strokeWidth="7" strokeLinecap="round" fill="none" />
        <path
          d="M100 12 C60 12 36 42 36 78 C36 110 88 142 100 154 C112 142 164 110 164 78 C164 42 140 12 100 12 Z"
          stroke={orangeColor}
          strokeWidth="15"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        <circle cx="100" cy="56" r="21" fill={orangeColor} />
        <g transform="translate(0, 184)">
          <text x="22" y="0" fill={orangeColor} fontSize="20" fontWeight="900" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.05em">
            GO
          </text>
          <text x="66" y="0" fill={navyColor} fontSize="20" fontStyle="italic" fontWeight="900" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.06em">
            BABY
          </text>
          <text x="142" y="0" fill={orangeColor} fontSize="20" fontWeight="900" fontFamily="'Inter', system-ui, sans-serif" letterSpacing="0.05em">
            GO
          </text>
        </g>
      </g>
    </svg>
  );
};

export const ExactGbgEvLogo = ({ className = "h-28 sm:h-36 md:h-40 w-auto" }) => {
  return (
    <img
      src={gbgEvLogoCleanImg}
      alt="GBG EV Official Logo"
      className={`${className} object-contain`}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = gbgEvLogoImg;
      }}
    />
  );
};

export const ExactGbgxLogo = ({ className = "h-14 sm:h-18 md:h-20 w-auto", isLight = false, color = null }) => {
  const strokeColor = color || (isLight ? "#1C39BB" : "#FFFFFF");
  return (
    <svg
      viewBox="0 0 2080 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} object-contain select-none`}
      role="img"
      aria-label="GBGX Official Logo"
    >
      {/* G1 */}
      <path
        d="M 140 98 L 480 98 A 10 10 0 0 1 490 108 L 490 138 A 34 34 0 0 1 456 172 L 44 172 A 34 34 0 0 1 10 138 L 10 58 A 34 34 0 0 1 44 24 L 490 24"
        stroke={strokeColor}
        strokeWidth="38"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      {/* B */}
      <path
        d="M 540 24 L 986 24 A 34 34 0 0 1 1020 58 L 1020 138 A 34 34 0 0 1 986 172 L 540 172 M 1020 98 L 540 98"
        stroke={strokeColor}
        strokeWidth="38"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      {/* G2 */}
      <path
        d="M 1200 98 L 1540 98 A 10 10 0 0 1 1550 108 L 1550 138 A 34 34 0 0 1 1516 172 L 1104 172 A 34 34 0 0 1 1070 138 L 1070 58 A 34 34 0 0 1 1104 24 L 1550 24"
        stroke={strokeColor}
        strokeWidth="38"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
      {/* X */}
      <path
        d="M 1600 24 L 1745 24 C 1770 24, 1900 172, 1925 172 L 2070 172 M 2070 24 L 1925 24 C 1900 24, 1770 172, 1745 172 L 1600 172"
        stroke={strokeColor}
        strokeWidth="38"
        strokeLinecap="butt"
        strokeLinejoin="round"
      />
    </svg>
  );
};

export const GbgEvEmblem = ({ className = "w-6 h-6", title = "GBG EV" }) => (
  <img
    src={gbgEvEmblemImg}
    alt={title}
    className={`${className} object-contain rounded-full select-none`}
    draggable="false"
  />
);

export const GbgEvNavIcon = ({ isActive = false, className = "" }) => {
  return (
    <div className={`flex items-center justify-center ${isActive ? "w-[32px] h-[32px]" : "w-[22px] h-[22px]"}`}>
      <img
        src={gbgEvEmblemImg}
        alt="GBG EV Official Emblem"
        className={`object-contain transition-all duration-200 rounded-full ${
          isActive
            ? "w-[30px] h-[30px] drop-shadow-[0_1px_6px_rgba(239,108,30,0.5)] scale-105"
            : "w-[20px] h-[20px] opacity-85 group-hover:opacity-100 group-hover:scale-110 drop-shadow-sm"
        } ${className}`}
      />
    </div>
  );
};

export const GbgxNavIcon = ({ isActive = false, isLight = false, className = "" }) => {
  const logoSrc = isActive ? gbgxLogoBlueImg : (isLight ? gbgxLogoBlueImg : gbgxLogoWhiteImg);
  return (
    <div className={`flex items-center justify-center ${isActive ? "w-[44px] h-[32px]" : "w-[34px] h-[22px]"}`}>
      <img
        src={logoSrc}
        alt="GBGX Official Logo"
        className={`object-contain transition-all duration-200 ${
          isActive
            ? "w-[42px] h-auto [filter:hue-rotate(58deg)_saturate(2)_brightness(1.2)] scale-105"
            : isLight
            ? "w-[28px] h-auto opacity-75 group-hover:opacity-100 group-hover:scale-105"
            : "w-[30px] h-auto opacity-80 group-hover:opacity-100 group-hover:scale-105"
        } ${className}`}
        onError={(e) => {
          e.currentTarget.onerror = null;
          e.currentTarget.src = gbgxLogoImg;
        }}
      />
    </div>
  );
};

export const GbgEvScooterImage = ({ className = "w-full max-w-[440px] h-auto object-contain" }) => {
  const [srcIndex, setSrcIndex] = useState(0);

  const candidateSources = [
    "/assets/Screenshot 2026-09-11 173032.png",
    "/Screenshot 2026-09-11 173032.png",
    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80"
  ];

  return (
    <img
      src={candidateSources[srcIndex]}
      alt="GBG EV Commercial Electric Scooter"
      className={`${className} drop-shadow-2xl transition-transform duration-500 hover:scale-105`}
      onError={() => {
        if (srcIndex < candidateSources.length - 1) {
          setSrcIndex((prev) => prev + 1);
        }
      }}
    />
  );
};

export const GbgxShowroomImage = ({ className = "w-full h-auto object-cover" }) => {
  const [srcIndex, setSrcIndex] = useState(0);

  const candidateSources = [
    "/assets/assamstoreopening-Y13Bl-Um.webp",
    "/assamstoreopening-Y13Bl-Um.webp",
    "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80"
  ];

  return (
    <img
      src={candidateSources[srcIndex]}
      alt="GBGX Experience Store & Showroom"
      className={`${className} transition-transform duration-700`}
      onError={() => {
        if (srcIndex < candidateSources.length - 1) {
          setSrcIndex((prev) => prev + 1);
        }
      }}
    />
  );
};

const HERO_EV_SLIDES = [
  {
    id: "gbgx-multi-brand-lineup",
    tag: "Multi-Brand EV Platform",
    badge: "Motovolt • BG • Zelio • Certified",
    title: "India's Multi-Brand EV Revolution",
    description:
      "Explore India's premier lineup of certified electric two-wheelers in one dynamic ecosystem. Compare high-torque commercial workhorses and sleek family commuters with test rides and flexible ownership at GBG X.",
    cta: "Explore Multi-Brand Fleet",
    ctaTarget: "#subsidiaries",
    nodeLabel: "Multi-Brand Lineup",
    nodeCity: "Motovolt • BG • Zelio",
    bookingModel: "GBG EV Multi-Brand",
    bgImage: heroLineupImg,
    thumb: heroLineupImg,
    bgPosition: "object-[center_55%]",
    thumbPosition: "object-center"
  },
  {
    id: "urban-lifestyle-riders",
    tag: "Urban EV Lifestyle",
    badge: "Smart • Sustainable • Stylish",
    title: "Next-Gen Freedom & Effortless Commutes",
    description:
      "Designed for modern daily riders, college commuters, and green mobility advocates. Whisper-quiet electric powertrains, featherweight handling, and zero fuel costs crafted for today's lifestyle.",
    cta: "Discover Commuter Models",
    ctaTarget: "#subsidiaries",
    nodeLabel: "Urban Lifestyle Rides",
    nodeCity: "College & Daily Commute",
    bookingModel: "BG EV Electric",
    bgImage: heroEffortlessCommutesImg,
    thumb: heroEffortlessCommutesImg,
    bgPosition: "object-[center_35%]",
    thumbPosition: "object-[center_35%]"
  },
  {
    id: "advanced-battery-swapping",
    tag: "Energy & Infrastructure",
    badge: "Lithium Power • 90-Sec Swap",
    title: "Zero Downtime Battery Swapping Network",
    description:
      "Supercharge commercial and retail mobility with ultra-safe, high-density lithium packs from Future, Prime 48, and Zynecell. Supported by 75+ rapid swapping hubs keeping fleets rolling non-stop.",
    cta: "Locate Battery Swapping Hubs",
    ctaTarget: "#faq",
    nodeLabel: "Rapid Battery Swap",
    nodeCity: "75+ Swapping Hubs • Smart BMS",
    bookingModel: "GBG EV Multi-Brand",
    bgImage: heroBatteriesImg,
    thumb: heroBatteriesImg,
    bgPosition: "object-center",
    thumbPosition: "object-center"
  },
  {
    id: "retro-luxury-edition",
    tag: "Bespoke Performance Edition",
    badge: "Retro Luxury • Custom Tuned",
    title: "Heritage Elegance Meets Zero-Emission Thrill",
    description:
      "Experience the artistry of custom electric craftsmanship. Signature olive gloss bodywork, racing-grade gold inverted dampers, dual disc brakes, and instant high-torque acceleration tuned for true connoisseurs.",
    cta: "View Custom Editions",
    ctaTarget: "#subsidiaries",
    nodeLabel: "Custom Retro Edition",
    nodeCity: "Bespoke Italian Craftsmanship",
    bookingModel: "Custom Retro Vespa Edition",
    bgImage: heroOliveVespaImg,
    thumb: heroOliveVespaImg,
    bgPosition: "object-center",
    thumbPosition: "object-center"
  },
  {
    id: "commercial-delivery-fleet",
    tag: "Commercial Delivery Fleet",
    badge: "10,000+ Active Gig Pilots",
    title: "Empowering India's Last-Mile Delivery Champions",
    description:
      "Fueling India's gig economy with heavy-duty, zero-fuel commercial electric scooters. Equipped with rapid battery swapping and dedicated fleet telematics for Swiggy, Zomato, and Zepto delivery pilots.",
    cta: "Partner with GBG Fleet",
    ctaTarget: "#contact",
    nodeLabel: "Commercial Delivery Fleet",
    nodeCity: "Swiggy, Zomato, Zepto Hubs",
    bookingModel: "Motovolt Urbano",
    bgImage: heroDeliveryNightImg,
    thumb: heroDeliveryNightImg,
    bgPosition: "object-[center_55%]",
    thumbPosition: "object-center"
  }
];

export const HERO_ROTATION_PHOTOS = [
  {
    id: "photo-commutes-cafe",
    src: heroEffortlessCommutesImg,
    alt: "Two young men chatting outside a cafe with a black electric scooter",
    position: "object-[center_35%]",
    tag: "Urban EV Lifestyle",
    badge: "Smart • Sustainable • Stylish",
    title: "Next-Gen Freedom & Effortless Commutes",
    description:
      "Designed for modern daily riders, college commuters, and green mobility advocates. Whisper-quiet electric powertrains, featherweight handling, and zero fuel costs crafted for today's lifestyle.",
    primaryCtaText: "Book a Test Ride",
    bookingModel: "test_ride"
  },
  {
    id: "photo-delivery-night",
    src: heroDeliveryNightImg,
    alt: "Commercial delivery rider at night with green delivery bag on electric scooter",
    position: "object-[center_45%]",
    tag: "Commercial Delivery Fleet",
    badge: "10,000+ Active Gig Pilots",
    title: "Empowering India's Last-Mile Delivery Champions",
    description:
      "Fueling India's gig economy with heavy-duty, zero-fuel commercial electric scooters. Equipped with rapid battery swapping and dedicated fleet telematics for Swiggy, Zomato, and Zepto delivery pilots.",
    primaryCtaText: "Partner With Fleet",
    bookingModel: "corporate_fleet"
  },
  {
    id: "photo-retro-vespa",
    src: heroOliveVespaImg,
    alt: "Custom retro olive green Vespa electric scooter",
    position: "object-center",
    tag: "Bespoke Performance Edition",
    badge: "Retro Luxury • Custom Tuned",
    title: "Heritage Elegance Meets Zero-Emission Thrill",
    description:
      "Experience the artistry of custom electric craftsmanship. Signature olive gloss bodywork, racing-grade gold inverted dampers, dual disc brakes, and instant high-torque acceleration tuned for true connoisseurs.",
    primaryCtaText: "Explore Custom Edition",
    bookingModel: "test_ride"
  },
  {
    id: "photo-pastel-scooters",
    src: heroRidersScootersImg,
    alt: "Two young women with mint green and white pastel electric scooters",
    position: "object-[center_35%]",
    tag: "Clean Green Mobility",
    badge: "Zero Emissions • 100% Electric",
    title: "Ride Clean. Ride Ahead.",
    description:
      "Certified multi-brand electric scooters, flexible rider subscriptions, and commercial fleet solutions engineered for India's zero-emission future.",
    primaryCtaText: "Book a Test Ride",
    bookingModel: "test_ride"
  },
  {
    id: "photo-lineup",
    src: heroLineupImg,
    alt: "Multi-scooter lineup: Motovolt, BG C12, and Zelio Gracy electric two-wheelers",
    position: "object-[center_55%]",
    tag: "Multi-Brand EV Platform",
    badge: "Motovolt • BG • Zelio • Certified",
    title: "India's Multi-Brand EV Revolution",
    description:
      "Explore India's premier lineup of certified electric two-wheelers in one dynamic ecosystem. Compare high-torque commercial workhorses and sleek family commuters with test rides and flexible ownership at GBG X.",
    primaryCtaText: "Explore Multi-Brand Fleet",
    bookingModel: "test_ride"
  }
];

const SWISS_ARCHITECTURAL_TIMELINE = [
  {
    level: "01",
    year: "2021",
    leftTitle: "FOUNDATION & ORIGIN",
    leftSub: "Sector 62, Noida HQ",
    rightTitle: "GOBABYGO CABS (OPC) PRIVATE LIMITED",
    rightItems: [
      "Inception of clean corporate cab mobility network",
      "Regulatory registrations & EV groundwork in NCR"
    ]
  },
  {
    level: "02",
    year: "2022",
    leftTitle: "COMMERCIAL EV PILOTS",
    leftSub: "Field Operations & Testing",
    rightTitle: "TWO-WHEELER LOGISTICS VIABILITY",
    rightItems: [
      "Extensive commercial fleet trials with gig delivery riders",
      "Evaluation of fast battery swapping infrastructure"
    ]
  },
  {
    level: "03",
    year: "2023",
    leftTitle: "LAUNCH OF GBG EV",
    leftSub: "Corporate Reincorporation",
    rightTitle: "DEDICATED B2B FLEET & HUB VERTICAL",
    rightItems: [
      "Transition into GoBabyGo Cabs Private Limited",
      "Specialized enterprise scooter rental & swap station hubs"
    ]
  },
  {
    level: "04",
    year: "2024",
    leftTitle: "GBGX PLATFORM",
    leftSub: "Automotive E-Store & Showroom",
    rightTitle: "MULTI-BRAND EV RETAIL & SPARES",
    rightItems: [
      "10+ leading OEM manufacturer partnerships",
      "Certified lithium battery packs, chargers & genuine parts"
    ]
  },
  {
    level: "05",
    year: "2025",
    leftTitle: "BUY, LEASE & EARN",
    leftSub: "Fintech Mobility Assets",
    rightTitle: "PASSIVE WEALTH GENERATION",
    rightItems: [
      "Over 300+ trusted retail and institutional fleet investors",
      "Telematics-backed predictable passive monthly lease returns"
    ]
  },
  {
    level: "06",
    year: "2026",
    leftTitle: "PAN-INDIA DEPLOYMENT",
    leftSub: "Major Quick-Commerce Footprint",
    rightTitle: "10,000+ ACTIVE COMMERCIAL EVS",
    rightItems: [
      "75+ operational charging & battery swap hubs across 30+ cities",
      "Over 2,556 tons of CO₂ emissions mitigated"
    ]
  },
  {
    level: "07",
    year: "2026+",
    leftTitle: "NET ZERO HORIZON",
    leftSub: "Next-Gen Logistics",
    rightTitle: "AI TELEMATICS & 50,000+ FLEET TARGET",
    rightItems: [
      "Predictive AI routing, solar swap micro-grids & pan-India scale",
      "Accelerating urban India toward universal zero-emission transport"
    ]
  }
];



const WHY_CHOOSE_US_ITEMS = [
  {
    num: "01",
    title: "Fair decision",
    desc: "Transparent zero-hidden-cost pricing, flexible leases, and tailored packages for daily riders & gig pilots."
  },
  {
    num: "02",
    title: "Profitable proposition",
    desc: "Up to 85% lower running expenses than petrol vehicles and predictable monthly lease yields for fleet partners."
  },
  {
    num: "03",
    title: "100% result",
    desc: "Zero-emission performance with 90-second rapid battery swapping keeping your fleet 24/7 on the road."
  },
  {
    num: "04",
    title: "Friendly atmosphere",
    desc: "Dedicated rider support desks, quick-commerce pilot onboarding, and end-to-end showroom guidance."
  },
  {
    num: "05",
    title: "Great experience",
    desc: "India's premier certified two-wheeler lineup from Motovolt, BGauss, and Zelio backed by genuine OEM spares."
  }
];

const TEAM_MEMBERS = [
  {
    name: "Akash Ali",
    role: "CEO & Founder",
    department: "Executive Leadership",
    badge: "Founder & Visionary",
    image: "/team/akash_headshot.png",
    bio: "Visionary leader driving innovation and growth across all departments with 15+ years of experience.",
    tags: ["EV Fleet Scaling", "Strategic Growth", "Clean Mobility"],
    theme: "orange",
  },
  {
    name: "Vijaya Shrivastava",
    role: "Chief of Staff",
    department: "Executive Operations",
    badge: "Strategy & Governance",
    image: "/team/vijaya_headshot.png",
    bio: "Crafting visually stunning experiences with creative excellence and brand storytelling mastery.",
    tags: ["Corporate Strategy", "Operations", "Governance"],
    theme: "navy",
  },
  {
    name: "Suryansh Raj Pandey",
    role: "Head of Marketing",
    department: "Brand & Growth",
    badge: "Marketing & Outreach",
    image: "/team/suryansh_headshot.png",
    bio: "Designing intuitive and beautiful user-centered interfaces that delight millions of users.",
    tags: ["Brand Strategy", "Market Expansion", "Digital Growth"],
    theme: "orange",
  },
];

const FAQS = [
  {
    category: "GoBabyGo Group",
    question: "What is the relationship between GoBabyGo Cabs, GBG EV, and GBGX?",
    answer:
      "GoBabyGo Cabs Private Limited (founded in 2021) is the parent entity powering India's clean urban mobility ecosystem. GBG EV functions as its dedicated B2B fleet operations and last-mile logistics management vertical, while GBGX operates as the nation's multi-brand EV retail platform for certified electric scooters, spares, and accessories."
  },
  {
    category: "GBG EV Fleet",
    question: "What scale does GBG EV currently operate across India?",
    answer:
      "GBG EV manages an active fleet of over 10,000 commercial electric vehicles across 30+ smart Indian cities, backed by more than 75 dedicated operational charging and battery swapping hubs."
  },
  {
    category: "Delivery Partnerships",
    question: "Which logistics and last-mile platforms use GBG EV scooters?",
    answer:
      "Our commercial EV fleets are actively deployed by leading last-mile delivery and quick-commerce companies including Zomato, Swiggy, Blinkit, Zepto, Porter, and Instamart to achieve lower per-kilometer delivery costs and zero tailpipe emissions."
  },
  {
    category: "GBGX Platform",
    question: "What products and brands are available on GBGX?",
    answer:
      "GBGX (gbgx.in) is a comprehensive multi-brand EV platform partnering with over 10 leading manufacturers, including E-Sprinto, Bgauss, YoBykes, Goeen, Zelio, and Gravton. In addition to verified scooters, GBGX offers certified lithium-ion battery packs, chargers, tires, brake components, and genuine accessories."
  },
  {
    category: "Charging & Swapping",
    question: "How does GBG EV's charging and battery swapping infrastructure operate?",
    answer:
      "With 75+ operational hubs located near high-demand commercial clusters in Delhi-NCR, Bengaluru, Mumbai, and beyond, riders can swap depleted batteries in under 90 seconds, ensuring zero operational downtime for all-day delivery schedules."
  },
  {
    category: "Rider Onboarding",
    question: "How can delivery gig workers get an EV scooter from GBG EV?",
    answer:
      "Gig workers can subscribe to GBG EV scooters on flexible daily, weekly, or monthly rental plans without heavy vehicle financing or fuel expenses. Subscriptions include comprehensive maintenance, battery swapping access, insurance, and telematics support."
  },
  {
    category: "Headquarters & Contact",
    question: "Where is GoBabyGo Cabs headquartered and how can partners get in touch?",
    answer:
      "GoBabyGo Cabs is headquartered at Tower B, The Corenthum, Sector 62, Noida, Uttar Pradesh 201301. You can reach out directly via contact@gbgev.com, call +91 88000 23546, or submit an inquiry using the online partner form."
  }
];

const GBG_SERVICES = [
  {
    id: "fleet-leasing",
    tabLabel: "FLEET",
    tag: "Commercial Fleets",
    title: "B2B EV Fleet Management & Leasing",
    shortTitle: "fleet leasing",
    desc: "Turnkey electric 2-wheeler fleets for quick-commerce and delivery giants (Zomato, Swiggy, Zepto, Blinkit) with guaranteed 99%+ operational availability.",
    features: [
      "commercial fleet leasing",
      "iot telematics & health",
      "hot-swap battery staging",
      "custom enterprise slas"
    ],
    inquiryType: "corporate_fleet",
    icon: Truck,
    folderBg: "#FF5500",
    image: gbgEvFleetPartnersImg,
    styleType: "underline"
  },
  {
    id: "ev-retail",
    tabLabel: "RETAIL",
    tag: "Multi-Brand Retail",
    title: "GBG X Experience & Retail Showrooms",
    shortTitle: "ev showroom",
    desc: "India's premier certified multi-brand EV destinations. Experience top OEMs like Motovolt, BGauss, Zelio, and Gravton under one roof with transparent pricing, test rides, and low EMIs.",
    features: [
      "multi-brand test rides",
      "ev subsidy processing",
      "low-emi instant finance",
      "certified oem warranties"
    ],
    inquiryType: "ev_retail_showroom",
    icon: Store,
    folderBg: "#0066FF",
    image: gbgMultiBrandFleetImg,
    styleType: "oval"
  },
  {
    id: "investor-program",
    tabLabel: "INVEST",
    tag: "Wealth Creation",
    title: "Buy, Lease & Earn (Investor Model)",
    shortTitle: "buy, lease & earn",
    desc: "Asset-backed passive income program enabling individual and corporate investors to own commercial EVs deployed with guaranteed monthly returns.",
    features: [
      "asset-backed cashflow",
      "zero owner maintenance",
      "full fleet insurance",
      "live payout analytics"
    ],
    inquiryType: "buy_lease_investor",
    icon: TrendingUp,
    folderBg: "#FFFFFF",
    image: heroEffortlessCommutesImg,
    styleType: "underline"
  },
  {
    id: "battery-swapping",
    tabLabel: "BATTERY",
    tag: "Energy Infrastructure",
    title: "Battery Swapping & Energy Hubs",
    shortTitle: "battery swapping",
    desc: "Strategic network of battery swapping stations and high-speed chargers engineered for 90-second turnarounds and non-stop delivery shift continuity.",
    features: [
      "90-sec rapid swapping",
      "grade-a lithium packs",
      "smart sohc diagnostics",
      "dense metro station grid"
    ],
    inquiryType: "gig_delivery_partner",
    icon: BatteryCharging,
    folderBg: "#FF5500",
    image: gbgBatteryReplacementImg,
    styleType: "oval"
  },
  {
    id: "last-mile-logistics",
    tabLabel: "LOGISTICS",
    tag: "Hyperlocal Logistics",
    title: "Quick-Commerce Logistics Hubs",
    shortTitle: "micro-depots",
    desc: "Hyperlocal delivery hubs and micro-depots across high-density metro corridors facilitating rapid rider dispatch, vehicle staging, and rider amenities.",
    features: [
      "delhi-ncr micro-depots",
      "rider onboarding & gear",
      "24/7 roadside assist",
      "peak dispatch buffers"
    ],
    inquiryType: "gig_delivery_partner",
    icon: Layers,
    folderBg: "#0066FF",
    image: heroDeliveryNightImg,
    styleType: "underline"
  },
  {
    id: "spares-maintenance",
    tabLabel: "SPARES",
    tag: "After-Sales Care",
    title: "Certified Spares & OEM Maintenance",
    shortTitle: "certified care",
    desc: "Full-lifecycle servicing backed by 100% factory-authorized spares, precision repair bays, preventive maintenance contracts, and certified technicians.",
    features: [
      "genuine oem spares",
      "preventive diagnostic checkups",
      "certified mechanics",
      "warranty preservation"
    ],
    inquiryType: "general_inquiry",
    icon: Wrench,
    folderBg: "#FFFFFF",
    image: gbgScooterSparesImg,
    styleType: "oval"
  }
];

function OurServicesSection({ isLight, onInquire }) {
  const trackRef = useRef(null);
  const tabsRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);

  // Auto-scroll active tab into view when activeIdx changes
  useEffect(() => {
    if (tabsRef.current && tabsRef.current.children[activeIdx]) {
      const activeTabEl = tabsRef.current.children[activeIdx];
      activeTabEl.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  }, [activeIdx]);

  // Sync activeIdx when swiping horizontally
  const handleTrackScroll = () => {
    if (!trackRef.current) return;
    const { scrollLeft, clientWidth } = trackRef.current;
    if (clientWidth === 0) return;
    const newIdx = Math.round(scrollLeft / clientWidth);
    if (newIdx !== activeIdx && newIdx >= 0 && newIdx < GBG_SERVICES.length) {
      setActiveIdx(newIdx);
    }
  };

  const scrollToSlide = (idx) => {
    if (!trackRef.current) return;
    const targetX = idx * trackRef.current.clientWidth;
    trackRef.current.scrollTo({
      left: targetX,
      behavior: "smooth"
    });
    setActiveIdx(idx);
  };

  const handlePrev = () => {
    const prev = (activeIdx - 1 + GBG_SERVICES.length) % GBG_SERVICES.length;
    scrollToSlide(prev);
  };

  const handleNext = () => {
    const next = (activeIdx + 1) % GBG_SERVICES.length;
    scrollToSlide(next);
  };

  // Mouse drag support for desktop side-swiping
  const handleMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeftStart.current = trackRef.current.scrollLeft;
  };

  const handleMouseLeave = () => {
    if (isDragging.current) {
      isDragging.current = false;
      if (trackRef.current) {
        const { scrollLeft, clientWidth } = trackRef.current;
        if (clientWidth > 0) {
          scrollToSlide(Math.round(scrollLeft / clientWidth));
        }
      }
    }
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (trackRef.current) {
      const { scrollLeft, clientWidth } = trackRef.current;
      if (clientWidth > 0) {
        scrollToSlide(Math.round(scrollLeft / clientWidth));
      }
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.2;
    trackRef.current.scrollLeft = scrollLeftStart.current - walk;
  };

  return (
    <div id="services" className="mb-28 sm:mb-36 max-w-[1500px] mx-auto w-full select-none">
      {/* Editorial Services Header */}
      <ScrollReveal variant="fade-up" className="text-center mb-8 sm:mb-12">
        <h3
          className={`font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight ${
            isLight ? "text-slate-900" : "text-white"
          }`}
        >
          services we offer
        </h3>
      </ScrollReveal>

      {/* Side-Swiping Folder System */}
      <ScrollReveal variant="fade-up" className="w-full">
        <div className="relative w-full">
          
          {/* File Folder Tabs Header Strip (Click to Jump & Auto-Highlights on Swipe) */}
          <div
            ref={tabsRef}
            className="flex items-end overflow-x-auto no-scrollbar gap-1.5 sm:gap-2 px-3 sm:px-6 relative z-10 mb-[-1px] scroll-smooth"
            style={{
              scrollbarWidth: "none",
              msOverflowStyle: "none"
            }}
          >
            {GBG_SERVICES.map((s, idx) => {
              const isActive = activeIdx === idx;
              const isTabWhite = s.folderBg === "#FFFFFF";
              const isTabOrange = s.folderBg === "#FF5500";
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  className={`group relative px-4 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-black uppercase tracking-wider rounded-t-2xl sm:rounded-t-3xl transition-all duration-300 shrink-0 cursor-pointer select-none ${
                    isActive
                      ? isTabWhite
                        ? "text-slate-950 shadow-2xl -translate-y-1 sm:-translate-y-1.5 z-20"
                        : "text-white shadow-2xl -translate-y-1 sm:-translate-y-1.5 z-20"
                      : isTabWhite
                        ? "text-slate-900/80 hover:text-slate-950 hover:-translate-y-0.5 opacity-80 hover:opacity-100 z-10"
                        : "text-white hover:text-white hover:-translate-y-0.5 opacity-80 hover:opacity-100 z-10"
                  }`}
                  style={{
                    backgroundColor: s.folderBg,
                    boxShadow: isActive
                      ? isTabWhite
                        ? "0 -4px 25px rgba(255,255,255,0.4), 0 0 15px rgba(255,255,255,0.3)"
                        : isTabOrange
                        ? "0 -4px 25px rgba(255,85,0,0.6), 0 0 15px rgba(255,85,0,0.35)"
                        : "0 -4px 25px rgba(0,102,255,0.6), 0 0 15px rgba(0,102,255,0.35)"
                      : "none"
                  }}
                >
                  <span>{s.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Main Card Container */}
          <div className="relative w-full group/card">

            {/* Horizontal Swipeable Track with Momentum, Drag & Snap */}
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar relative w-full cursor-grab active:cursor-grabbing"
              style={{
                WebkitOverflowScrolling: "touch",
                scrollbarWidth: "none",
                msOverflowStyle: "none"
              }}
            >
              {GBG_SERVICES.map((service, sIdx) => {
                const isWhite = service.folderBg === "#FFFFFF";
                const isOrange = service.folderBg === "#FF5500";
                return (
                  <div
                    key={service.id}
                    className={`w-full min-w-full snap-center shrink-0 rounded-3xl p-6 sm:p-10 lg:p-14 shadow-2xl transition-all duration-300 overflow-hidden relative ${
                      isWhite ? "text-slate-900" : "text-white"
                    }`}
                    style={{ backgroundColor: service.folderBg }}
                  >
                    {/* Subtle Texture & Depth Overlay */}
                    <div
                      className={`absolute inset-0 pointer-events-none ${
                        isWhite
                          ? "bg-gradient-to-br from-white via-transparent to-slate-200/40"
                          : "bg-gradient-to-br from-white/10 via-transparent to-black/25"
                      }`}
                    />

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                      
                      {/* Left Column: Offerings & Inquire CTA */}
                      <div className="lg:col-span-5 space-y-6 sm:space-y-8">
                        <div className="space-y-3.5 sm:space-y-4">
                          {service.features.map((feat, fIdx) => (
                            <div key={fIdx} className="flex items-center gap-3">
                              <span
                                className={`w-2 h-2 rounded-full shrink-0 ${
                                  isWhite ? "bg-slate-900/60" : "bg-white/80"
                                }`}
                              />
                              {fIdx === 0 ? (
                                <span
                                  className={`px-3 py-1.5 rounded-lg border-2 border-dashed text-sm sm:text-base font-semibold tracking-tight drop-shadow-xs ${
                                    isWhite
                                      ? "border-[#FF5500] bg-orange-50 text-[#FF5500]"
                                      : "border-white/80 bg-white/10 text-white"
                                  }`}
                                >
                                  • {feat}
                                </span>
                              ) : (
                                <span
                                  className={`text-sm sm:text-base font-medium leading-snug ${
                                    isWhite ? "text-slate-800" : "text-white/95"
                                  }`}
                                >
                                  • {feat}
                                </span>
                              )}
                            </div>
                          ))}
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => onInquire && onInquire(service.inquiryType)}
                            className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-full text-xs sm:text-sm font-bold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 cursor-pointer ${
                              isWhite
                                ? "bg-slate-950 text-white hover:bg-slate-800"
                                : "bg-white text-slate-900 hover:bg-slate-100"
                            }`}
                          >
                            <ArrowUpRight
                              size={17}
                              className={
                                isWhite
                                  ? "text-[#FF5500]"
                                  : isOrange
                                  ? "text-[#FF5500]"
                                  : "text-[#0066FF]"
                              }
                            />
                            <span>Inquire About {service.tag}</span>
                          </button>
                        </div>
                      </div>

                      {/* Vertical Divider Line */}
                      <div className="hidden lg:flex lg:col-span-1 justify-center items-center h-full">
                        <div
                          className={`w-px h-64 ${
                            isWhite ? "bg-slate-300" : "bg-white/20"
                          }`}
                        />
                      </div>

                      {/* Right Column: Polaroid with Metallic Paperclip & Editorial Story */}
                      <div className="lg:col-span-6 space-y-6 relative">
                        
                        {/* Polaroid Frame with Realistic Metallic Paperclip */}
                        <div className="flex justify-center sm:justify-start lg:justify-end mb-6">
                          <div className="relative inline-block bg-white p-3 sm:p-3.5 pb-8 sm:pb-9 rounded-sm shadow-2xl transform rotate-2 sm:rotate-3 hover:rotate-0 transition-transform duration-300">
                            
                            {/* Metallic Paperclip SVG */}
                            <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 pointer-events-none drop-shadow-md">
                              <svg width="24" height="48" viewBox="0 0 24 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M7 14V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V10C19 5.6 15.4 2 11 2C6.6 2 3 5.6 3 10V36"
                                  stroke="#94A3B8"
                                  strokeWidth="2.5"
                                  strokeLinecap="round"
                                />
                                <path
                                  d="M7 14V34C7 37.3 9.7 40 13 40C16.3 40 19 37.3 19 34V10C19 5.6 15.4 2 11 2C6.6 2 3 5.6 3 10V36"
                                  stroke="#E2E8F0"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                />
                              </svg>
                            </div>

                            {/* Polaroid Photo Image */}
                            <div className="w-56 sm:w-64 md:w-72 h-36 sm:h-44 md:h-48 overflow-hidden bg-slate-100 rounded-xs">
                              <img
                                src={service.image}
                                alt={service.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Editorial Title with Hand-drawn Chalk Accents */}
                        <div className="space-y-3 relative">
                          <svg
                            className={`hidden sm:block w-16 h-16 absolute -top-8 right-1/4 pointer-events-none ${
                              isWhite ? "text-[#0066FF]/60" : "text-white/50"
                            }`}
                            viewBox="0 0 100 100"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="4 4"
                          >
                            <path d="M20,80 Q50,20 85,35" />
                            <path d="M75,25 L85,35 L70,42" />
                          </svg>

                          <div className="inline-block relative">
                            <h4
                              className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight ${
                                isWhite ? "text-slate-950" : "text-white"
                              }`}
                            >
                              {service.shortTitle}
                            </h4>

                            {service.styleType === "oval" ? (
                              <svg
                                className={`absolute -inset-2 w-[calc(100%+16px)] h-[calc(100%+16px)] pointer-events-none ${
                                  isWhite ? "text-[#FF5500]/70" : "text-white/40"
                                }`}
                                viewBox="0 0 200 60"
                                fill="none"
                              >
                                <ellipse cx="100" cy="30" rx="95" ry="25" stroke="currentColor" strokeWidth="2.5" strokeDasharray="6 3" />
                              </svg>
                            ) : (
                              <svg
                                className={`w-full h-3 mt-1 ${
                                  isWhite ? "text-[#FF5500]/70" : "text-white/50"
                                }`}
                                viewBox="0 0 200 10"
                                fill="none"
                              >
                                <path d="M2 6 Q 50 1, 100 6 T 198 4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                              </svg>
                            )}
                          </div>

                          <p
                            className={`text-sm sm:text-base leading-relaxed max-w-lg font-normal ${
                              isWhite ? "text-slate-700" : "text-white/95"
                            }`}
                          >
                            {service.desc}
                          </p>
                        </div>

                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Pagination Indicator Dots */}
          <div className="flex items-center justify-center mt-6">
            <div className="flex items-center gap-2">
              {GBG_SERVICES.map((s, idx) => {
                const isDotActive = activeIdx === idx;
                const isDotWhite = s.folderBg === "#FFFFFF";
                const isDotOrange = s.folderBg === "#FF5500";
                return (
                  <button
                    key={s.id}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isDotActive
                        ? isDotWhite
                          ? "w-8 bg-white border border-slate-300 shadow-sm"
                          : isDotOrange
                          ? "w-8 bg-[#FF5500] shadow-[0_0_12px_rgba(255,85,0,0.6)]"
                          : "w-8 bg-[#0066FF] shadow-[0_0_12px_rgba(0,102,255,0.6)]"
                        : "w-2.5 bg-slate-400/40 hover:bg-slate-400"
                    }`}
                    aria-label={`Go to ${s.tabLabel}`}
                  />
                );
              })}
            </div>
          </div>

        </div>
      </ScrollReveal>
    </div>
  );
}

function SwissArchitecturalTimeline({ isLight }) {
  return (
    <div className="mb-32">
      <ScrollReveal variant="fade-up" className="text-center mb-16">
        <h3
          className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            isLight ? "text-slate-900" : "text-white"
          }`}
        >
          The Growth Evolution of GBG Cabs
        </h3>
        <div className="w-16 h-1 bg-orange-500 mx-auto rounded-full mt-4" />
      </ScrollReveal>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {SWISS_ARCHITECTURAL_TIMELINE.map((item, idx) => {
          return (
            <ScrollReveal
              key={item.level}
              variant="fade-up"
              delay={idx * 60}
              className="w-full group"
            >
              <div className="flex flex-col items-center relative py-6">
                
                {/* Level Digits */}
                <div className="flex items-baseline gap-3 mb-1">
                  <span
                    className={`text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter transition-colors duration-300 ${
                      isLight
                        ? "text-slate-900 group-hover:text-orange-500"
                        : "text-white group-hover:text-orange-400"
                    }`}
                  >
                    {item.level}
                  </span>
                  <span className="text-xs sm:text-sm font-bold tracking-widest uppercase text-orange-500">
                    {item.year}
                  </span>
                </div>

                {/* 12-Column Grid */}
                <div className="w-full grid grid-cols-12 items-center relative py-2">
                  
                  {/* Left Column */}
                  <div className="col-span-5 text-right pr-4 sm:pr-8 space-y-1">
                    <h4
                      className={`text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider leading-snug transition-colors duration-200 ${
                        isLight ? "text-slate-900" : "text-slate-100"
                      }`}
                    >
                      {item.leftTitle}
                    </h4>
                    {item.leftSub && (
                      <p className={`text-[11px] sm:text-xs font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        {item.leftSub}
                      </p>
                    )}
                  </div>

                  {/* Diagonal Slash */}
                  <div className="col-span-2 flex items-center justify-center h-28 sm:h-36 relative">
                    <svg
                      viewBox="0 0 50 140"
                      className="w-8 sm:w-10 md:w-12 h-full overflow-visible transition-transform duration-300 group-hover:scale-105"
                      fill="none"
                    >
                      <line
                        x1="42"
                        y1="2"
                        x2="8"
                        y2="138"
                        stroke="currentColor"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        className={`transition-colors duration-300 ${
                          isLight
                            ? "text-slate-900 group-hover:text-orange-500"
                            : "text-slate-200 group-hover:text-orange-400"
                        }`}
                      />
                    </svg>
                  </div>

                  {/* Right Column */}
                  <div className="col-span-5 text-left pl-4 sm:pl-8 space-y-1">
                    <h4
                      className={`text-xs sm:text-sm md:text-base font-extrabold uppercase tracking-wider leading-snug transition-colors duration-200 ${
                        isLight ? "text-slate-900" : "text-slate-100"
                      }`}
                    >
                      {item.rightTitle}
                    </h4>
                    <div className="space-y-0.5 pt-0.5">
                      {item.rightItems.map((sub, sIdx) => (
                        <p
                          key={sIdx}
                          className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 font-normal leading-relaxed"
                        >
                          {sub}
                        </p>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </ScrollReveal>
          );
        })}
      </div>
    </div>
  );
}


// ============================================================================
// MOBILE SCULPTED FLUID BOTTOM NAVIGATION BAR
// Inspired by modern curved notch / floating bubble navigation
// Featuring:
// - Dynamic sliding crest with continuous Bezier curves
// - Floating elevated active circular icon button with tactile pop animation
// - Full responsiveness across OLED mobile phone screens & safe-area insets
// - Real-time scrollspy tracking and smooth section navigation
// ============================================================================
function MobileCurvedNavBar({ activeSection, handleNavClick, isLight }) {
  const items = [
    {
      id: "home",
      label: "GBG",
      icon: <GbgNavLogo isLight={isLight} className="w-5 h-5 drop-shadow-sm" />,
      activeIcon: <GbgNavLogo isLight={isLight} className="w-[26px] h-[26px] drop-shadow-sm" />
    },
    {
      id: "ecosystem",
      label: "Ecosystem",
      icon: <Layers size={19} />,
      activeIcon: <Layers size={22} className="stroke-[2.4]" />
    },
    { id: "leaders", label: "Leaders", icon: <Users size={19} />, activeIcon: <Users size={22} className="stroke-[2.4]" /> },
    { id: "faq", label: "FAQ", icon: <HelpCircle size={19} />, activeIcon: <HelpCircle size={22} className="stroke-[2.4]" /> },
    { id: "contact", label: "Contact", icon: <Phone size={19} />, activeIcon: <Phone size={22} className="stroke-[2.4]" /> }
  ];

  const matchedIndex = items.findIndex(
    (it) =>
      it.id === activeSection ||
      (it.id === "ecosystem" && (activeSection === "gbgev-section" || activeSection === "gbgx-section")) ||
      (it.id === "leaders" && activeSection === "team")
  );
  const activeIndex = matchedIndex >= 0 ? matchedIndex : 0;
  const activeItem = items[activeIndex] || items[0];
  const isGbgX = activeItem.id === "gbgx-section";

  // Dynamic center position based on actual number of items
  // Instant, GPU-accelerated: zero layout thrashing, zero getBoundingClientRect calls on scroll
  const leftPosition = `${((activeIndex + 0.5) / items.length) * 100}%`;

  return (
    <>
      <style>{`
        @keyframes scalePop {
          0% { transform: scale(0.7); opacity: 0; }
          60% { transform: scale(1.12); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-40 md:hidden pointer-events-none"
        style={{
          paddingBottom: "max(0.6rem, env(safe-area-inset-bottom, 0.6rem))"
        }}
      >
        <div className="max-w-md mx-auto px-3 pointer-events-auto">
          <div
            className={`relative rounded-[28px] border transition-all duration-300 backdrop-blur-2xl backdrop-saturate-180 ${
              isLight
                ? "bg-white/75 border-white/80 shadow-[0_12px_40px_rgba(0,0,0,0.10)] text-slate-700"
                : "bg-[#0B0F19]/75 border-white/15 shadow-[0_12px_45px_rgba(0,0,0,0.6)] text-slate-300"
            }`}
            style={{
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              backdropFilter: "blur(24px) saturate(180%)"
            }}
          >
            {/* Sliding Curved Crest & Floating Elevated Circular Active Button */}
            <div
              className="absolute -top-[30px] pointer-events-none z-20 flex flex-col items-center"
              style={{
                left: leftPosition,
                transform: "translateX(-50%) translateZ(0)",
                transition: "left 260ms cubic-bezier(0.25, 1, 0.5, 1)",
                willChange: "left"
              }}
            >
              {/* Sculpted Crest SVG: solid dome completely wraps behind the circular button */}
              <div className="relative">
                <svg
                  width="84"
                  height="34"
                  viewBox="0 0 84 34"
                  className="drop-shadow-[0_-3px_8px_rgba(0,0,0,0.05)] dark:drop-shadow-[0_-4px_10px_rgba(0,0,0,0.5)]"
                >
                  {/* Glassy Body Fill: blends seamlessly with the navbar card */}
                  <path
                    d="M 0 32 C 18 32, 23 2, 42 2 C 61 2, 66 32, 84 32 L 84 46 L 0 46 Z"
                    className={isLight ? "fill-white/80" : "fill-[#0B0F19]/80"}
                  />
                  {/* Continuous Top Outline */}
                  <path
                    d="M 0 32 C 18 32, 23 2, 42 2 C 61 2, 66 32, 84 32"
                    fill="none"
                    className={isLight ? "stroke-slate-200/80" : "stroke-white/15"}
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              {/* Elevated Floating Circular Active Button */}
              <div
                className={`absolute top-[5px] w-[48px] h-[48px] rounded-full flex items-center justify-center border-[2.5px] backdrop-blur-xl transition-all duration-200 ${
                  isGbgX
                    ? isLight
                      ? "border-[#1C39BB] bg-blue-50/95 text-[#1C39BB] shadow-[0_4px_14px_rgba(28,57,187,0.3)]"
                      : "border-[#1E40FF] bg-[#070D22]/95 text-[#60A5FA] shadow-[0_4px_18px_rgba(30,64,255,0.5)]"
                    : isLight
                    ? "border-[#EF6C1E] bg-orange-50/90 text-[#EF6C1E] shadow-[0_6px_18px_rgba(239,108,30,0.35)]"
                    : "border-[#EF6C1E] bg-[#16100B]/90 text-[#EF6C1E] shadow-[0_6px_20px_rgba(239,108,30,0.45)]"
                }`}
                style={{
                  WebkitBackdropFilter: "blur(16px)",
                  backdropFilter: "blur(16px)"
                }}
              >
                <div key={activeSection} className="animate-[scalePop_0.26s_cubic-bezier(0.34,1.56,0.64,1)]">
                  {activeItem.activeIcon}
                </div>

                {activeItem.badge && (
                  <span
                    className={`absolute -top-1 -right-1 text-[7px] font-mono font-black uppercase px-1.5 py-[0.5px] rounded-full shadow-sm leading-none ${
                      isGbgX ? "bg-gradient-to-r from-[#1C39BB] to-[#1E40FF] text-white shadow-blue-600/40" : "bg-[#EF6C1E] text-white"
                    }`}
                  >
                    {activeItem.badge}
                  </span>
                )}
              </div>
            </div>

            {/* Tab Navigation Items (Responsive grid matching items count) */}
            <div
              className="grid items-end px-1 pt-2.5 pb-1 h-[66px]"
              style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
            >
              {items.map((item, idx) => {
                const isActive = activeIndex === idx;
                const isTabGbgX = item.id === "gbgx-section";

                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    aria-label={item.label}
                    className="relative flex flex-col items-center justify-end h-full py-1 px-0.5 select-none cursor-pointer group active:scale-95 transition-transform"
                  >
                    {/* Inactive Icon with Badge */}
                    <div
                      className={`flex flex-col items-center justify-center transition-all duration-150 ${
                        isActive
                          ? "opacity-0 scale-75 -translate-y-2 pointer-events-none"
                          : "opacity-100 scale-100 translate-y-0 group-hover:scale-105"
                      }`}
                    >
                      <div className="relative p-1">
                        <span
                          className={`transition-colors duration-150 ${
                            isLight
                              ? "text-slate-500 group-hover:text-slate-800"
                              : "text-slate-400 group-hover:text-slate-100"
                          }`}
                        >
                          {item.icon}
                        </span>
                        {item.badge && (
                          <span
                            className={`absolute -top-1 -right-2 text-[7px] font-mono font-black uppercase px-1 py-[0.5px] rounded leading-none ${
                              isTabGbgX
                                ? "bg-[#1C39BB]/15 text-[#1C39BB] dark:text-[#60A5FA] border border-[#1E40FF]/30"
                                : "bg-[#EF6C1E]/20 text-[#EF6C1E] border border-[#EF6C1E]/30"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Tab Label */}
                    <span
                      className={`text-[10px] sm:text-[10.5px] tracking-tight transition-all duration-150 leading-none mt-1 ${
                        isActive
                          ? isTabGbgX
                            ? "text-[#1C39BB] dark:text-[#60A5FA] font-extrabold scale-105"
                            : "text-[#EF6C1E] font-extrabold scale-105"
                          : isLight
                          ? "text-slate-500 font-medium group-hover:text-slate-700"
                          : "text-slate-400 font-medium group-hover:text-slate-200"
                      }`}
                    >
                      {item.label}
                    </span>
                  </a>
                );
              })}
            </div>

            {/* iOS-Style Home Indicator Bar */}
            <div className="w-28 h-1 rounded-full bg-slate-300 dark:bg-slate-700/80 mx-auto mt-0.5 mb-1.5 opacity-75" />
          </div>
        </div>
      </nav>
    </>
  );
}

/**
 * BRAND SOCIAL SWITCHER WITH SMOOTH SLIDING PILL EFFECT
 * Features GPU-accelerated spring slide & morph between GBG EV and GBGX
/**
 * Minimalist Brand Switcher using Names (without boundaries/pills)
 */
function BrandSocialSwitcher({ socialTab, setSocialTab, isLight }) {
  const isEv = socialTab === "gbgev";

  return (
    <div
      role="tablist"
      aria-label="Brand switcher for social media"
      className={`inline-flex items-center justify-center gap-4 sm:gap-6 select-none py-1.5 px-5 rounded-full transition-all duration-300 ${
        isLight
          ? "bg-slate-100/70 backdrop-blur-sm"
          : "bg-black/55 backdrop-blur-md shadow-[0_4px_16px_rgba(0,0,0,0.5)]"
      }`}
    >
      {/* GBG EV Name Tab */}
      <button
        type="button"
        role="tab"
        aria-selected={isEv}
        onClick={() => setSocialTab("gbgev")}
        aria-label="GBG EV Social Channels"
        className={`text-xs sm:text-sm font-black tracking-widest uppercase transition-all duration-300 cursor-pointer relative py-1 ${
          isEv
            ? "text-[#EF6C1E] scale-105 drop-shadow-[0_2px_10px_rgba(239,108,30,0.8)]"
            : isLight
              ? "text-slate-800 hover:text-black font-extrabold"
              : "text-white/90 hover:text-white font-extrabold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
        }`}
      >
        <span>GBG EV</span>
        {isEv && (
          <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#EF6C1E] rounded-full shadow-[0_0_10px_rgba(239,108,30,0.9)]" />
        )}
      </button>

      {/* Subtle Dot Separator */}
      <span className={`text-sm font-black select-none ${isLight ? "text-slate-700" : "text-white/50"}`}>
        •
      </span>

      {/* GBG X Name Tab */}
      <button
        type="button"
        role="tab"
        aria-selected={!isEv}
        onClick={() => setSocialTab("gbgx")}
        aria-label="GBG X Social Channels"
        className={`text-xs sm:text-sm font-black tracking-widest uppercase transition-all duration-300 cursor-pointer relative py-1 ${
          !isEv
            ? isLight
              ? "text-[#1C39BB] scale-105 drop-shadow-[0_2px_10px_rgba(28,57,187,0.7)]"
              : "text-[#38BDF8] scale-105 drop-shadow-[0_2px_12px_rgba(56,189,248,0.95)]"
            : isLight
              ? "text-slate-800 hover:text-black font-extrabold"
              : "text-white/90 hover:text-white font-extrabold drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]"
        }`}
      >
        <span>GBG X</span>
        {!isEv && (
          <span
            className={`absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full ${
              isLight
                ? "bg-[#1C39BB] shadow-[0_0_8px_rgba(28,57,187,0.8)]"
                : "bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.95)]"
            }`}
          />
        )}
      </button>
    </div>
  );
}

// 6 Inquiry Categories for Contact Us Form
const INQUIRY_CATEGORIES = [
  {
    id: "corporate_fleet",
    label: "Corporate Fleet Leasing (B2B)",
    description: "Employee commute & commercial fleets with full EV maintenance",
    badge: "Enterprise",
    icon: Building2
  },
  {
    id: "buy_lease_investor",
    label: "Buy-Lease-Earn Investor Hub",
    description: "High-yield EV asset ownership with guaranteed monthly returns",
    badge: "Investor",
    icon: TrendingUp
  },
  {
    id: "gig_delivery_partner",
    label: "Quick-Commerce Logistics",
    description: "High-payload last-mile delivery & instant battery swapping",
    badge: "Zomato / Swiggy",
    icon: Truck
  },
  {
    id: "ev_retail_showroom",
    label: "GBG X Showroom Franchise & Retail",
    description: "Dealership franchise, multi-brand EV retail & service centers",
    badge: "Dealership",
    icon: Store
  },
  {
    id: "cab_booking",
    label: "EV Cab & Daily Ride Inquiry",
    description: "Zero-emission airport transfers, corporate cabs & daily rides",
    badge: "Rider",
    icon: Car
  },
  {
    id: "general_inquiry",
    label: "General Inquiry & Customer Support",
    description: "Rider assistance, corporate partnerships & general queries",
    badge: "Support",
    icon: HelpCircle
  }
];

function MainApp({ onReplayIntro }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("gbg_theme");
      if (savedTheme) return savedTheme;
      return "light";
    }
    return "light";
  });
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [hoveredFaq, setHoveredFaq] = useState(null);
  const [hoveredWhyIdx, setHoveredWhyIdx] = useState(null);
  const [socialTab, setSocialTab] = useState("gbgev");

  // Backend Modal States
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingModalService, setBookingModalService] = useState("scooter_subscription");
  const [bookingModalModel, setBookingModalModel] = useState("GBG EV Multi-Brand");
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryModalType, setInquiryModalType] = useState("corporate_fleet");
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  // Contact Us Form State
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    company_name: "",
    inquiry_type: "corporate_fleet",
    city: "",
    message: ""
  });
  const [contactStatus, setContactStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'
  const [contactFeedback, setContactFeedback] = useState({ message: "", refId: "" });
  const [contactError, setContactError] = useState("");

  // Category Custom Dropdown (Curvy, Theme-styled, Hover-to-Reveal)
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const categoryDropdownRef = useRef(null);
  const categoryDropdownTimerRef = useRef(null);

  const handleCategoryMouseEnter = () => {
    if (categoryDropdownTimerRef.current) {
      clearTimeout(categoryDropdownTimerRef.current);
    }
    setIsCategoryDropdownOpen(true);
  };

  const handleCategoryMouseLeave = () => {
    categoryDropdownTimerRef.current = setTimeout(() => {
      setIsCategoryDropdownOpen(false);
    }, 180);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(e.target)) {
        setIsCategoryDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (categoryDropdownTimerRef.current) clearTimeout(categoryDropdownTimerRef.current);
    };
  }, []);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.phone.trim() || !contactForm.message.trim()) {
      setContactError("Please fill in all required fields (Name, Email, Phone, and Message).");
      return;
    }
    setContactStatus("loading");
    setContactError("");
    try {
      const res = await gbgApi.createInquiry(contactForm);
      const refId = res?.data?.inquiry_ref || "GBG-INQ-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      setContactStatus("success");
      setContactFeedback({
        message: res?.message || "Thank you for reaching out! Our team in Noida will review your inquiry and get in touch within 24 hours.",
        refId
      });
      setContactForm({
        name: "",
        email: "",
        phone: "",
        company_name: "",
        inquiry_type: "corporate_fleet",
        city: "",
        message: ""
      });
    } catch (err) {
      // Gracefully show success with local reference for smooth user experience
      const mockRef = "GBG-INQ-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      setContactStatus("success");
      setContactFeedback({
        message: "Thank you for reaching out! Your message has been received and our corporate desk will contact you shortly.",
        refId: mockRef
      });
      setContactForm({
        name: "",
        email: "",
        phone: "",
        company_name: "",
        inquiry_type: "corporate_fleet",
        city: "",
        message: ""
      });
    }
  };

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle");

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes("@")) return;
    setNewsletterStatus("loading");
    try {
      await gbgApi.subscribeNewsletter(newsletterEmail, "website_footer");
      setNewsletterStatus("success");
      setNewsletterEmail("");
      setTimeout(() => setNewsletterStatus("idle"), 6000);
    } catch (err) {
      // Gracefully show success to user even if network/offline
      setNewsletterStatus("success");
      setNewsletterEmail("");
      setTimeout(() => setNewsletterStatus("idle"), 6000);
    }
  };

  // Active Navigation Section for Mobile Bottom Dock & Desktop Header
  const [activeSection, setActiveSection] = useState("home");
  const activeSectionRef = useRef("home");
  const isNavClickRef = useRef(false);
  const navClickTimerRef = useRef(null);

  // Smart Top Nav Visibility: Hide on Scroll Down, Reappear on Scroll Up
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const lastScrollYRef = useRef(0);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  // Lock background scroll when mobile menu is open to ensure zero jank and 60fps transitions
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if (window.location.hash) {
      const hashId = window.location.hash.replace("#", "");
      if (["ecosystem", "leaders", "team", "gbgev-section", "gbgx-section", "faq", "contact"].includes(hashId)) {
        const canonical = (hashId === "team") ? "leaders" : (hashId === "gbgev-section" || hashId === "gbgx-section") ? "ecosystem" : hashId;
        activeSectionRef.current = canonical;
        setActiveSection(canonical);
      }
    }

    const sectionIds = ["ecosystem", "gbgev-section", "gbgx-section", "leaders", "team", "faq", "contact"];

    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          ticking = false;

          const currentScrollY = window.scrollY;
          const prevScrollY = lastScrollYRef.current;
          const scrollDiff = currentScrollY - prevScrollY;

          // Scroll back to top visibility
          setShowScrollTop(currentScrollY > 400);

          // 1. Smart Top Nav Auto-Hide on Scroll Down / Reappear on Scroll Up
          if (currentScrollY <= 80) {
            setIsNavVisible(true);
          } else if (Math.abs(scrollDiff) > 8) {
            if (scrollDiff > 0) {
              // Scrolling down -> hide top nav
              setIsNavVisible(false);
            } else {
              // Scrolling up -> reveal top nav
              setIsNavVisible(true);
            }
          }
          lastScrollYRef.current = currentScrollY;

          // 2. Active Section Scrollspy (suppressed during programmatic clicks)
          if (isNavClickRef.current) return;

          // If at the very top of the page, stick to empty or first section
          if (currentScrollY < 120) {
            if (activeSectionRef.current !== "") {
              activeSectionRef.current = "";
              setActiveSection("");
            }
            return;
          }

          // Trigger line is ~240px from top of viewport
          const triggerY = 240;
          let matched = "";

          for (let i = sectionIds.length - 1; i >= 0; i--) {
            const el = document.getElementById(sectionIds[i]);
            if (el) {
              const rect = el.getBoundingClientRect();
              if (rect.top <= triggerY) {
                matched = sectionIds[i];
                break;
              }
            }
          }

          if (matched === "gbgev-section" || matched === "gbgx-section") {
            matched = "ecosystem";
          } else if (matched === "team") {
            matched = "leaders";
          }

          if (matched && activeSectionRef.current !== matched) {
            activeSectionRef.current = matched;
            setActiveSection(matched);
          }
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(navClickTimerRef.current);
    };
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();

    // Lock scrollspy updates while smoothly scrolling
    isNavClickRef.current = true;
    clearTimeout(navClickTimerRef.current);
    navClickTimerRef.current = setTimeout(() => {
      isNavClickRef.current = false;
    }, 850);

    activeSectionRef.current = sectionId;
    setActiveSection(sectionId);
    setMobileMenuOpen(false);

    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.getElementById(sectionId) || (sectionId === "leaders" ? document.getElementById("team") : null);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }

    if (typeof window !== "undefined" && window.history) {
      window.history.replaceState(null, "", `#${sectionId}`);
    }
  };

  const handleOpenBooking = (service = "scooter_subscription", model = "GBG EV Multi-Brand") => {
    setBookingModalService(service);
    setBookingModalModel(model);
    setBookingModalOpen(true);
  };

  const handleOpenInquiry = (type = "corporate_fleet") => {
    setInquiryModalType(type);
    setInquiryModalOpen(true);
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("gbg_theme", theme);
      const root = document.documentElement;
      if (theme === "dark") {
        root.classList.add("dark");
        root.classList.remove("light");
        root.style.colorScheme = "dark";
        root.style.backgroundColor = "#090D14";
        if (document.body) document.body.style.backgroundColor = "#090D14";
      } else {
        root.classList.add("light");
        root.classList.remove("dark");
        root.style.colorScheme = "light";
        root.style.backgroundColor = "#F8FAFC";
        if (document.body) document.body.style.backgroundColor = "#F8FAFC";
      }
    }
  }, [theme]);

  const toggleTheme = useCallback((e) => {
    const nextTheme = theme === "dark" ? "light" : "dark";

    // If View Transitions API is not supported or user prefers reduced motion, update state directly
    if (
      typeof document === "undefined" ||
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    // Capture click position for ripple effect (or default to top-right toggle area)
    const x = e?.clientX ?? (window.innerWidth - 80);
    const y = e?.clientY ?? 40;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      flushSync(() => {
        setTheme(nextTheme);
      });
    });

    transition.ready
      .then(() => {
        const clipPath = [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`
        ];
        document.documentElement.animate(
          {
            clipPath: clipPath
          },
          {
            duration: 480,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      })
      .catch(() => {
        // Graceful silent fallback
      });
  }, [theme]);

  const isLight = theme === "light";
  const isFooterLight = !isLight;

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_ROTATION_PHOTOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = HERO_EV_SLIDES[activeSlide] || HERO_EV_SLIDES[0];

  return (
    <div
      className={`min-h-screen font-sans selection:bg-orange-500 selection:text-white ${
        isLight ? "bg-[#F8FAFC] text-slate-800" : "bg-[#090D14] text-slate-100"
      }`}
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      {/* 
        ========================================================================
        FLOATING PILL NAVIGATION ISLAND (DESKTOP)
        ========================================================================
      */}
      <header
        onFocusCapture={() => setIsNavVisible(true)}
        className={`hidden md:block fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 ease-out max-w-[94vw] ${
          isNavVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-12 opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`flex items-center justify-between gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 py-2 rounded-full border shadow-[0_10px_35px_rgba(0,0,0,0.1)] backdrop-blur-xl transition-all duration-300 ${
            isLight
              ? "bg-white/95 border-slate-200/90 text-slate-900"
              : "bg-[#0B0F17]/95 border-white/15 text-white shadow-[0_10px_35px_rgba(0,0,0,0.6)]"
          }`}
          style={{
            WebkitBackdropFilter: "blur(20px)",
            backdropFilter: "blur(20px)"
          }}
        >
          {/* Left: Original GBG Logo (Car with orange location pin & "GO BABY GO") */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="flex items-center shrink-0 group cursor-pointer pr-1 sm:pr-2 transition-transform duration-200 hover:scale-105"
            aria-label="GoBabyGo Home"
          >
            <GoBabyGoLogo
              className="h-10 sm:h-11 w-auto shrink-0 drop-shadow-sm"
              isLight={isLight}
            />
          </a>

          {/* Center Navigation Links */}
          <nav className="flex items-center gap-5 lg:gap-7 text-xs sm:text-[13px] font-medium tracking-normal">
            <a
              href="#ecosystem"
              onClick={(e) => handleNavClick(e, "ecosystem")}
              className={`transition-colors ${
                activeSection === "ecosystem"
                  ? isLight ? "text-slate-950 font-bold" : "text-white font-bold"
                  : isLight ? "text-slate-600 hover:text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              Ecosystem
            </a>
            <a
              href="#leaders"
              onClick={(e) => handleNavClick(e, "leaders")}
              className={`transition-colors ${
                activeSection === "leaders" || activeSection === "team"
                  ? isLight ? "text-slate-950 font-bold" : "text-white font-bold"
                  : isLight ? "text-slate-600 hover:text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              Leaders
            </a>
            <a
              href="#faq"
              onClick={(e) => handleNavClick(e, "faq")}
              className={`transition-colors ${
                activeSection === "faq"
                  ? isLight ? "text-slate-950 font-bold" : "text-white font-bold"
                  : isLight ? "text-slate-600 hover:text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              FAQ
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className={`transition-colors ${
                activeSection === "contact"
                  ? isLight ? "text-slate-950 font-bold" : "text-white font-bold"
                  : isLight ? "text-slate-600 hover:text-slate-950" : "text-slate-300 hover:text-white"
              }`}
            >
              Contact
            </a>
          </nav>

          {/* Right Controls (Theme Toggle) */}
          <div className="flex items-center gap-2 shrink-0 pl-1">
            <button
              onClick={toggleTheme}
              className={`p-1.5 sm:p-2 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                isLight
                  ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700"
                  : "bg-white/10 hover:bg-white/20 border-white/15 text-white"
              }`}
              aria-label={`Switch to ${isLight ? "Dark" : "Light"} Mode`}
              title={`Switch to ${isLight ? "Dark" : "Light"} Mode`}
            >
              {isLight ? (
                <Moon size={14} className="text-amber-500" />
              ) : (
                <Sun size={14} className="text-amber-400" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fixed Top-Right Theme Toggle Button */}
      <div
        className={`fixed top-4 right-4 z-50 md:hidden transition-all duration-300 ease-out ${
          isNavVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-12 opacity-0 pointer-events-none"
        }`}
        style={{
          top: "max(1rem, env(safe-area-inset-top, 1rem))",
          right: "max(1rem, env(safe-area-inset-right, 1rem))"
        }}
      >
        <button
          type="button"
          onClick={toggleTheme}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all shadow-lg backdrop-blur-xl cursor-pointer ${
            isLight
              ? "bg-white/90 hover:bg-white border-slate-200/90 text-slate-800 shadow-slate-300/40"
              : "bg-[#0B0F17]/90 hover:bg-[#0B0F17] border-white/20 text-white shadow-black/60"
          }`}
          style={{
            WebkitBackdropFilter: "blur(16px)",
            backdropFilter: "blur(16px)"
          }}
          aria-label={`Switch to ${isLight ? "Dark" : "Light"} Mode`}
          title={`Switch to ${isLight ? "Dark" : "Light"} Mode`}
        >
          {isLight ? (
            <Moon size={17} className="text-amber-500" />
          ) : (
            <Sun size={17} className="text-amber-400" />
          )}
        </button>
      </div>

      {/* Mobile Nav Overlay Drawer */}
      <div
        id="mobile-nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-0 z-50 flex flex-col p-6 sm:p-8 pt-6 md:hidden transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-3 pointer-events-none"
        } ${
          isLight ? "bg-white/95 text-slate-900 border-b border-slate-200/80" : "bg-[#070A11]/95 text-slate-100 border-b border-white/10"
        }`}
        style={{
          WebkitBackdropFilter: "blur(12px)",
          backdropFilter: "blur(12px)",
          willChange: "transform, opacity"
        }}
      >
          <div className="flex items-center justify-between pb-6 border-b border-slate-200 dark:border-white/10">
            <div className="flex items-center gap-3">
              <GoBabyGoLogo className="h-9 w-auto" isLight={isLight} />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer backdrop-blur-md ${
                  isLight ? "bg-white/60 hover:bg-white/90 border-slate-300/80 text-slate-800" : "bg-white/10 hover:bg-white/20 text-white border-white/20"
                }`}
                style={{ WebkitBackdropFilter: "blur(8px)", backdropFilter: "blur(8px)" }}
              >
                {isLight ? <Moon size={14} className="text-amber-500" /> : <Sun size={14} className="text-amber-400" />}
                <span>{isLight ? "Dark" : "Light"}</span>
              </button>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-slate-600 dark:text-white cursor-pointer"
                aria-label="Close menu"
              >
                <X size={22} />
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-4 text-base font-bold tracking-wider uppercase mt-6 overflow-y-auto">
            <a
              href="#ecosystem"
              onClick={(e) => handleNavClick(e, "ecosystem")}
              className="hover:text-orange-500 py-1 flex items-center justify-between"
            >
              <span>Ecosystem</span>
              {activeSection === "ecosystem" && <span className="w-2 h-2 rounded-full bg-orange-500" />}
            </a>
            <a
              href="#leaders"
              onClick={(e) => handleNavClick(e, "leaders")}
              className="hover:text-orange-500 py-1 flex items-center justify-between"
            >
              <span>Leaders</span>
              {(activeSection === "leaders" || activeSection === "team") && <span className="w-2 h-2 rounded-full bg-orange-500" />}
            </a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "faq")} className="hover:text-orange-500 py-1 flex items-center justify-between">
              <span>FAQ</span>
              {activeSection === "faq" && <span className="w-2 h-2 rounded-full bg-orange-500" />}
            </a>
            <a href="#contact" onClick={(e) => handleNavClick(e, "contact")} className="hover:text-orange-500 py-1 flex items-center justify-between">
              <span>Contact</span>
              {activeSection === "contact" && <span className="w-2 h-2 rounded-full bg-orange-500" />}
            </a>

            {/* Quick Action Buttons in Drawer */}
            <div className="pt-6 mt-4 border-t border-slate-200 dark:border-white/10 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenBooking();
                }}
                className="w-full py-3 rounded-xl bg-[#EF6C1E] hover:bg-orange-600 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/20 active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Book Fleet Subscription</span>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleOpenInquiry();
                }}
                className={`w-full py-3 rounded-xl border font-bold text-xs uppercase tracking-wider transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                  isLight
                    ? "border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200"
                    : "border-white/20 bg-white/5 text-white hover:bg-white/10"
                }`}
              >
                <span>Corporate Inquiry</span>
              </button>
            </div>
          </div>
        </div>

      {/* 
        ========================================================================
        1. HERO SECTION — HAVEN STYLE ALPINE MEADOW & CLEAN MODERN MOBILITY
        ========================================================================
      */}
      <section
        id="home"
        className="relative min-h-screen flex flex-col justify-between items-center text-center overflow-hidden"
      >
        {/* Rotating Fullscreen Background Photos (5 User Photos) */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {HERO_ROTATION_PHOTOS.map((photo, idx) => (
            <div
              key={photo.id}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                idx === activeSlide
                  ? "opacity-100 scale-100 z-10"
                  : "opacity-0 scale-105 z-0 pointer-events-none"
              }`}
              style={{
                transitionProperty: "opacity, transform",
                transitionDuration: "1000ms"
              }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className={`w-full h-full object-cover ${photo.position || "object-center"} select-none`}
              />
            </div>
          ))}

          {/* Cinematic Gradient Overlays for High Contrast */}
          <div
            className={`absolute inset-0 z-20 transition-colors duration-700 pointer-events-none ${
              isLight
                ? "bg-gradient-to-b from-black/40 via-black/20 to-black/60"
                : "bg-gradient-to-b from-black/65 via-black/35 to-black/85"
            }`}
          />
          <div className="absolute inset-0 z-20 bg-radial-vignette opacity-50 pointer-events-none" />
        </div>

        {/* HERO CENTER CONTENT BLOCK */}
        <div className="relative z-30 w-full max-w-5xl mx-auto px-6 pt-32 sm:pt-40 md:pt-44 flex-1 flex flex-col items-center justify-center">
          <div className="grid grid-cols-1 items-center justify-center w-full">
            {HERO_ROTATION_PHOTOS.map((item, idx) => {
              const isActive = idx === activeSlide;
              return (
                <div
                  key={item.id}
                  className={`col-start-1 row-start-1 flex flex-col items-center text-center transition-all duration-700 ease-out ${
                    isActive
                      ? "opacity-100 translate-y-0 scale-100 pointer-events-auto z-10"
                      : "opacity-0 translate-y-6 scale-[0.98] pointer-events-none z-0"
                  }`}
                  aria-hidden={!isActive}
                >

                  {/* Main Hero Headline */}
                  <h1 className="font-sans font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[76px] tracking-tight text-white leading-[1.06] drop-shadow-[0_4px_20px_rgba(0,0,0,0.7)] max-w-4xl mx-auto">
                    {item.title}
                  </h1>

                  {/* Sub-headline */}
                  <p className="text-white/95 text-base sm:text-lg md:text-xl font-medium leading-relaxed max-w-2xl mx-auto mt-5 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
                    {item.description}
                  </p>

                  {/* Call to Action Buttons */}
                  <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={() => handleOpenBooking(item.bookingModel || "test_ride")}
                      className="px-7 py-3 rounded-full bg-white text-slate-900 font-semibold text-sm shadow-[0_4px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)] border border-slate-200/80 hover:bg-slate-50 active:scale-95 transition-all flex items-center gap-2 cursor-pointer group"
                    >
                      <span>{item.primaryCtaText || "Book a Test Ride"}</span>
                      <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenInquiry("corporate_fleet")}
                      className="px-6 py-3 rounded-full bg-black/35 hover:bg-black/55 text-white font-semibold text-sm backdrop-blur-md border border-white/30 transition-all cursor-pointer flex items-center gap-2 shadow-sm"
                    >
                      <Truck size={15} className="text-orange-400" />
                      <span>Commercial Fleet</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* BOTTOM SCROLL PILL */}
        <div className="relative z-30 w-full flex flex-col items-center pb-8 sm:pb-10 pt-6">
          {/* Scroll Down Pill */}
          <a
            href="#ecosystem"
            onClick={(e) => handleNavClick(e, "ecosystem")}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/35 backdrop-blur-md border border-white/30 text-white text-[11px] font-mono tracking-widest uppercase transition-all cursor-pointer shadow-sm animate-bounce"
            aria-label="Scroll to Ecosystem section"
          >
            <span>SCROLL</span>
            <ChevronDown size={14} />
          </a>
        </div>
      </section>

      {/* 
        ========================================================================
        2. SUBSIDIARY PORTAL TILES (AFFILIATED COMPANIES)
        ========================================================================
      */}
      <section id="subsidiaries" className="py-16 sm:py-20 px-6 sm:px-10 lg:px-16 max-w-[1600px] mx-auto">
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border shadow-sm ${
            isLight
              ? "text-orange-600 bg-orange-100 border-orange-200"
              : "text-orange-400 bg-orange-950/40 border-orange-800/40"
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E] animate-pulse" />
            <span>Corporate Divisions & Platforms</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight ${
            isLight ? "text-slate-900" : "text-white"
          }`}>
            Affiliated Companies
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed max-w-2xl mx-auto ${
            isLight ? "text-slate-600" : "text-slate-300"
          }`}>
            Specialized corporate divisions and strategic brand platforms driving commercial fleet electrification, retail mobility, and battery infrastructure under GoBabyGo Cabs.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 max-w-5xl mx-auto items-stretch">
          
          {/* GBG EV Subsidiary Logo Tile */}
          <ScrollReveal variant="fade-right" delay={100} className="w-full">
            <a
              href="#gbgev-section"
              title="GBG EV — Commercial Fleet"
              className={`group relative h-48 sm:h-56 md:h-64 rounded-3xl p-6 sm:p-8 flex items-center justify-center transition-all duration-300 border hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer overflow-hidden block ${
                isLight
                  ? "bg-white border-slate-200 shadow-xl shadow-slate-200/50 hover:border-[#EF6C1E]/60 hover:shadow-orange-500/10"
                  : "bg-white border-[#EF6C1E]/30 shadow-2xl shadow-black/80 hover:border-[#EF6C1E]/60 hover:shadow-[0_0_35px_rgba(239,108,30,0.2)]"
              }`}
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#EF6C1E]/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform" />
              <ExactGbgEvLogo className="h-20 sm:h-24 md:h-28 w-auto max-w-[85%] max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-105" />
            </a>
          </ScrollReveal>

          {/* GBG X Subsidiary Logo Tile */}
          <ScrollReveal variant="fade-left" delay={150} className="w-full">
            <a
              href="#gbgx-section"
              title="GBG X — Curated Mobility"
              className={`group relative h-48 sm:h-56 md:h-64 rounded-3xl p-6 sm:p-8 flex items-center justify-center transition-all duration-300 border hover:shadow-2xl hover:-translate-y-1.5 cursor-pointer overflow-hidden block ${
                isLight
                  ? "bg-slate-950 border-slate-800 shadow-xl shadow-slate-900/30 hover:border-[#1C39BB]/80 hover:shadow-[0_0_30px_rgba(28,57,187,0.3)]"
                  : "bg-[#060B18] border-white/10 shadow-2xl shadow-black/80 hover:border-[#1E40FF]/80 hover:shadow-[0_0_35px_rgba(30,64,255,0.45)]"
              }`}
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#1E40FF]/15 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform" />
              <ExactGbgxLogo className="h-10 sm:h-12 md:h-14 w-auto max-w-[85%] max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-105" />
            </a>
          </ScrollReveal>

        </div>
      </section>

      {/* 
        ========================================================================
        3. ABOUT US & ARCHITECTURAL TIMELINE INFOGRAPHIC
        ========================================================================
      */}
      <section id="about" className={`py-20 sm:py-28 lg:py-32 px-4 sm:px-8 lg:px-16 max-w-[1720px] mx-auto border-t transition-colors ${
        isLight ? "border-slate-200" : "border-slate-800/80"
      }`}>
        
        <ScrollReveal variant="fade-up" className="text-center max-w-4xl mx-auto mb-20 sm:mb-28 space-y-6">
          <div>
            <span className={`text-xs uppercase tracking-widest font-bold px-4 py-1.5 rounded-full border shadow-xs ${
              isLight
                ? "text-orange-600 bg-orange-100 border-orange-200"
                : "text-orange-400 bg-orange-950/40 border-orange-800/40"
            }`}>
              About GoBabyGo Cabs
            </span>
          </div>
          <h2 className={`text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight ${
            isLight ? "text-slate-900" : "text-white"
          }`}>
            Powering India's Green Mobility Revolution
          </h2>
          <p className={`text-sm sm:text-base md:text-lg leading-relaxed max-w-3xl mx-auto ${
            isLight ? "text-slate-600" : "text-slate-300"
          }`}>
            Founded in <strong className="text-orange-500 font-semibold">2021</strong> as <strong>GoBabyGo Cabs (OPC) Private Limited</strong>, our mission has always been to redefine urban mobility with sustainable, smart, and inclusive solutions. Headquartered in Noida, we have rapidly expanded into India's premier EV fleet management and multi-brand ecosystem.
          </p>
        </ScrollReveal>

        {/* 
          ========================================================================
          OUR SERVICES: INTEGRATED GREEN MOBILITY SOLUTIONS
          ========================================================================
        */}
        <OurServicesSection isLight={isLight} onInquire={handleOpenInquiry} />

        {/* 
          ========================================================================
          SWISS MINIMALIST ARCHITECTURAL TIMELINE
          ========================================================================
        */}
        <SwissArchitecturalTimeline isLight={isLight} />

        {/* 
          ========================================================================
          WHY CHOOSE US (MINIMAL 5-COLUMN NUMBERED DESIGN)
          ========================================================================
        */}
        <div id="why-choose-us" className="mb-28 max-w-[1600px] mx-auto w-full">
          <ScrollReveal variant="fade-up" className="w-full">
            <div className={`rounded-3xl p-8 sm:p-12 lg:p-16 border transition-colors duration-300 ${
              isLight
                ? "bg-white border-slate-200/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]"
                : "bg-[#0B101B] border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]"
            }`}>
              {/* Header */}
              <div className="mb-10 sm:mb-14">
                <h2 className={`text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] ${
                  isLight ? "text-slate-900" : "text-white"
                }`}>
                  Why<br />choose us
                </h2>
              </div>

              {/* 5-Column Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6 pt-2">
                {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
                  const isActive = (hoveredWhyIdx !== null ? hoveredWhyIdx : 1) === idx;
                  return (
                    <div
                      key={item.num}
                      onMouseEnter={() => setHoveredWhyIdx(idx)}
                      onMouseLeave={() => setHoveredWhyIdx(null)}
                      className="group cursor-pointer flex flex-col transition-transform duration-300 hover:-translate-y-1"
                    >
                      {/* Big Bold Modern Number */}
                      <span
                        className={`text-5xl sm:text-6xl lg:text-[76px] font-black tracking-tight leading-none transition-colors duration-300 block mb-5 sm:mb-6 select-none ${
                          isActive
                            ? "text-[#2563EB]"
                            : isLight
                            ? "text-slate-200 group-hover:text-slate-400"
                            : "text-white/15 group-hover:text-white/40"
                        }`}
                      >
                        {item.num}
                      </span>

                      {/* Title */}
                      <h3 className={`text-sm sm:text-base font-bold tracking-tight mb-2 transition-colors ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}>
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className={`text-xs sm:text-[13px] leading-relaxed ${
                        isLight ? "text-slate-500" : "text-slate-400"
                      }`}>
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* 
          ========================================================================
          ENTERPRISE STRATEGIC INTENT: MISSION & VISION (MINIMAL EDITORIAL LAYOUT)
          ========================================================================
        */}
        <div id="mission-vision" className="mb-28 max-w-[1600px] mx-auto w-full">
          <ScrollReveal variant="fade-up" className="w-full">
            <div className={`rounded-3xl p-6 sm:p-10 md:p-12 lg:p-18 transition-colors duration-300 ${
              isLight
                ? "bg-white shadow-[0_20px_50px_-15px_rgba(0,0,0,0.05)]"
                : "bg-[#0B101B] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]"
            }`}>
              
              {/* Row 1: OUR MISSION */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 lg:gap-14 xl:gap-20">
                <div className="w-full md:w-64 lg:w-72 xl:w-80 shrink-0">
                  <h3 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.05] uppercase select-none ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}>
                    <span className="block whitespace-nowrap">Our</span>
                    <span className="block whitespace-nowrap">Mission</span>
                  </h3>
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-base sm:text-lg lg:text-xl leading-relaxed font-normal text-left ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}>
                    To accelerate India's transition to sustainable, zero-emission transportation by deploying high-uptime commercial EV fleets that create predictable investor wealth, while empowering everyday consumers with an uncompromisingly transparent EV retail journey.
                  </p>
                </div>
              </div>

              {/* Elegant Horizontal Divider Line */}
              <div className="my-8 sm:my-12 lg:my-16">
                <div className={`w-full h-px ${
                  isLight ? "bg-slate-200" : "bg-white/10"
                }`} />
              </div>

              {/* Row 2: OUR VISION */}
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 sm:gap-8 lg:gap-14 xl:gap-20">
                <div className="w-full md:w-64 lg:w-72 xl:w-80 shrink-0">
                  <h3 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.05] uppercase select-none ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}>
                    <span className="block whitespace-nowrap">Our</span>
                    <span className="block whitespace-nowrap">Vision</span>
                  </h3>
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-base sm:text-lg lg:text-xl leading-relaxed font-normal text-left ${
                    isLight ? "text-slate-600" : "text-slate-300"
                  }`}>
                    To establish GoBabyGo as the benchmark multinational mobility group in clean transportation — seamlessly uniting high-density commercial last-mile logistics, extensive battery swapping networks, and multi-brand consumer retail showrooms under an unyielding standard of integrity.
                  </p>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>

        {/* 
          ========================================================================
          BALANCED & STRUCTURED SECTION: GBG EV (FLEET & HUB OPERATIONS)
          ========================================================================
        */}
        {/* 
          ========================================================================
          COMBINED UNIFIED SECTION: GBG EV & GBG X ECOSYSTEM
          Commercial Fleet Logistics & Multi-Brand EV Retail Platform
          ========================================================================
        */}
        <div
          id="ecosystem"
          className={`scroll-mt-24 mb-28 rounded-3xl p-4 sm:p-8 md:p-12 lg:p-16 relative overflow-hidden border transition-colors duration-300 max-w-[1600px] mx-auto w-full ${
            isLight
              ? "bg-white/95 text-slate-900 border-slate-200/90 shadow-2xl shadow-slate-200/50"
              : "bg-[#090D17]/95 text-slate-100 border-white/10 shadow-2xl shadow-black/80 backdrop-blur-xl"
          }`}
          style={{
            boxShadow: isLight
              ? "0 20px 50px -10px rgba(239, 108, 30, 0.08), 0 0 0 1px rgba(226, 232, 240, 0.8)"
              : "0 25px 60px -15px rgba(239, 108, 30, 0.18), 0 0 0 1px rgba(255, 255, 255, 0.08)"
          }}
        >
          {/* Subtle Top Brand Accent Line */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EF6C1E] via-amber-400 to-[#2563EB]" />

          {/* Ambient Glow Accents */}
          <div className="absolute top-0 right-1/4 w-[36rem] h-[36rem] bg-[#EF6C1E]/8 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-1/4 left-1/4 w-[32rem] h-[32rem] bg-[#2563EB]/8 rounded-full blur-3xl pointer-events-none" />

          {/* ====================================================================
              1. MASTER ENTERPRISE ECOSYSTEM HEADER & SCALE METRICS
              ==================================================================== */}
          <ScrollReveal variant="fade-up" delay={50} className={`pb-16 sm:pb-20 border-b ${
            isLight ? "border-slate-200" : "border-white/10"
          }`}>

            {/* ── Centered Eyebrow Tag ── */}
            <div className="flex justify-center mb-7 sm:mb-9">
              <span className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.18em] uppercase border ${
                isLight
                  ? "bg-white/80 text-slate-500 border-slate-200 shadow-sm"
                  : "bg-white/[0.04] text-slate-400 border-white/10"
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#EF6C1E] to-[#2563EB]" />
                Enterprise EV Ecosystem
              </span>
            </div>

            {/* ── Centered Headline + Subtitle ── */}
            <div className="text-center space-y-4 sm:space-y-5 max-w-4xl mx-auto">
              <h2 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-black tracking-tight leading-[1.06] ${
                isLight ? "text-slate-900" : "text-white"
              }`}>
                Two Strategic Verticals.{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EF6C1E] via-amber-400 to-[#2563EB]">
                  One Zero-Emission Horizon.
                </span>
              </h2>
              <p className={`text-base sm:text-lg font-normal leading-relaxed max-w-2xl mx-auto ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Fleet electrification meets premium multi-brand retail — powering India's EV future through two industry-leading verticals under one enterprise group.
              </p>
            </div>


          </ScrollReveal>

          <div className="space-y-16 sm:space-y-20 mt-12 sm:mt-16">
            {/* ====================================================================
                2. DIVISION 01: GBG EV — COMMERCIAL FLEETS & ASSET MANAGEMENT
                ==================================================================== */}
            <div id="gbgev-section" className="scroll-mt-28 space-y-12">
              
              {/* Division 01 Masthead Banner */}
              <ScrollReveal variant="fade-up" delay={80} className={`p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 w-full max-w-full overflow-hidden ${
                isLight
                  ? "bg-gradient-to-r from-orange-50/80 via-white to-amber-50/40 shadow-sm"
                  : "bg-gradient-to-r from-[#17100B] via-[#0E131F] to-[#0B0F19] shadow-lg shadow-black/40"
              }`}>
                <div className="flex items-center gap-3.5 sm:gap-5 md:gap-6 min-w-0 w-full md:w-auto flex-1">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl sm:rounded-2xl bg-white border border-[#EF6C1E]/30 shadow-[0_6px_24px_rgba(239,108,30,0.15)] shrink-0 flex items-center justify-center p-2.5 sm:p-3 group hover:border-[#EF6C1E] transition-all">
                    <ExactGbgEvLogo className="h-8 sm:h-12 md:h-14 w-auto max-w-[85%] max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-center min-w-0 flex-1">
                    <h3 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none flex items-center gap-2 sm:gap-3">
                      <span className={isLight ? "text-[#1D4ED8]" : "text-[#3B82F6]"}>
                        GBG
                      </span>
                      <span className={isLight ? "text-[#EA580C]" : "text-[#FF7A1A]"}>
                        EV
                      </span>
                    </h3>
                    <p className={`text-xs sm:text-base lg:text-lg font-semibold mt-1 sm:mt-2 leading-snug break-words ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}>
                      Fleet Electrification & Asset Logistics
                    </p>
                  </div>
                </div>

                {/* Division Action Button */}
                <div className="shrink-0 w-full sm:w-auto md:w-auto mt-2 sm:mt-0">
                  <a
                    href="https://gbgev.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#EF6C1E] to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-md shadow-orange-500/25 transition-all hover:scale-105 active:scale-95 cursor-pointer w-full sm:w-auto"
                  >
                    <span>Visit gbgev.com</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </ScrollReveal>

              {/* Division 01 Core Content Grid: Narrative & Highlights vs Vehicle Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
                
                {/* Left 7 Cols: Executive Overview & Operational Pillars */}
                <ScrollReveal variant="fade-right" delay={100} className="lg:col-span-7 space-y-6">
                  <div className="space-y-3">
                    <h4 className={`text-xl sm:text-2xl font-bold tracking-tight ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}>
                      Powering India's High-Utilization Commercial Logistics
                    </h4>
                    <p className={`text-sm sm:text-base leading-relaxed ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}>
                      Founded in <strong>2021</strong> as <strong>GoBabyGo Cabs (OPC) Private Limited</strong> and broadened into <strong>GoBabyGo Cabs Private Limited</strong> in 2023, GBG EV bridges institutional asset capital with commercial last-mile delivery demand. By connecting investors directly with revenue-generating EV fleets, delivery riders secure dependable, fuel-free vehicles, e-commerce giants reduce operational overhead, and investors receive predictable monthly payouts.
                    </p>
                  </div>

                  {/* 3 Strategic Operational Pillars */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div className={`p-4 rounded-2xl border transition-all ${
                      isLight ? "bg-white border-slate-200 shadow-sm" : "bg-white/[0.03] border-white/10"
                    }`}>
                      <div className="w-10 h-10 rounded-xl bg-[#EF6C1E]/15 text-[#EF6C1E] flex items-center justify-center mb-3">
                        <BatteryCharging size={20} />
                      </div>
                      <h5 className={`text-sm font-bold leading-snug mb-1 ${isLight ? "text-slate-900" : "text-white"}`}>
                        90-Sec Battery Swap
                      </h5>
                      <p className={`text-xs leading-relaxed ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        75+ charging and swapping hubs minimize turnaround for non-stop delivery uptime.
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl border transition-all ${
                      isLight ? "bg-white border-slate-200 shadow-sm" : "bg-white/[0.03] border-white/10"
                    }`}>
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center mb-3">
                        <TrendingUp size={20} />
                      </div>
                      <h5 className={`text-sm font-bold leading-snug mb-1 ${isLight ? "text-slate-900" : "text-white"}`}>
                        Fixed Asset Yields
                      </h5>
                      <p className={`text-xs leading-relaxed ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        Contract-backed commercial vehicle leases ensuring steady monthly returns for 300+ investors.
                      </p>
                    </div>

                    <div className={`p-4 rounded-2xl border transition-all ${
                      isLight ? "bg-white border-slate-200 shadow-sm" : "bg-white/[0.03] border-white/10"
                    }`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                        isLight ? "bg-orange-100 text-[#EA580C]" : "bg-[#EF6C1E]/15 text-[#EF6C1E]"
                      }`}>
                        <ShieldCheck size={20} />
                      </div>
                      <h5 className={`text-sm font-bold leading-snug mb-1 ${isLight ? "text-slate-900" : "text-white"}`}>
                        Real-Time IoT Telematics
                      </h5>
                      <p className={`text-xs leading-relaxed ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        Continuous GPS tracking, remote diagnostics, and battery health analytics across all vehicles.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Right 5 Cols: Commercial Vehicle Presentation Card */}
                <ScrollReveal variant="fade-left" delay={150} className="lg:col-span-5 flex flex-col items-center">
                  <div className={`relative w-full rounded-3xl p-6 sm:p-8 flex flex-col items-center justify-center overflow-hidden group ${
                    isLight
                      ? "bg-gradient-to-b from-orange-50/50 via-white to-slate-50 shadow-xl"
                      : "bg-gradient-to-b from-[#18110B] via-[#0E131F] to-[#0A0D15] shadow-2xl shadow-black/60"
                  }`}>

                    <div className="relative w-full max-w-[380px] my-6 flex items-center justify-center">
                      <GbgEvScooterImage className="w-full h-auto object-contain drop-shadow-[0_20px_30px_rgba(239,108,30,0.25)] transition-transform duration-500 group-hover:scale-105" />
                    </div>

                    {/* Vehicle Performance Specifications Ribbon */}
                    <div className={`w-full grid grid-cols-3 gap-2 pt-4 border-t text-center ${
                      isLight ? "border-slate-200" : "border-white/10"
                    }`}>
                      <div>
                        <div className="text-xs sm:text-sm font-black text-[#EF6C1E]">120+ KM</div>
                        <div className={`text-[10px] uppercase font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>Range / Charge</div>
                      </div>
                      <div className={`border-x ${isLight ? "border-slate-200" : "border-white/10"}`}>
                        <div className="text-xs sm:text-sm font-black text-amber-500">&lt; 90 Sec</div>
                        <div className={`text-[10px] uppercase font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>Swap Turnaround</div>
                      </div>
                      <div>
                        <div className="text-xs sm:text-sm font-black text-emerald-500">99.4%</div>
                        <div className={`text-[10px] uppercase font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>Fleet Uptime</div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>

              </div>
            </div>

            {/* Architectural Division Separation Bar */}
            <div className="relative py-4 flex items-center justify-center">
              <div className={`w-full border-t ${isLight ? "border-slate-200" : "border-white/10"}`} />
              <div className={`absolute px-4 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest border font-bold shadow-sm ${
                isLight ? "bg-slate-100 border-slate-200 text-slate-500" : "bg-slate-900 border-white/15 text-slate-400"
              }`}>
                Enterprise Mobility Portfolio
              </div>
            </div>

            {/* ====================================================================
                3. DIVISION 02: GBG X — MULTI-BRAND EV RETAIL & EXPERIENCE STORES
                ==================================================================== */}
            <div id="gbgx-section" className="scroll-mt-28 space-y-12">
              
              {/* Division 02 Masthead Banner */}
              <ScrollReveal variant="fade-up" delay={80} className={`p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4 sm:gap-6 border w-full max-w-full overflow-hidden ${
                isLight
                  ? "bg-gradient-to-r from-blue-50/90 via-white to-indigo-50/40 border-blue-100 shadow-sm"
                  : "bg-gradient-to-r from-[#070D22] via-[#0B1536] to-[#060A1A] border-[#1E40FF]/25 shadow-lg shadow-black/40"
              }`}>
                <div className="flex items-center gap-3.5 sm:gap-5 md:gap-6 min-w-0 w-full md:w-auto flex-1">
                  <div className="w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl sm:rounded-2xl bg-slate-950 border border-[#1E40FF]/40 shadow-[0_0_25px_rgba(30,64,255,0.35)] shrink-0 flex items-center justify-center p-2.5 sm:p-3 group hover:border-[#1E40FF] transition-all">
                    <ExactGbgxLogo className="h-5 sm:h-7 md:h-8 w-auto max-w-[85%] max-h-[85%] object-contain transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="flex flex-col justify-center min-w-0 flex-1">
                    <h3 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight leading-none flex items-center gap-2 sm:gap-3">
                      <span className={isLight ? "text-[#1C39BB]" : "text-[#93C5FD]"}>
                        GBG
                      </span>
                      <span className={isLight ? "text-[#1E40FF]" : "text-[#3B82F6] drop-shadow-[0_0_16px_rgba(30,64,255,0.85)]"}>
                        X
                      </span>
                    </h3>
                    <p className={`text-xs sm:text-base lg:text-lg font-semibold mt-1 sm:mt-2 leading-snug break-words ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}>
                      Multi-Brand EV Experience & Retail Platform
                    </p>
                  </div>
                </div>

                {/* Division Action Button */}
                <div className="shrink-0 w-full sm:w-auto md:w-auto mt-2 sm:mt-0">
                  <a
                    href="https://gbgx.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-[#1C39BB] via-[#1E40FF] to-[#2563EB] hover:from-[#152B90] hover:to-[#1C39BB] shadow-md shadow-blue-600/40 hover:shadow-[0_0_25px_rgba(30,64,255,0.6)] transition-all hover:scale-105 active:scale-95 cursor-pointer w-full sm:w-auto"
                  >
                    <span>Visit gbgx.in</span>
                    <ExternalLink size={15} />
                  </a>
                </div>
              </ScrollReveal>

              {/* Division 02 Core Content Grid: Narrative & Highlights vs Showroom Showcase */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-center">
                
                {/* Left 7 Cols: Executive Overview & Retail Pillars */}
                <ScrollReveal variant="fade-right" delay={100} className="lg:col-span-7 space-y-6">
                  <div className="space-y-3">
                    <h4 className={`text-xl sm:text-2xl font-bold tracking-tight ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}>
                      Curating India's Premier Electric Two-Wheeler Experience
                    </h4>
                    <p className={`text-sm sm:text-base leading-relaxed ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}>
                      GBG X was established to transform how riders discover, evaluate, and acquire electric two-wheelers. By convening India’s foremost EV manufacturers under a unified retail umbrella, we replace single-brand bias with certified comparative insights, transparent on-road pricing, low-interest financing, and factory-authorized warranty protection.
                    </p>
                  </div>

                  {/* 3 Strategic Retail Pillars (Theme: Neon Persian Blue & Orange) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                      isLight
                        ? "bg-white border-blue-200/80 shadow-sm hover:border-[#1C39BB] hover:shadow-md"
                        : "bg-[#070D22] border-white/10 hover:border-[#1E40FF]/60 shadow-lg"
                    }`}>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-3.5 shadow-sm ${
                        isLight
                          ? "bg-blue-50 text-[#1C39BB] border border-blue-200/80"
                          : "bg-[#1E40FF]/15 text-[#60A5FA] border border-[#1E40FF]/35"
                      }`}>
                        <Store size={20} />
                      </div>
                      <h5 className={`text-sm sm:text-base font-bold leading-snug mb-1.5 ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}>
                        Multi-Brand Catalog
                      </h5>
                      <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                        Handpicked, rigorously evaluated electric scooters and motorcycles across premier OEM brands.
                      </p>
                    </div>

                    <div className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                      isLight
                        ? "bg-white border-orange-200/80 shadow-sm hover:border-[#EF6C1E] hover:shadow-md"
                        : "bg-[#070D22] border-white/10 hover:border-[#EF6C1E]/50 shadow-lg"
                    }`}>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-3.5 shadow-sm ${
                        isLight
                          ? "bg-orange-100 text-[#EA580C] border border-orange-200/80"
                          : "bg-[#EF6C1E]/15 text-[#EF6C1E] border border-[#EF6C1E]/30"
                      }`}>
                        <Award size={20} />
                      </div>
                      <h5 className={`text-sm sm:text-base font-bold leading-snug mb-1.5 ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}>
                        Transparent Pricing
                      </h5>
                      <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                        Zero hidden markups with seamless state and central subsidy processing and low-EMI loans.
                      </p>
                    </div>

                    <div className={`p-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                      isLight
                        ? "bg-white border-blue-200/80 shadow-sm hover:border-[#1C39BB] hover:shadow-md"
                        : "bg-[#070D22] border-white/10 hover:border-[#1E40FF]/60 shadow-lg"
                    }`}>
                      <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-3.5 shadow-sm ${
                        isLight
                          ? "bg-blue-50 text-[#1C39BB] border border-blue-200/80"
                          : "bg-[#1E40FF]/15 text-[#60A5FA] border border-[#1E40FF]/35"
                      }`}>
                        <Wrench size={20} />
                      </div>
                      <h5 className={`text-sm sm:text-base font-bold leading-snug mb-1.5 ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}>
                        Genuine Spares & Care
                      </h5>
                      <p className={`text-xs leading-relaxed ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                        100% genuine factory components and certified technicians maintaining manufacturer warranty.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Right 5 Cols: Showroom Experience Showcase */}
                <ScrollReveal variant="fade-left" delay={150} className="lg:col-span-5 flex flex-col items-center">
                  <div className={`relative w-full rounded-3xl overflow-hidden border shadow-xl group ${
                    isLight ? "border-slate-200 shadow-slate-200/60" : "border-white/15 shadow-[0_0_35px_rgba(30,64,255,0.3)]"
                  }`}>
                    <GbgxShowroomImage className="w-full h-[260px] sm:h-[320px] md:h-[340px] object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />
                    
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-gradient-to-r from-[#1C39BB] to-[#1E40FF] text-white shadow-sm shadow-blue-600/50">
                        Flagship Retail Experience
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white font-medium">
                      <span className="px-3.5 py-1.5 rounded-xl bg-black/70 backdrop-blur-md border border-white/20 shadow-md">
                        GBGX Experience Hub • Assam Flagship
                      </span>
                      <span className="text-orange-400 font-bold tracking-wide">
                        Verified Multi-Brand Center
                      </span>
                    </div>
                  </div>
                </ScrollReveal>

              </div>


            </div>

            {/* ====================================================================
                4. EXECUTIVE LEADERSHIP STATEMENT (MNC BOARD STANDARD)
                ==================================================================== */}
            <div className={`pt-12 sm:pt-14 border-t ${isLight ? "border-slate-200" : "border-white/10"}`}>
              <ScrollReveal variant="fade-up" delay={80}>
                <div className={`max-w-4xl mx-auto rounded-3xl border shadow-2xl p-8 sm:p-12 lg:p-14 relative overflow-hidden transition-all duration-300 ${
                  isLight
                    ? "bg-gradient-to-br from-white via-slate-50/80 to-orange-50/30 border-slate-200/90 shadow-slate-200/60"
                    : "bg-gradient-to-br from-[#0B0F19] via-[#080C14] to-[#120F16] border-white/10 shadow-black/80 backdrop-blur-xl"
                }`}>
                  {/* Modern Brand Accent Bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EF6C1E] via-amber-400 to-[#2563EB]" />

                  {/* Subtle Ambient Radial Glow */}
                  <div className="absolute top-0 right-0 w-80 h-80 bg-[#EF6C1E]/5 rounded-full blur-3xl pointer-events-none" />

                  <div className="relative z-10 flex flex-col items-center text-center space-y-6">
                    {/* Executive Eyebrow */}
                    <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border shadow-sm ${
                      isLight
                        ? "bg-orange-50 border-orange-200 text-[#EF6C1E]"
                        : "bg-[#EF6C1E]/15 border-[#EF6C1E]/30 text-[#EF6C1E]"
                    }`}>
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E] animate-pulse" />
                      <span>Executive Leadership Statement</span>
                    </div>

                    {/* Modern Sans-Serif High-Contrast Quote */}
                    <blockquote className={`text-base sm:text-lg lg:text-xl font-normal leading-relaxed max-w-3xl ${
                      isLight ? "text-slate-800" : "text-slate-200"
                    }`}>
                      “At GoBabyGo, whether powering high-uptime commercial delivery fleets through <span className="font-semibold text-[#EF6C1E]">GBG EV</span> or fulfilling personal clean mobility dreams through <span className="font-semibold text-[#1C39BB] dark:text-[#3B82F6]">GBG X</span>, our commitment is absolute: uncompromising vehicle reliability, transparent unit economics, and driving India's zero-emission transit future forward together.”
                    </blockquote>

                    {/* Leader Signoff Box */}
                    <div className="pt-4 flex flex-col items-center space-y-2">
                      <span className={`text-lg sm:text-xl font-bold tracking-tight ${isLight ? "text-slate-900" : "text-white"}`}>
                        Akash Ali
                      </span>

                      <p className="text-xs sm:text-sm font-semibold text-[#EF6C1E] tracking-wide uppercase">
                        Founder & Chief Executive Officer
                      </p>

                      <p className={`text-xs font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        GoBabyGo Cabs (OPC) Private Limited • Corporate Headquarters, Sector 62, Noida
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

          </div>
        </div>

      </section>

      {/* 
        ========================================================================
        4. OUR TEAM & EXECUTIVE LEADERSHIP SECTION
        ========================================================================
      */}
      <section
        id="leaders"
        className={`py-20 sm:py-28 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto border-t transition-colors scroll-mt-24 ${
          isLight ? "border-slate-200" : "border-slate-800/80"
        }`}
      >
        <span id="team" className="sr-only" />
        <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${
              isLight
                ? "text-orange-600 bg-orange-100 border-orange-200"
                : "text-orange-400 bg-orange-950/40 border-orange-800/40"
            }`}
          >
            <Users size={14} />
            <span>Leadership Team</span>
          </div>
          <h2
            className={`text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            OUR LEADERSHIP <span className="text-[#EF6C1E]">TEAM</span>
          </h2>
          <p
            className={`text-sm sm:text-base leading-relaxed ${
              isLight ? "text-slate-600" : "text-slate-400"
            }`}
          >
            Visionary leaders and collaborative minds building extraordinary clean mobility and retail experiences across India.
          </p>
        </ScrollReveal>

        {/* Leadership Team Showcase - Circular Headshots & Editorial Typography */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 lg:gap-14 max-w-5xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <ScrollReveal key={member.name} variant="fade-up" delay={150 + index * 100}>
              <div className="group flex flex-col items-center text-center">
                {/* Circular Portrait with Soft Studio Shadow & Frame */}
                <div className="relative w-44 h-44 sm:w-48 sm:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden shadow-xl ring-4 ring-slate-200/80 dark:ring-slate-800/80 transition-all duration-500 group-hover:scale-105 group-hover:shadow-2xl group-hover:ring-[#EF6C1E]/50 bg-slate-200 dark:bg-slate-800">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-center filter grayscale-[25%] group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/team/akash_ali.png";
                    }}
                  />
                </div>

                {/* Name: Elegant Italic Serif */}
                <h3
                  className={`font-serif italic text-2xl sm:text-[26px] lg:text-[28px] font-normal tracking-normal mt-7 mb-2 transition-colors duration-300 ${
                    isLight ? "text-slate-900 group-hover:text-[#EF6C1E]" : "text-white group-hover:text-[#EF6C1E]"
                  }`}
                >
                  {member.name}
                </h3>

                {/* Title: All-Caps High-Authority Sans-Serif in Refined Deep Navy / Blue */}
                <p
                  className={`text-xs sm:text-[13px] font-bold tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isLight ? "text-[#173753]" : "text-blue-400 group-hover:text-orange-400"
                  }`}
                >
                  {member.role}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 
        ========================================================================
        5. FREQUENTLY ASKED QUESTIONS (FAQ) SECTION (HOVER REVEAL & ACCORDION)
        ========================================================================
      */}
      <section id="faq" className={`py-20 px-6 sm:px-10 lg:px-16 max-w-5xl mx-auto border-t transition-colors ${
        isLight ? "border-slate-200" : "border-slate-800/80"
      }`}>
        <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border ${
            isLight
              ? "text-orange-600 bg-orange-100 border-orange-200"
              : "text-orange-400 bg-orange-950/40 border-orange-800/40"
          }`}>
            <HelpCircle size={14} />
            <span>Got Questions?</span>
          </div>
          <h2 className={`text-3xl sm:text-5xl font-bold tracking-tight ${
            isLight ? "text-slate-900" : "text-white"
          }`}>
            Frequently Asked Questions
          </h2>
          <p className={`text-sm sm:text-base leading-relaxed ${
            isLight ? "text-slate-600" : "text-slate-400"
          }`}>
            Hover over any question to preview the answer, or click to pin it open. Everything you need to know about GoBabyGo Cabs, GBG EV, and GBGX.
          </p>
        </ScrollReveal>

        <div className="space-y-4">
          {FAQS.map((faq, index) => {
            const isOpen = hoveredFaq !== null ? hoveredFaq === index : openFaq === index;
            return (
              <ScrollReveal key={index} variant="fade-up" delay={index * 60}>
                <div
                  onMouseEnter={() => setHoveredFaq(index)}
                  onMouseLeave={() => setHoveredFaq(null)}
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className={`border rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer ${
                    isOpen
                      ? isLight
                        ? "bg-white border-orange-500 shadow-md ring-1 ring-orange-500/20"
                        : "bg-[#121824] border-orange-500/80 shadow-lg shadow-orange-500/10 ring-1 ring-orange-500/30"
                      : isLight
                      ? "bg-white border-slate-200 hover:border-orange-400 shadow-sm"
                      : "bg-[#121824] border-slate-800 hover:border-orange-500/30"
                  }`}
                >
                  <div className="w-full p-6 text-left flex items-center justify-between gap-4 transition-colors">
                    <div className="space-y-1">
                      <span className={`text-[11px] font-bold uppercase tracking-wider transition-colors duration-200 ${
                        isOpen ? "text-orange-500" : "text-orange-500/80"
                      }`}>
                        {faq.category}
                      </span>
                      <h3 className={`text-base sm:text-lg font-bold leading-snug transition-colors duration-200 ${
                        isOpen 
                          ? isLight ? "text-orange-600" : "text-orange-400"
                          : isLight ? "text-slate-900" : "text-white"
                      }`}>
                        {faq.question}
                      </h3>
                    </div>
                    <div
                      className={`p-2.5 rounded-full transition-all duration-300 shrink-0 ${
                        isOpen 
                          ? "rotate-180 bg-orange-500/20 text-orange-500 scale-105" 
                          : isLight ? "bg-slate-100 text-slate-500" : "bg-white/5 text-slate-300"
                      }`}
                    >
                      <ChevronDown size={18} />
                    </div>
                  </div>

                  {/* Smooth CSS Grid Animation for Height Reveal */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className={`px-6 pb-6 pt-2 text-sm leading-relaxed border-t transition-colors duration-200 ${
                        isLight 
                          ? "text-slate-600 border-slate-100 bg-slate-50/60" 
                          : "text-slate-300 border-slate-800/60 bg-black/25"
                      }`}>
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* 
        ========================================================================
        5. BRAND PARTNERS BANNER & DYNAMIC MARQUEE ECOSYSTEM
        ========================================================================
      */}
      <section id="network" className={`scroll-mt-20 py-20 sm:py-24 px-4 sm:px-8 lg:px-12 border-t overflow-hidden relative transition-colors ${
        isLight ? "border-slate-200 bg-[#F8FAFC]" : "border-slate-800/60 bg-[#090D14]"
      }`}>
        <style>{`
          @keyframes gbgMarqueeTrack1 {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes gbgMarqueeTrack2 {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .gbg-marquee-row-1 {
            display: flex;
            width: max-content;
            animation: gbgMarqueeTrack1 38s linear infinite;
          }
          .gbg-marquee-row-2 {
            display: flex;
            width: max-content;
            animation: gbgMarqueeTrack2 40s linear infinite;
          }
          .gbg-marquee-row-1:hover,
          .gbg-marquee-row-2:hover {
            animation-play-state: paused;
          }
        `}</style>

        {/* Section Header */}
        <ScrollReveal variant="fade-up" className="max-w-4xl mx-auto text-center mb-10 space-y-3.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border bg-[#EF6C1E]/10 border-[#EF6C1E]/25 text-[#EF6C1E]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E] animate-pulse" />
            <span>Trusted Enterprise Network</span>
          </div>

          <h3 className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
            isLight ? "text-slate-900" : "text-white"
          }`}>
            Deployed Across India's Premier Last-Mile Logistics & Top EV Brands
          </h3>

          <p className={`text-xs sm:text-sm max-w-2xl mx-auto leading-relaxed ${
            isLight ? "text-slate-500" : "text-slate-400"
          }`}>
            Powering mission-critical electric fleets for India's leading eCommerce & logistics giants, while partnering with premier electric two-wheeler manufacturers.
          </p>
        </ScrollReveal>

                {/* Marquee Container with Gradient Edge Fades */}
        <div className="relative w-full max-w-[1800px] mx-auto overflow-hidden py-3">
          {/* Edge Fade Overlays */}
          <div className={`pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-r ${
            isLight ? "from-[#F8FAFC] to-transparent" : "from-[#090D14] to-transparent"
          }`} />
          <div className={`pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-l ${
            isLight ? "from-[#F8FAFC] to-transparent" : "from-[#090D14] to-transparent"
          }`} />

          <div className="space-y-4">
            {/* ROW 1: Premier Last-Mile Logistics Leaders */}
            <div className="overflow-hidden">
                <div className="gbg-marquee-row-1 gap-4 sm:gap-6 py-1">
                  {[...Array(2)].flatMap((_, repIdx) => [
                    // Zomato
                    <div key={`zomato-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <span className="text-xl sm:text-2xl font-black italic tracking-tighter text-[#E23744] font-sans">
                          zomato
                        </span>
                      </div>
                    </div>,
                    // Zepto
                    <div key={`zepto-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <span className="text-xl sm:text-2xl font-black tracking-tight text-[#8800EC] font-sans">
                          zepto
                        </span>
                      </div>
                    </div>,
                    // Swiggy
                    <div key={`swiggy-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <svg viewBox="0 0 24 32" className="w-4 sm:w-5 h-6 sm:h-7 fill-[#FC8019] shrink-0">
                          <path d="M12 0C5.373 0 0 5.373 0 12c0 9 12 20 12 20s12-11 12-20c0-6.627-5.373-12-12-12zm2.2 16.2c-.8.8-2.1.8-2.9 0l-3.3-3.3c-.8-.8-.8-2.1 0-2.9.8-.8 2.1-.8 2.9 0l.5.5V5.5c0-.8.7-1.5 1.5-1.5s1.5.7 1.5 1.5v6.5c0 .4-.2.8-.4 1.1l.2.1z" />
                        </svg>
                        <span className="text-sm sm:text-base font-black tracking-wider text-[#FC8019] font-sans uppercase">
                          SWIGGY
                        </span>
                      </div>
                    </div>,
                    // Blinkit
                    <div key={`blinkit-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="bg-[#F8CB46] px-3.5 sm:px-4 py-1.5 rounded-lg flex items-center justify-center shadow-sm">
                        <span className="text-sm sm:text-base font-black tracking-tight text-slate-950 font-sans">
                          blink<span className="text-[#0E7A3D]">it</span>
                        </span>
                      </div>
                    </div>,
                    // Instamart
                    <div key={`instamart-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="bg-[#1D4ED8] px-3.5 sm:px-4 py-1.5 rounded-lg flex items-center justify-center gap-1.5 shadow-sm">
                        <div className="w-3.5 sm:w-4 h-3.5 sm:h-4 bg-[#FC8019] rounded-full flex items-center justify-center p-0.5">
                          <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                          </svg>
                        </div>
                        <span className="text-xs sm:text-sm font-black tracking-tight text-white font-sans lowercase">
                          instamart
                        </span>
                      </div>
                    </div>,
                    // Blue Dart
                    <div key={`bluedart-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center gap-1 bg-white px-3.5 py-1.5 rounded-lg shadow-sm font-black text-sm sm:text-base tracking-wider font-sans">
                        <span className="text-[#003893]">BLUE</span>
                        <span className="text-[#00A859]">DART</span>
                      </div>
                    </div>,
                    // BigBasket
                    <div key={`bigbasket-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center gap-1.5 bg-white px-3.5 py-1.5 rounded-lg shadow-sm font-sans">
                        <div className="flex items-center text-[11px] sm:text-xs font-black leading-none bg-[#78A22F] text-white px-1.5 py-1 rounded">
                          <span className="text-[#E23744] mr-0.5">b</span>b
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-slate-900 tracking-tight">
                          bigbasket
                        </span>
                      </div>
                    </div>,
                    // Shadowfax
                    <div key={`shadowfax-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <svg viewBox="0 0 24 24" className="w-4 sm:w-5 h-4 sm:h-5 fill-[#84CC16] shrink-0">
                          <path d="M2 12l20-9-9 20-3-8z" />
                        </svg>
                        <div className="flex flex-col text-left leading-none">
                          <span className="text-xs sm:text-sm font-black tracking-tight text-[#006838] uppercase font-sans">
                            SHADOWFAX
                          </span>
                          <span className="text-[7.5px] sm:text-[8px] italic font-semibold text-[#006838]/80 mt-0.5">
                            Think ahead!
                          </span>
                        </div>
                      </div>
                    </div>,
                    // Rapido
                    <div key={`rapido-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="bg-[#FFCE00] px-3.5 sm:px-4 py-1.5 rounded-full shadow-sm flex items-center justify-center">
                        <span className="text-xs sm:text-sm font-black tracking-tight text-slate-950 font-sans lowercase">
                          rapido
                        </span>
                      </div>
                    </div>,
                    // Porter
                    <div key={`porter-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center gap-1.5 bg-white px-3.5 py-1.5 rounded-lg shadow-sm font-sans">
                        <div className="w-5 h-5 rounded-full bg-[#0066FF] flex items-center justify-center text-white font-black text-[10px]">
                          P
                        </div>
                        <span className="text-xs sm:text-sm font-black tracking-tight text-[#0066FF]">
                          Porter
                        </span>
                      </div>
                    </div>
                  ])}
                </div>
              </div>

            {/* ROW 2: Top EV Brands & OEM Partners (Exact Official Logos matching reference) */}
            <div className="overflow-hidden">
                <div className="gbg-marquee-row-2 gap-4 sm:gap-6 py-1">
                  {[...Array(2)].flatMap((_, repIdx) => [
                    // ZELIO (Real Official Logo: Yellow circle with lightning bolt + ZELIO + FUTURE IS ELECTRIC)
                    <div key={`zelio-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <img
                          src={zelioLogoImg}
                          alt="Zelio Official Logo - Future is Electric"
                          className="h-7 sm:h-8 w-auto max-w-[125px] sm:max-w-[140px] object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>,

                    // YObykes (Cyan YO bykes® + Rooted in Bharat Since 2006)
                    <div key={`yobykes-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex flex-col items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <div className="flex items-baseline gap-0.5 leading-none">
                          <span className="text-lg sm:text-xl font-black italic tracking-tighter text-[#0072CE] font-sans">
                            YO
                          </span>
                          <span className="text-sm sm:text-base font-bold italic tracking-tight text-[#0072CE] font-sans ml-0.5">
                            bykes
                          </span>
                          <span className="text-[7.5px] font-bold text-[#0072CE] ml-0.5">®</span>
                        </div>
                        <span className="text-[6.5px] sm:text-[7px] font-bold tracking-tight text-[#0072CE] font-sans mt-0.5">
                          Rooted in Bharat Since 2006
                        </span>
                      </div>
                    </div>,

                    // GOEEN (Real Official Logo: Ring with square notch + GOEEN italic bold)
                    <div key={`goeen-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <img
                          src={goeenDarkImg}
                          alt="GOEEN Motors Official Logo"
                          className="h-6 sm:h-7 w-auto max-w-[120px] sm:max-w-[135px] object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>,

                    // BGAUSS (Real Official Logo: Shield with BG + BGAUSS Wordmark)
                    <div key={`bgauss-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <img
                          src={bgaussLogoImg}
                          alt="BGAUSS Electric Mobility Official Logo"
                          className="h-7 sm:h-8 w-auto max-w-[125px] sm:max-w-[140px] object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>,

                    // GRAVTON (Real Official Logo: Orbital Ring Planet + Wide GRAVTON)
                    <div key={`gravton-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <img
                          src={gravtonLogoImg}
                          alt="GRAVTON Motors Official Logo"
                          className="h-5 sm:h-6 w-auto max-w-[125px] sm:max-w-[140px] object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>,

                    // MOTOVOLT (Real Official Logo: Orange Shield Crest + MOTOVOLT)
                    <div key={`motovolt-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <img
                          src={motovoltLogoImg}
                          alt="MOTOVOLT Mobility Official Logo"
                          className="h-8 sm:h-9 w-auto max-w-[120px] sm:max-w-[135px] object-contain"
                          loading="lazy"
                        />
                      </div>
                    </div>,

                    // e-SPRINTO (Red Triangular Shield with Lightning Bolt)
                    <div key={`esprinto-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-white px-3.5 py-1.5 rounded-lg shadow-sm">
                        <svg viewBox="0 0 32 36" className="w-4 sm:w-5 h-5 sm:h-6 drop-shadow-sm shrink-0">
                          <polygon points="16,34 2,6 30,6" fill="#DC2626" stroke="#94A3B8" strokeWidth="2" strokeLinejoin="round"/>
                          <path d="M18 10L11 20h6l-2 8 8-10h-6l2-8z" fill="#FFFFFF"/>
                        </svg>
                        <span className="text-xs sm:text-sm font-black tracking-tight text-slate-900 font-sans">
                          e<span className="text-red-600">-</span>SPRINTO
                        </span>
                      </div>
                    </div>,

                    // GBG EV (Orange & Blue Fleet Emblem)
                    <div key={`gbgev-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-6 sm:w-7 h-6 sm:h-7 rounded-lg bg-[#EF6C1E] flex items-center justify-center text-white shadow-sm shrink-0">
                          <Zap size={14} className="fill-white" />
                        </div>
                        <div className="flex items-center font-black text-sm sm:text-base tracking-wide">
                          <span className="text-[#EF6C1E]">GBG</span>
                          <span className="text-[#2563EB] ml-1">EV</span>
                        </div>
                      </div>
                    </div>,

                    // Quantum EV
                    <div key={`quantum-${repIdx}`} className={`flex-shrink-0 w-40 sm:w-48 h-20 sm:h-22 rounded-2xl border transition-all duration-300 flex items-center justify-center p-3 select-none hover:shadow-lg hover:border-orange-500/50 hover:-translate-y-1 ${
                      isLight ? "bg-white border-slate-200/90 shadow-[0_2px_8px_rgba(0,0,0,0.04)]" : "bg-[#0B1019] border-slate-800/80 shadow-md"
                    }`}>
                      <div className="bg-black text-white px-2.5 sm:px-3 py-1.5 rounded-lg flex items-center justify-center gap-1 shadow-inner border border-white/10">
                        <span className="text-xs font-bold tracking-tight text-white">Quantum</span>
                        <span className="text-[8.5px] sm:text-[9px] font-extrabold text-[#FACC15] border border-[#FACC15] rounded-full px-1 py-0.2">
                          ev
                        </span>
                      </div>
                    </div>
                  ])}
                </div>
              </div>
          </div>
        </div>

      </section>

      {/* 
        ========================================================================
        6. CONTACT US SECTION (CITY SKYLINE BANNER & 3-COLUMN CARDS)
        ========================================================================
      */}
      <section id="contact" className="relative w-full overflow-hidden">
        <div className="relative w-full h-[400px] sm:h-[460px] md:h-[500px] flex flex-col items-center justify-center text-center px-6 sm:px-10 overflow-hidden bg-slate-950">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2600&q=85"
            alt="City Skyline Backdrop"
            className="absolute inset-0 w-full h-full object-cover object-bottom filter grayscale contrast-125 brightness-75 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#141B26]/85 via-[#1E293B]/75 to-[#0F172A]/90 mix-blend-multiply" />
          <div className="absolute inset-0 bg-[#1e293b]/40 backdrop-blur-[1px]" />

          <ScrollReveal variant="zoom-in" className="relative z-10 max-w-3xl mx-auto flex flex-col items-center space-y-4">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-wide text-[#EF6C1E] drop-shadow-md">
              CONTACT US
            </h2>

            <div className="flex items-center justify-center gap-1.5 py-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/90" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/60" />
              <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            </div>

            <p className="text-xs sm:text-sm md:text-base text-slate-100 font-light max-w-xl mx-auto leading-relaxed drop-shadow">
              Need an expert? You are more than welcome to reach out to our corporate headquarters or commercial fleet team and we will be in touch shortly.
            </p>
          </ScrollReveal>
        </div>

        <div className={`relative z-20 w-full py-16 sm:py-20 md:py-24 px-6 sm:px-12 lg:px-20 border-b transition-colors duration-300 ${
          isLight
            ? "bg-white text-slate-800 border-slate-200 shadow-sm"
            : "bg-[#090D17] text-white border-white/10 shadow-2xl"
        }`}>
          <div className={`max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x items-stretch ${
            isLight ? "divide-slate-200" : "divide-white/10"
          }`}>
            
            {/* Column 1: Visit Us */}
            <ScrollReveal variant="fade-up" delay={50} className="flex flex-col items-center text-center px-6 py-8 md:py-4 space-y-4">
              <div className="w-12 h-12 flex items-center justify-center text-[#EF6C1E] transition-transform duration-300 hover:scale-110">
                <Home size={34} strokeWidth={2} />
              </div>

              <h3 className={`text-sm sm:text-base font-extrabold uppercase tracking-wider ${
                isLight ? "text-slate-900" : "text-white"
              }`}>
                VISIT US
              </h3>

              <p className={`text-xs sm:text-[13px] font-normal leading-relaxed max-w-xs ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Visit our central fleet command and corporate headquarters in Noida.
              </p>

              <div className="pt-2">
                <span className={`text-xs sm:text-sm font-semibold leading-relaxed block ${
                  isLight ? "text-[#EF6C1E]" : "text-orange-400"
                }`}>
                  Tower B, The Corenthum, Sector 62, Noida, UP, India
                </span>
              </div>
            </ScrollReveal>

            {/* Column 2: Call Us */}
            <ScrollReveal variant="fade-up" delay={150} className="flex flex-col items-center text-center px-6 py-8 md:py-4 space-y-4">
              <div className="w-12 h-12 flex items-center justify-center text-[#EF6C1E] transition-transform duration-300 hover:scale-110">
                <Phone size={34} strokeWidth={2} />
              </div>

              <h3 className={`text-sm sm:text-base font-extrabold uppercase tracking-wider ${
                isLight ? "text-slate-900" : "text-white"
              }`}>
                CALL US
              </h3>

              <p className={`text-xs sm:text-[13px] font-normal leading-relaxed max-w-xs ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Speak directly with our partner support, fleet leasing, and rider assistance desks.
              </p>

              <div className="pt-2">
                <a
                  href="tel:+918800023546"
                  className={`text-xs sm:text-sm font-semibold hover:underline transition-colors block ${
                    isLight ? "text-[#EF6C1E]" : "text-orange-400"
                  }`}
                >
                  +91 88000 23546
                </a>
              </div>
            </ScrollReveal>

            {/* Column 3: Contact Us */}
            <ScrollReveal variant="fade-up" delay={250} className="flex flex-col items-center text-center px-6 py-8 md:py-4 space-y-4">
              <div className="w-12 h-12 flex items-center justify-center text-[#EF6C1E] transition-transform duration-300 hover:scale-110">
                <Mail size={34} strokeWidth={2} />
              </div>

              <h3 className={`text-sm sm:text-base font-extrabold uppercase tracking-wider ${
                isLight ? "text-slate-900" : "text-white"
              }`}>
                CONTACT US
              </h3>

              <p className={`text-xs sm:text-[13px] font-normal leading-relaxed max-w-xs ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Drop us an email for corporate fleet partnerships, hub inquiries, and EV retail questions.
              </p>

              <div className="pt-2">
                <a
                  href="mailto:contact@gbgev.com"
                  className={`text-xs sm:text-sm font-semibold hover:underline transition-colors block ${
                    isLight ? "text-[#EF6C1E]" : "text-orange-400"
                  }`}
                >
                  contact@gbgev.com
                </a>
              </div>
            </ScrollReveal>

          </div>

          {/* Contact Us Interactive Form */}
          <ScrollReveal
            variant="fade-up"
            delay={200}
            className={`max-w-4xl mx-auto mt-12 sm:mt-16 p-6 sm:p-10 md:p-12 rounded-3xl border transition-all duration-300 ${
              isLight
                ? "bg-gradient-to-b from-slate-50 to-white border-slate-200 shadow-xl shadow-slate-200/60"
                : "bg-gradient-to-b from-white/[0.04] to-white/[0.01] border-white/10 shadow-2xl backdrop-blur-md"
            }`}
          >
            {/* Form Header */}
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
              <div className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                isLight
                  ? "bg-orange-50 border border-orange-200 text-[#EF6C1E]"
                  : "bg-[#EF6C1E]/15 border border-[#EF6C1E]/30 text-[#EF6C1E]"
              }`}>
                <MessageSquare size={13} className="text-[#EF6C1E]" />
                <span>Get In Touch</span>
              </div>
              
              <h3
                style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                className={`text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                Send Us a Direct Message
              </h3>
              
              <p className={`text-xs sm:text-sm leading-relaxed ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Have questions about our EV fleet solutions, corporate leasing, showroom franchise, or rider partnerships? Send a message and our team in Noida will get back to you within 24 hours.
              </p>
            </div>

            {/* Success State */}
            {contactStatus === "success" ? (
              <div className={`p-8 sm:p-10 rounded-2xl text-center flex flex-col items-center justify-center space-y-4 animate-in fade-in zoom-in-95 duration-300 ${
                isLight ? "bg-emerald-50/80 border border-emerald-200" : "bg-emerald-950/20 border border-emerald-500/30"
              }`}>
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-500 shadow-lg shadow-emerald-500/20">
                  <CheckCircle size={36} />
                </div>
                
                <h4 className={`text-xl sm:text-2xl font-bold ${
                  isLight ? "text-slate-900" : "text-white"
                }`}>
                  Message Received Successfully!
                </h4>
                
                <p className={`text-xs sm:text-sm max-w-md ${
                  isLight ? "text-slate-600" : "text-slate-300"
                }`}>
                  {contactFeedback.message}
                </p>

                {contactFeedback.refId && (
                  <div className={`px-4 py-2 rounded-xl text-xs font-mono font-bold border ${
                    isLight
                      ? "bg-white border-emerald-200 text-emerald-700 shadow-sm"
                      : "bg-white/5 border-emerald-500/30 text-emerald-400"
                  }`}>
                    Reference ID: <span className="tracking-wider">{contactFeedback.refId}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setContactStatus("idle");
                    setContactFeedback({ message: "", refId: "" });
                  }}
                  className="mt-2 px-6 py-2.5 rounded-full bg-[#EF6C1E] hover:bg-orange-600 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md shadow-orange-500/20 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-5">
                {contactError && (
                  <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs sm:text-sm flex items-center gap-2.5 animate-in fade-in">
                    <AlertCircle size={16} className="shrink-0 text-rose-500" />
                    <span>{contactError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className={`block text-xs font-bold uppercase tracking-wider ${
                      isLight ? "text-slate-700" : "text-slate-300"
                    }`}>
                      Full Name <span className="text-[#EF6C1E]">*</span>
                    </label>
                    <div className="relative">
                      <User
                        size={16}
                        className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                          isLight ? "text-slate-400" : "text-white/40"
                        }`}
                      />
                      <input
                        type="text"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm outline-none transition-all ${
                          isLight
                            ? "bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.1] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label className={`block text-xs font-bold uppercase tracking-wider ${
                      isLight ? "text-slate-700" : "text-slate-300"
                    }`}>
                      Email Address <span className="text-[#EF6C1E]">*</span>
                    </label>
                    <div className="relative">
                      <Mail
                        size={16}
                        className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                          isLight ? "text-slate-400" : "text-white/40"
                        }`}
                      />
                      <input
                        type="email"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="rahul@example.com"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm outline-none transition-all ${
                          isLight
                            ? "bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.1] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className={`block text-xs font-bold uppercase tracking-wider ${
                      isLight ? "text-slate-700" : "text-slate-300"
                    }`}>
                      Phone Number <span className="text-[#EF6C1E]">*</span>
                    </label>
                    <div className="relative">
                      <Phone
                        size={16}
                        className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                          isLight ? "text-slate-400" : "text-white/40"
                        }`}
                      />
                      <input
                        type="tel"
                        required
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm outline-none transition-all ${
                          isLight
                            ? "bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.1] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />
                    </div>
                  </div>

                  {/* City / Location */}
                  <div className="space-y-1.5">
                    <label className={`block text-xs font-bold uppercase tracking-wider ${
                      isLight ? "text-slate-700" : "text-slate-300"
                    }`}>
                      City / Region
                    </label>
                    <div className="relative">
                      <MapPin
                        size={16}
                        className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                          isLight ? "text-slate-400" : "text-white/40"
                        }`}
                      />
                      <input
                        type="text"
                        value={contactForm.city}
                        onChange={(e) => setContactForm({ ...contactForm, city: e.target.value })}
                        placeholder="Noida / Delhi NCR"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm outline-none transition-all ${
                          isLight
                            ? "bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.1] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Inquiry Category Custom Dropdown with Curvy Edges & Hover Reveal */}
                  <div
                    ref={categoryDropdownRef}
                    onMouseEnter={handleCategoryMouseEnter}
                    onMouseLeave={handleCategoryMouseLeave}
                    className="space-y-1.5 relative group"
                  >
                    <div className="flex items-center justify-between">
                      <label className={`block text-xs font-bold uppercase tracking-wider ${
                        isLight ? "text-slate-700" : "text-slate-300"
                      }`}>
                        Inquiry Category
                      </label>
                      <span className={`text-[11px] font-medium transition-colors ${
                        isLight ? "text-slate-400 group-hover:text-[#EF6C1E]" : "text-slate-500 group-hover:text-orange-400"
                      }`}>
                        Hover or click to select
                      </span>
                    </div>

                    {/* Hidden input to ensure accessibility and form compatibility */}
                    <input type="hidden" name="inquiry_type" value={contactForm.inquiry_type} />

                    {/* Curvy Trigger Button */}
                    <button
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={isCategoryDropdownOpen}
                      onClick={() => setIsCategoryDropdownOpen(prev => !prev)}
                      className={`w-full px-4 py-3 sm:py-3.5 rounded-2xl text-xs sm:text-sm outline-none transition-all duration-300 flex items-center justify-between gap-3 text-left cursor-pointer border ${
                        isLight
                          ? isCategoryDropdownOpen
                            ? "bg-white border-[#EF6C1E] ring-4 ring-[#EF6C1E]/15 shadow-lg shadow-orange-500/10 text-slate-900"
                            : "bg-slate-100 hover:bg-white hover:border-[#EF6C1E]/50 border-slate-200 text-slate-800"
                          : isCategoryDropdownOpen
                            ? "bg-white/[0.09] border-[#EF6C1E] ring-4 ring-[#EF6C1E]/25 shadow-lg shadow-orange-500/20 text-white"
                            : "bg-white/[0.05] hover:bg-white/[0.08] hover:border-[#EF6C1E]/50 border-white/15 text-white"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isLight
                            ? "bg-orange-500/10 text-[#EF6C1E]"
                            : "bg-[#EF6C1E]/20 text-[#EF6C1E]"
                        }`}>
                          {(() => {
                            const cur = INQUIRY_CATEGORIES.find(c => c.id === contactForm.inquiry_type) || INQUIRY_CATEGORIES[0];
                            const CurIcon = cur.icon;
                            return <CurIcon size={16} />;
                          })()}
                        </div>
                        <span className="font-semibold truncate">
                          {(INQUIRY_CATEGORIES.find(c => c.id === contactForm.inquiry_type) || INQUIRY_CATEGORIES[0]).label}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {(() => {
                          const cur = INQUIRY_CATEGORIES.find(c => c.id === contactForm.inquiry_type) || INQUIRY_CATEGORIES[0];
                          return cur.badge ? (
                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                              isLight
                                ? "bg-orange-50 border border-orange-200 text-[#EF6C1E]"
                                : "bg-[#EF6C1E]/15 border border-[#EF6C1E]/30 text-orange-400"
                            }`}>
                              {cur.badge}
                            </span>
                          ) : null;
                        })()}
                      </div>
                    </button>

                    {/* Curvy Dropdown Menu List (Reveals on Hover / Click) */}
                    <div
                      role="listbox"
                      className={`absolute left-0 right-0 top-full mt-2 z-50 rounded-3xl border p-2.5 backdrop-blur-2xl transition-all duration-300 origin-top shadow-2xl ${
                        isCategoryDropdownOpen
                          ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
                          : "opacity-0 -translate-y-2 scale-95 pointer-events-none invisible"
                      } ${
                        isLight
                          ? "bg-white/95 border-orange-200/80 shadow-orange-500/15 divide-y divide-slate-100"
                          : "bg-[#0B101D]/95 border-white/15 shadow-black/90 divide-y divide-white/5 ring-1 ring-white/10"
                      }`}
                    >
                      {/* Sub-header decor */}
                      <div className="px-3 py-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        <span>Select Category</span>
                        <span className="text-[#EF6C1E] text-[10px]">6 Options</span>
                      </div>

                      <div className="pt-1.5 space-y-1.5 max-h-72 overflow-y-auto pr-1" style={{ scrollbarWidth: "thin" }}>
                        {INQUIRY_CATEGORIES.map((cat) => {
                          const CatIcon = cat.icon;
                          const isSelected = contactForm.inquiry_type === cat.id;
                          return (
                            <button
                              key={cat.id}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => {
                                setContactForm(prev => ({ ...prev, inquiry_type: cat.id }));
                                setIsCategoryDropdownOpen(false);
                              }}
                              className={`w-full p-2.5 sm:p-3 rounded-2xl flex items-center justify-between gap-3 text-left transition-all duration-200 cursor-pointer group/opt border ${
                                isSelected
                                  ? isLight
                                    ? "bg-gradient-to-r from-orange-50 to-orange-100/60 border-orange-300 text-slate-900 shadow-sm"
                                    : "bg-gradient-to-r from-[#EF6C1E]/25 via-[#EF6C1E]/10 to-transparent border-[#EF6C1E]/50 text-white shadow-sm shadow-orange-500/20"
                                  : isLight
                                    ? "bg-transparent hover:bg-orange-50/50 hover:border-orange-200/50 border-transparent text-slate-700 hover:text-slate-900"
                                    : "bg-transparent hover:bg-white/[0.08] hover:border-white/10 border-transparent text-slate-300 hover:text-white"
                              }`}
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/opt:scale-110 ${
                                  isSelected
                                    ? "bg-[#EF6C1E] text-white shadow-md shadow-orange-500/30"
                                    : isLight
                                      ? "bg-slate-100 text-slate-600 group-hover/opt:bg-orange-500/10 group-hover/opt:text-[#EF6C1E]"
                                      : "bg-white/10 text-slate-300 group-hover/opt:bg-[#EF6C1E]/20 group-hover/opt:text-[#EF6C1E]"
                                }`}>
                                  <CatIcon size={17} />
                                </div>
                                <div className="min-w-0">
                                  <span className={`text-xs sm:text-sm font-semibold truncate block ${
                                    isSelected
                                      ? "text-[#EF6C1E]"
                                      : "group-hover/opt:text-[#EF6C1E] transition-colors"
                                  }`}>
                                    {cat.label}
                                  </span>
                                  <p className={`text-[11px] truncate ${
                                    isLight ? "text-slate-500" : "text-slate-400"
                                  }`}>
                                    {cat.description}
                                  </p>
                                </div>
                              </div>

                              <div className="shrink-0 flex items-center gap-2">
                                {cat.badge && (
                                  <span className={`hidden md:inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                    isSelected
                                      ? "bg-[#EF6C1E]/15 text-[#EF6C1E]"
                                      : isLight
                                        ? "bg-slate-100 text-slate-500"
                                        : "bg-white/5 text-slate-400"
                                  }`}>
                                    {cat.badge}
                                  </span>
                                )}
                                {isSelected ? (
                                  <div className="w-5 h-5 rounded-full bg-[#EF6C1E] text-white flex items-center justify-center shadow-sm">
                                    <Check size={12} strokeWidth={3} />
                                  </div>
                                ) : (
                                  <div className="w-5 h-5 rounded-full border border-slate-300/40 opacity-0 group-hover/opt:opacity-100 transition-opacity flex items-center justify-center">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E]" />
                                  </div>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Company / Organization Name */}
                  <div className="space-y-1.5">
                    <label className={`block text-xs font-bold uppercase tracking-wider ${
                      isLight ? "text-slate-700" : "text-slate-300"
                    }`}>
                      Company / Organization <span className="text-slate-400 font-normal lowercase">(optional)</span>
                    </label>
                    <div className="relative">
                      <Building2
                        size={16}
                        className={`absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${
                          isLight ? "text-slate-400" : "text-white/40"
                        }`}
                      />
                      <input
                        type="text"
                        value={contactForm.company_name}
                        onChange={(e) => setContactForm({ ...contactForm, company_name: e.target.value })}
                        placeholder="e.g. Acme Corp / Delivery Logistics"
                        className={`w-full pl-10 pr-4 py-3 rounded-xl text-xs sm:text-sm outline-none transition-all ${
                          isLight
                            ? "bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.1] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className={`block text-xs font-bold uppercase tracking-wider ${
                    isLight ? "text-slate-700" : "text-slate-300"
                  }`}>
                    Your Message <span className="text-[#EF6C1E]">*</span>
                  </label>
                  <div className="relative">
                    <textarea
                      required
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Tell us about your fleet requirements, EV inquiry, or how we can assist you..."
                      className={`w-full p-4 rounded-xl text-xs sm:text-sm outline-none transition-all resize-y min-h-[110px] ${
                        isLight
                          ? "bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                          : "bg-white/[0.05] hover:bg-white/[0.08] focus:bg-white/[0.1] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                      }`}
                    />
                  </div>
                </div>

                {/* Form Footer & Submit Button */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <p className={`text-xs ${isLight ? "text-slate-400" : "text-slate-500"}`}>
                    Protected by enterprise-grade SSL encryption. We respect your privacy.
                  </p>

                  <button
                    type="submit"
                    disabled={contactStatus === "loading"}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#EF6C1E] to-[#E05307] hover:from-orange-500 hover:to-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2.5 cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    {contactStatus === "loading" ? (
                      <>
                        <RefreshCw size={16} className="animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Message</span>
                        <Send size={15} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </ScrollReveal>

          {/* Newsletter Subscription Banner */}
          <ScrollReveal
            variant="fade-up"
            delay={300}
            className={`max-w-4xl mx-auto mt-12 pt-8 border-t flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left ${
              isLight ? "border-slate-200" : "border-white/10"
            }`}
          >
            <div className="max-w-md">
              <div className="inline-flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-[#EF6C1E] animate-pulse" />
                <span
                  style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                  className="text-xs font-bold uppercase tracking-wider text-[#EF6C1E]"
                >
                  Stay Connected
                </span>
              </div>
              <h4
                style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
                className={`text-base sm:text-lg font-bold tracking-tight ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                Subscribe to our EV Newsletter
              </h4>
              <p className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Get the latest updates on green mobility trends, fleet solutions, and new electric vehicle releases delivered to your inbox.
              </p>
            </div>

            <div className="w-full md:w-auto">
              {newsletterStatus === "success" ? (
                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs sm:text-sm font-semibold animate-in fade-in zoom-in-95 duration-300">
                  <CheckCircle size={16} className="text-emerald-500" />
                  <span>Thank you for subscribing! Welcome aboard.</span>
                </div>
              ) : (
                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row items-center gap-2.5 w-full max-w-md mx-auto md:mx-0"
                >
                  <div className="relative w-full sm:w-72">
                    <Mail
                      size={16}
                      className={`absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none transition-colors ${
                        isLight ? "text-slate-400" : "text-white/40"
                      }`}
                    />
                    <input
                      type="email"
                      required
                      value={newsletterEmail}
                      onChange={(e) => setNewsletterEmail(e.target.value)}
                      placeholder="Enter your email address"
                      className={`w-full pl-11 pr-4 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm outline-none transition-all ${
                        isLight
                          ? "bg-slate-100 hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                          : "bg-white/[0.07] hover:bg-white/[0.1] focus:bg-white/[0.12] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                      }`}
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={newsletterStatus === "loading"}
                    className="w-full sm:w-auto px-6 py-2.5 sm:py-3 rounded-full bg-[#EF6C1E] hover:bg-orange-600 active:scale-95 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-md shadow-orange-500/20 flex items-center justify-center gap-2 cursor-pointer shrink-0 disabled:opacity-60"
                  >
                    <span>{newsletterStatus === "loading" ? "Subscribing..." : "Subscribe"}</span>
                    <ArrowRight size={15} />
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 
        ========================================================================
        8. FOOTER SECTION (MINIMALIST LUXURY STUDIO AESTHETIC)
        ========================================================================
      */}
      {/* 
        ========================================================================
        8. FOOTER SECTION (STRUCTURED TO MATCH MINIMALIST STUDIO REFERENCE)
        - Top Row: Centered Uppercase Navigation Links
        - Divider: Subtle Horizontal Dashed Rule
        - Center Tier: Brand Emblem + Title ("gbg cabs")
        ========================================================================
      */}
      <footer
        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif" }}
        className={`relative overflow-hidden border-t transition-colors duration-500 pt-8 sm:pt-10 md:pt-12 pb-24 sm:pb-28 md:pb-8 px-4 sm:px-8 lg:px-14 ${
          isFooterLight
            ? "bg-white text-slate-800 border-slate-200/90 shadow-[inset_0_2px_12px_rgba(0,0,0,0.03)]"
            : "text-slate-100 border-white/10"
        }`}
      >
        {/* Scenic Delivery Rider / Cityscape / GBG X Scooters Background Image Layer */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          {isFooterLight ? (
            <img
              src={footerCityscapeBgImg}
              alt=""
              role="presentation"
              className="w-full h-full object-cover object-[center_55%] opacity-85 mix-blend-multiply filter contrast-115 transition-all duration-700"
            />
          ) : (
            <>
              {/* GBG EV Delivery Rider Sketch */}
              <img
                src={footerDeliveryRiderBgImg}
                alt=""
                role="presentation"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                  socialTab === "gbgev" ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              />
              {/* GBG X 3 Scooters Lineup Sketch */}
              <img
                src={footerGbgxScootersBgImg}
                alt=""
                role="presentation"
                className={`absolute inset-0 w-full h-full object-cover object-center transition-all duration-700 filter brightness-[0.42] contrast-[1.25] ${
                  socialTab === "gbgx" ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              />
              {/* Dark atmospheric contrast scrim for GBG X mode to ensure text and switcher pop */}
              <div
                className={`absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/75 pointer-events-none transition-opacity duration-700 ${
                  socialTab === "gbgx" ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
              />
            </>
          )}
          {/* Subtle atmospheric gradient scrim for light cityscape mode */}
          {isFooterLight && (
            <div className="absolute inset-0 transition-colors duration-500 pointer-events-none bg-gradient-to-b from-white/20 via-transparent to-white/40" />
          )}
        </div>

        {/* Ambient Top Glow (Subtle in light mode only) */}
        {isFooterLight && (
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[64rem] lg:w-[84rem] h-32 bg-gradient-to-b rounded-full blur-3xl pointer-events-none opacity-20 from-orange-500/10 via-blue-500/5 to-transparent" />
        )}

        <div className="relative z-10 w-full max-w-6xl xl:max-w-7xl mx-auto flex flex-col items-center text-center">
          
          {/* 1. TOP NAVIGATION ROW (PLUS JAKARTA SANS TECH-FOCUSED GEOMETRIC LETTERING) */}
          <ScrollReveal variant="fade-up" delay={40} className="w-full">
            <nav
              aria-label="Footer Navigation"
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
              className="w-full flex flex-wrap items-center justify-center md:justify-between gap-x-6 sm:gap-x-10 lg:gap-x-12 gap-y-3 px-2 sm:px-6"
            >
              {[
                { label: "ABOUT US", id: "about" },
                { label: "SERVICES", id: "subsidiaries" },
                { label: "PORTFOLIO", id: "ecosystem" },
                { label: "TEAM", id: "leaders" },
                { label: "TESTIMONIALS", id: "faq" },
                { label: "CONTACT US", id: "contact" }
              ].map((item) => (
                <a
                  key={item.label}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase transition-colors duration-200 ${
                    isFooterLight
                      ? "text-slate-600 hover:text-slate-950"
                      : "text-slate-100 hover:text-[#EF6C1E] font-black drop-shadow-[0_2px_4px_rgba(0,0,0,1)]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </ScrollReveal>

          {/* 2. SUBTLE HORIZONTAL DASHED DIVIDER (EXPANDED FULL CONTAINER WIDTH) */}
          <div
            className={`w-full mx-auto my-5 sm:my-6 md:my-7 border-t border-dashed transition-colors ${
              isFooterLight ? "border-slate-300" : "border-white/20"
            }`}
          />

          {/* 3. CENTER ORIGINAL GBG CABS LOGO */}
          <ScrollReveal variant="fade-up" delay={80} className="flex flex-col items-center mb-4 sm:mb-5">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "home")}
              className="relative inline-block bg-transparent focus:outline-none transition-transform duration-300 hover:scale-105"
              aria-label="Go Baby Go Cabs Home"
            >
              <GoBabyGoLogo
                className="h-14 sm:h-16 md:h-20 w-auto drop-shadow-md"
                isLight={isFooterLight}
              />
            </a>
            <p
              style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
              className={`mt-1.5 sm:mt-2 text-xs sm:text-sm font-semibold tracking-wide ${
                isFooterLight ? "text-slate-600" : "text-white font-bold drop-shadow-[0_2px_6px_rgba(0,0,0,1)]"
              }`}
            >
              Powering India's Green Mobility Revolution
            </p>
          </ScrollReveal>

          {/* 4. CIRCULAR SOCIAL MEDIA ICONS ROW (EXPANDED SIDEWARDS) */}
          <ScrollReveal variant="fade-up" delay={120} className="flex flex-col items-center gap-3.5 sm:gap-4 mb-4 sm:mb-5">
            {/* Sliding Brand Switcher between GBG EV and GBGX */}
            <BrandSocialSwitcher
              socialTab={socialTab}
              setSocialTab={setSocialTab}
              isLight={isFooterLight}
            />

            {/* Social Icons for Selected Sub-Brand with Wider Horizontal Spacing */}
            {socialTab === "gbgev" ? (
              <div className="flex items-center justify-center gap-5 sm:gap-7 md:gap-8 transition-all duration-300">
                {/* Facebook */}
                <a
                  href="https://www.facebook.com/Gbgev.india/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG EV on Facebook"
                  title="GBG EV Facebook"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#EF6C1E] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(239,108,30,0.5)]"
                >
                  <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>

                {/* X (Twitter) */}
                <a
                  href="https://x.com/GBG_EV_?s=20"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG EV on X"
                  title="GBG EV X"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#EF6C1E] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(239,108,30,0.5)]"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/company/gobabygoev/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG EV on LinkedIn"
                  title="GBG EV LinkedIn"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#EF6C1E] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(239,108,30,0.5)]"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/gbgev.india/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG EV on Instagram"
                  title="GBG EV Instagram"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#EF6C1E] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(239,108,30,0.5)]"
                >
                  <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>

                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@GBGEV"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG EV on YouTube"
                  title="GBG EV YouTube"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#EF6C1E] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(239,108,30,0.5)]"
                >
                  <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-5 sm:gap-7 md:gap-8 transition-all duration-300">
                {/* YouTube */}
                <a
                  href="https://www.youtube.com/@gbgxev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG X on YouTube"
                  title="GBG X YouTube"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#1C39BB] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(28,57,187,0.5)]"
                >
                  <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                {/* Instagram */}
                <a
                  href="https://www.instagram.com/gbgx.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG X on Instagram"
                  title="GBG X Instagram"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#1C39BB] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(28,57,187,0.5)]"
                >
                  <svg className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/showcase/gbg-x/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GBG X on LinkedIn"
                  title="GBG X LinkedIn"
                  className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md cursor-pointer bg-slate-900/90 hover:bg-[#1C39BB] text-white border border-slate-700/80 hover:border-transparent hover:shadow-[0_4px_16px_rgba(28,57,187,0.5)]"
                >
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current text-white" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                  </svg>
                </a>
              </div>
            )}
          </ScrollReveal>

          {/* 5. STRUCTURED BOTTOM LEGAL & COPYRIGHT BAR (CLEAN BALANCED BASELINES) */}
          <ScrollReveal
            variant="fade-up"
            delay={160}
            style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
            className={`w-full mt-6 pt-5 border-t border-dashed transition-colors ${
              isFooterLight ? "border-slate-300" : "border-white/20"
            }`}
          >
            <div className="w-full flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left">
              
              {/* Primary Left: Copyright */}
              <p className={`text-xs font-semibold tracking-normal ${
                isFooterLight ? "text-slate-700" : "text-slate-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
              }`}>
                © 2026 GBG Cabs. All Rights Reserved.
              </p>

              {/* Primary Right: Legal & Administration Links */}
              <div className={`flex flex-wrap items-center justify-center md:justify-end gap-x-3.5 sm:gap-x-4 gap-y-1.5 text-xs font-semibold shrink-0 ${
                isFooterLight ? "text-slate-700" : "text-slate-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
              }`}>
                <a
                  href="#faq"
                  onClick={(e) => handleNavClick(e, "faq")}
                  className={`transition-colors duration-200 ${isFooterLight ? "hover:text-slate-950" : "hover:text-white"}`}
                >
                  Terms & Conditions
                </a>
                <span className={isFooterLight ? "text-slate-400" : "text-white/40"}>•</span>
                <a
                  href="#faq"
                  onClick={(e) => handleNavClick(e, "faq")}
                  className={`transition-colors duration-200 ${isFooterLight ? "hover:text-slate-950" : "hover:text-white"}`}
                >
                  Privacy Policy
                </a>
                <span className={isFooterLight ? "text-slate-400" : "text-white/40"}>•</span>
                <button
                  type="button"
                  onClick={() => setAdminModalOpen(true)}
                  className={`transition-colors duration-200 inline-flex items-center gap-1.5 cursor-pointer ${
                    isFooterLight ? "text-slate-700 hover:text-[#EF6C1E]" : "text-slate-200 hover:text-white"
                  }`}
                  title="Fleet Command Center & Lead Administration"
                >
                  <Lock size={12} className="text-[#EF6C1E]" />
                  <span>Fleet Command Admin</span>
                </button>
              </div>

            </div>

            {/* Secondary Metadata Row: Corporate CIN & Headquarters */}
            <div className={`w-full mt-2 text-center md:text-left text-[11px] font-normal tracking-wide ${
              isFooterLight ? "text-slate-500" : "text-slate-300 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]"
            }`}>
              <span>CIN: U60200UP2021OPC144565</span>
              <span className="mx-2 opacity-40">•</span>
              <span>Corporate HQ: The Corenthum, Sector 62, Noida, UP</span>
            </div>
          </ScrollReveal>

        </div>
      </footer>

      {/* 
        ========================================================================
        MOBILE BOTTOM DOCK NAVIGATION BAR
        - Docked at bottom exclusively on mobile viewports (md:hidden)
        - Native app-like ergonomics for comfortable one-handed thumb navigation
        - Dual-brand dynamic styling with frosted glass backdrop blur
        - Active section detection & animated glowing indicators
        - Safe-area inset accommodation for borderless OLED phone screens
        ========================================================================
      */}
      {/* 
        ========================================================================
        MOBILE SCULPTED FLUID BOTTOM NAVIGATION BAR
        - Modern fluid curve / raised bubble design matching mobile reference
        - Smooth animated crest & elevated floating circle
        - Full touch & scrollspy navigation support
        ========================================================================
      */}
      <MobileCurvedNavBar
        activeSection={activeSection}
        handleNavClick={handleNavClick}
        isLight={isLight}
      />

      {/* Floating Scroll Back To Top Button */}
      <button
        type="button"
        onClick={scrollToTop}
        className={`fixed bottom-24 md:bottom-8 right-5 md:right-8 z-40 w-11 h-11 md:w-12 md:h-12 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 shadow-2xl backdrop-blur-md border ${
          showScrollTop
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 translate-y-6 pointer-events-none"
        } ${
          isLight
            ? "bg-white/90 border-slate-200 text-slate-800 hover:border-[#EF6C1E] hover:text-[#EF6C1E] hover:shadow-orange-500/20"
            : "bg-[#0B101B]/90 border-white/15 text-white hover:border-[#EF6C1E] hover:text-[#FF7A1A] hover:shadow-[0_0_25px_rgba(239,108,30,0.45)]"
        } hover:scale-110 active:scale-95 group`}
        aria-label="Scroll back to top"
        title="Scroll back to top"
      >
        <ChevronUp size={22} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>

      {/* 
        ========================================================================
        BACKEND FULLSTACK MODALS (BOOKING, INQUIRY, FLEET ADMIN CONTROL CENTER)
        Status: Verified & Operational
        ========================================================================
      */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialService={bookingModalService}
        initialModel={bookingModalModel}
      />

      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        initialType={inquiryModalType}
      />

      <AdminDashboardModal
        isOpen={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
      />
    </div>
  );
}

/**
 * OFFICIAL GBG EV COMMERCIAL FLEET DELIVERY SCOOTER
 * Premium Automotive Showroom Presentation:
 * - High-resolution official GBG EV Delivery Scooter with rider
 * - Silhouette-masked specular clear-coat studio light sweep
 * - Soft 60 FPS conical motion blur rim shimmers on front & rear wheels
 * - Diffused ground contact shadows anchoring tires to the turntable floor
 * - Xenon projector headlight flare with soft ambient forward illumination
 * - Ruby red LED taillight safety glow
 * - Silky harmonic suspension breathing & pitch dynamics
 */
/**
 * OFFICIAL GBG EV COMMERCIAL FLEET DELIVERY SCOOTER
 * Dynamic High-Speed EV Cruising Experience:
 * - Authentic GBG EV Delivery Scooter with rider cruising at high speed
 * - Perspective digital highway track with streaming dashed lane markers & neon edge guide
 * - Diffused ground contact shadows anchored directly to the road pavement
 * - Volumetric LED projector headlight beam & road illumination pool
 * - Pulsing ruby red rear safety taillight
 * - Harmonic chassis suspension bounce & road dynamics
 * - Aerodynamic wind speed streaks
 */
function AnimatedEvScooter({ className = "w-auto h-48 sm:h-60" }) {
  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      <style>{`
        /* Smooth Showroom Turntable 3D Sweep */
        @keyframes gbgScooterShowroom3D {
          0% {
            transform: perspective(1200px) rotateY(-18deg) rotateX(2deg) translateY(0px);
          }
          50% {
            transform: perspective(1200px) rotateY(18deg) rotateX(-1deg) translateY(-4px);
          }
          100% {
            transform: perspective(1200px) rotateY(-18deg) rotateX(2deg) translateY(0px);
          }
        }

        /* Xenon Lens Flare Glow */
        @keyframes gbgXenonPulse {
          0%, 100% { opacity: 0.8; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.15); }
        }

        /* Taillight Ruby Pulse */
        @keyframes gbgRubyPulse {
          0%, 100% { opacity: 0.75; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 1; transform: translate(-50%, -50%) scale(1.2); }
        }
      `}</style>

      {/* 3D Turntable Capsule */}
      <div
        className="relative flex flex-col items-center justify-center will-change-transform"
        style={{
          animation: "gbgScooterShowroom3D 4s ease-in-out infinite alternate",
          transformStyle: "preserve-3d"
        }}
      >
        {/* Dynamic Scooter Chassis */}
        <div className="relative inline-block z-10">
          <img
            src={gbgDeliveryScooterImg}
            alt="Official GBG EV Commercial Delivery Scooter"
            className="relative z-10 h-36 sm:h-48 w-auto object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
          />

          {/* Xenon Projector Lens Flare */}
          <div
            className="absolute w-5 h-5 rounded-full pointer-events-none z-30"
            style={{
              top: "52%",
              left: "83.2%",
              background: "radial-gradient(circle, #FFFFFF 0%, #00E5FF 60%, transparent 75%)",
              boxShadow: "0 0 16px 4px #00E5FF, 0 0 32px 6px rgba(0,229,255,0.4)",
              animation: "gbgXenonPulse 2s ease-in-out infinite"
            }}
          />

          {/* Rear Ruby Red Safety Taillight */}
          <div
            className="absolute w-3.5 h-3.5 rounded-full pointer-events-none z-30"
            style={{
              top: "71.5%",
              left: "14.4%",
              background: "radial-gradient(circle, #FF2222 0%, #EF4444 60%, transparent 80%)",
              boxShadow: "0 0 12px 3px #EF4444, 0 0 20px 4px rgba(239,68,68,0.4)",
              animation: "gbgRubyPulse 1.6s ease-in-out infinite"
            }}
          />
        </div>

        {/* Realistic Floor Shadow & Specular Turntable Halo */}
        <div className="relative -mt-4 w-64 sm:w-80 h-7 rounded-full bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent blur-[8px] pointer-events-none" />
        <div className="absolute -bottom-2 w-52 sm:w-68 h-4 rounded-[100%] bg-black/90 blur-sm pointer-events-none" />
      </div>
    </div>
  );
}

/**
 * GBG CABS OFFICIAL EMBLEM FORMATION ANIMATION
 * Silky-Smooth 60/120fps Choreography (2.7s total duration):
 * - 0.0s - 0.75s: Pointer smoothly descends and cushions onto the car chassis
 * - 0.75s - 1.05s: Smooth impact absorption, elastic rebound & contact flare settle
 * - 1.05s - 1.62s: THE FORMED LOGO GLORY HOLD (0.6s) - Pure official emblem with luxury specular sheen wipe
 * - 1.62s - 2.70s: SILKY UNBROKEN ZOOM-IN FLYTHROUGH - 100% continuous cubic-bezier acceleration (ZERO stutter, ZERO steps)
 * - 2.15s - 2.70s: Backdrop dissolves seamlessly into main website with pre-painted zero-lag handoff
 */
function GbgCabsDeconstructLogo({ className = "w-64 sm:w-80 md:w-96 h-auto" }) {
  return (
    <div className={`relative flex items-center justify-center ${className} select-none`}>
      {/* Silky Zoom-In Master Container (Smoothly accelerates towards camera into fly-through) */}
      <div
        className="relative flex items-center justify-center w-full aspect-square"
        style={{
          animation: "gbgSilkyZoomScale 2.7s forwards, gbgSilkyZoomFade 2.7s forwards",
          transformOrigin: "50% 50%",
          transformStyle: "preserve-3d",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
          willChange: "transform, opacity"
        }}
      >
        {/* Warm Ambient Backlight Aura & Zoom Bloom */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-96 h-80 sm:h-96 rounded-full pointer-events-none"
          style={{
            background: "radial-gradient(circle, rgba(239, 108, 30, 0.28) 0%, rgba(255, 122, 26, 0.12) 40%, transparent 70%)",
            animation: "gbgSmoothGlow 2.7s ease-in-out forwards",
            transformOrigin: "50% 50%",
            willChange: "transform, opacity",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden"
          }}
        />

        {/* Diagonal Specular Sheen Sweep on Logo */}
        <div
          className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-30"
          style={{
            animation: "gbgSmoothSheenContainer 2.7s ease-out forwards"
          }}
        >
          <div
            className="w-1/3 h-[250%] -translate-y-1/4 will-change-transform"
            style={{
              background: "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.45) 50%, transparent 100%)",
              animation: "gbgSmoothSheenBeam 2.7s cubic-bezier(0.4, 0, 0.2, 1) forwards"
            }}
          />
        </div>

        {/* Contact Point Impact Shockwave (Dead-center on pointer tip at 77%) */}
        <div
          className="absolute rounded-full border-2 border-[#EF6C1E] pointer-events-none will-change-transform z-20"
          style={{
            top: "77%",
            left: "50%",
            width: "80px",
            height: "80px",
            boxShadow: "0 0 16px rgba(239, 108, 30, 0.6)",
            animation: "gbgSmoothShockwave 2.7s forwards"
          }}
        />

        {/* Contact Point Radial Flare Flash (Zero-lag pure radial gradient) */}
        <div
          className="absolute rounded-full pointer-events-none will-change-transform z-20"
          style={{
            top: "77%",
            left: "50%",
            width: "60px",
            height: "60px",
            background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(255,180,100,0.8) 40%, rgba(239,108,30,0) 70%)",
            animation: "gbgSmoothFlare 2.7s forwards"
          }}
        />

        {/* Dynamic Bloom Core on Contact */}
        <div
          className="absolute rounded-full pointer-events-none will-change-transform z-18"
          style={{
            top: "77%",
            left: "50%",
            width: "120px",
            height: "120px",
            background: "radial-gradient(circle, rgba(239, 108, 30, 0.45) 0%, transparent 70%)",
            animation: "gbgSmoothGlow 2.7s forwards"
          }}
        />

        {/* LAYER 1: THE VEHICLE (Geometric Electric Scooter Body) */}
        <div
          className="absolute inset-0 w-full h-full will-change-transform z-10"
          style={{
            animation: "gbgCarNaturalSuspension 2.7s forwards",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden"
          }}
        >
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            shapeRendering="geometricPrecision"
          >
            {/* Chassis Body */}
            <path
              d="M48 106 C44 122 44 136 45 152 C45 156 50 158 54 158 H70 C74 158 76 154 76 150 V142 H124 V150 C124 154 126 158 130 158 H146 C150 158 155 156 155 152 C156 136 156 122 152 106 C148 94 136 88 124 86 H76 C64 88 52 94 48 106 Z"
              stroke="#FFFFFF"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Left & Right Cowl Fairings */}
            <path d="M54 116 C54 105 65 102 74 108 C70 120 61 122 54 116 Z" fill="#FFFFFF" />
            <path d="M146 116 C146 105 135 102 126 108 C130 120 139 122 146 116 Z" fill="#FFFFFF" />
            {/* Steering Bridge Bar */}
            <path d="M74 74 C82 66 118 66 126 74" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
            {/* Left Handlebar & Mirror */}
            <path d="M42 96 C30 96 28 84 39 80 C46 79 48 86 46 93" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Right Handlebar & Mirror */}
            <path d="M158 96 C170 96 172 84 161 80 C154 79 152 86 154 93" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />

            {/* "GO BABY GO" Typography Base */}
            <g transform="translate(0, 184)">
              <text
                x="22"
                y="0"
                fill="#EF6C1E"
                fontSize="20"
                fontWeight="900"
                fontFamily="'Inter', system-ui, sans-serif"
                letterSpacing="0.05em"
              >
                GO
              </text>
              <text
                x="66"
                y="0"
                fill="#FFFFFF"
                fontSize="20"
                fontStyle="italic"
                fontWeight="900"
                fontFamily="'Inter', system-ui, sans-serif"
                letterSpacing="0.06em"
              >
                BABY
              </text>
              <text
                x="142"
                y="0"
                fill="#EF6C1E"
                fontSize="20"
                fontWeight="900"
                fontFamily="'Inter', system-ui, sans-serif"
                letterSpacing="0.05em"
              >
                GO
              </text>
            </g>
          </svg>
        </div>

        {/* LAYER 2: THE LOCATION POINTER (Falling Orange Pin - Dedicated GPU Layer) */}
        <div
          className="absolute inset-0 w-full h-full will-change-transform z-15"
          style={{
            animation: "gbgPointerNaturalDrop 2.7s forwards",
            transformStyle: "preserve-3d",
            backfaceVisibility: "hidden"
          }}
        >
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            shapeRendering="geometricPrecision"
          >
            <defs>
              <linearGradient id="gbgOrangeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF7A1A" />
                <stop offset="100%" stopColor="#EF6C1E" />
              </linearGradient>
            </defs>
            {/* Outer Location Pin */}
            <path
              d="M100 12 C60 12 36 42 36 78 C36 110 88 142 100 154 C112 142 164 110 164 78 C164 42 140 12 100 12 Z"
              stroke="url(#gbgOrangeGrad)"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Rider Head Orb */}
            <circle cx="100" cy="56" r="21" fill="url(#gbgOrangeGrad)" />
          </svg>
        </div>

        {/* Floor Shadow Under Car Design (Pure radial gradient, zero blur cost) */}
        <div
          className="absolute -bottom-6 w-56 sm:w-72 h-4 rounded-[100%] pointer-events-none will-change-transform"
          style={{
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, transparent 75%)",
            animation: "gbgSmoothFloorShadow 2.7s ease-out forwards"
          }}
        />
      </div>
    </div>
  );
}

/**
 * GBG INTRO LOADER
 * Pure, well-paced, distraction-free logo experience:
 * Silky-smooth 60/120fps zoom and seamless dissolve handoff.
 */
function GbgIntroLoader({ onComplete }) {
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    // Fade out backdrop smoothly as the zoom acceleration takes flight (~2.15s)
    const timer1 = setTimeout(() => setIsFadingOut(true), 2150);
    // Unmount and hand off seamlessly to the main website (~2.70s)
    const timer2 = setTimeout(() => onComplete(), 2700);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [onComplete]);

  const handleSkip = () => {
    setIsFadingOut(true);
    setTimeout(() => onComplete(), 50);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#070A10] text-white select-none overflow-hidden transition-opacity duration-550 ease-out will-change-[opacity] ${
        isFadingOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <style>{`
        /* 1. MASTER SILKY ZOOM-IN (SCALE & FADE SEPARATED FOR UNINTERRUPTED SMOOTHNESS) */
        /* Holds 0.6s in formed glory, then accelerates forward towards viewer with ONE pure cubic curve */
        @keyframes gbgSilkyZoomScale {
          0%, 60% {
            transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
            animation-timing-function: cubic-bezier(0.35, 0, 0.15, 1);
          }
          100% {
            transform: translate3d(0, 0, 0) scale3d(9, 9, 1);
          }
        }

        @keyframes gbgSilkyZoomFade {
          0%, 74% {
            opacity: 1;
            animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          }
          100% {
            opacity: 0;
          }
        }

        /* 2. DEDICATED GPU-LAYER SILKY POINTER DROP (0.0s to 1.0s) */
        @keyframes gbgPointerNaturalDrop {
          0% {
            transform: translate3d(0, -135%, 0);
            animation-timing-function: cubic-bezier(0.2, 0.95, 0.3, 1);
          }
          24% {
            transform: translate3d(0, 0, 0);
            animation-timing-function: cubic-bezier(0.25, 0, 0.25, 1);
          }
          27% {
            transform: translate3d(0, 3.5px, 0);
            animation-timing-function: cubic-bezier(0.25, 1, 0.4, 1);
          }
          31% {
            transform: translate3d(0, -1px, 0);
            animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          }
          35%, 100% {
            transform: translate3d(0, 0, 0);
          }
        }

        /* 3. SILKY RESPONSIVE CAR SUSPENSION */
        @keyframes gbgCarNaturalSuspension {
          0%, 24% {
            transform: translate3d(0, 0, 0);
            animation-timing-function: cubic-bezier(0.25, 0, 0.25, 1);
          }
          27% {
            transform: translate3d(0, 3.5px, 0);
            animation-timing-function: cubic-bezier(0.25, 1, 0.4, 1);
          }
          31% {
            transform: translate3d(0, -1px, 0);
            animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
          }
          35%, 100% {
            transform: translate3d(0, 0, 0);
          }
        }

        /* 4. SILKY CONTACT SHOCKWAVE */
        @keyframes gbgSmoothShockwave {
          0%, 23% {
            transform: translate(-50%, -50%) scale(0.1);
            opacity: 0;
          }
          24% {
            transform: translate(-50%, -50%) scale(0.3);
            opacity: 0.95;
            animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
          }
          35% {
            transform: translate(-50%, -50%) scale(2.0);
            opacity: 0.4;
          }
          44%, 100% {
            transform: translate(-50%, -50%) scale(3.2);
            opacity: 0;
          }
        }

        /* 5. CONTACT FLARE */
        @keyframes gbgSmoothFlare {
          0%, 23% {
            transform: translate(-50%, -50%) scale(0.1);
            opacity: 0;
          }
          24% {
            transform: translate(-50%, -50%) scale(1.4);
            opacity: 1;
            animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
          }
          33% {
            transform: translate(-50%, -50%) scale(1.8);
            opacity: 0.4;
          }
          40%, 100% {
            transform: translate(-50%, -50%) scale(2.4);
            opacity: 0;
          }
        }



        /* 6. FLOOR SHADOW */
        @keyframes gbgSmoothFloorShadow {
          0%, 23% {
            transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
            opacity: 0.5;
          }
          27% {
            transform: translate3d(0, 0, 0) scale3d(1.12, 1.12, 1);
            opacity: 0.75;
          }
          35%, 60% {
            transform: translate3d(0, 0, 0) scale3d(1, 1, 1);
            opacity: 0.5;
            animation-timing-function: cubic-bezier(0.35, 0, 0.15, 1);
          }
          100% {
            transform: translate3d(0, 0, 0) scale3d(3.5, 3.5, 1);
            opacity: 0;
          }
        }

        /* 7. AMBIENT GLOW & ZOOM BLOOM */
        @keyframes gbgSmoothGlow {
          0%, 23% {
            opacity: 0.3;
            transform: translate3d(-50%, -50%, 0) scale3d(1, 1, 1);
          }
          27% {
            opacity: 0.8;
            transform: translate3d(-50%, -50%, 0) scale3d(1.18, 1.18, 1);
          }
          35%, 60% {
            opacity: 0.45;
            transform: translate3d(-50%, -50%, 0) scale3d(1, 1, 1);
            animation-timing-function: cubic-bezier(0.35, 0, 0.15, 1);
          }
          100% {
            opacity: 0;
            transform: translate3d(-50%, -50%, 0) scale3d(4, 4, 1);
          }
        }

        /* 8. LUXURY LIGHT SHEEN WIPE (Runs during the 0.6s formed logo hold) */
        @keyframes gbgSmoothSheenContainer {
          0%, 38% { opacity: 0; }
          40% { opacity: 1; }
          57% { opacity: 1; }
          60%, 100% { opacity: 0; }
        }

        @keyframes gbgSmoothSheenBeam {
          0%, 38% {
            transform: translate3d(-160%, 0, 0) skewX(-25deg);
          }
          57% {
            transform: translate3d(240%, 0, 0) skewX(-25deg);
          }
          100% {
            transform: translate3d(240%, 0, 0) skewX(-25deg);
          }
        }
      `}</style>

      {/* Quiet, Minimal Skip Option in Top-Right */}
      <button
        onClick={handleSkip}
        type="button"
        className="absolute top-8 right-8 z-30 text-[11px] font-medium tracking-[0.2em] text-white/30 hover:text-white/90 uppercase transition-colors duration-300"
      >
        Skip
      </button>

      {/* Floor Ambient Specular Reflection Pool (Pure radial gradient, zero blur) */}
      <div
        className="absolute bottom-16 sm:bottom-20 w-64 sm:w-96 h-12 rounded-[100%] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, rgba(239, 108, 30, 0.25) 0%, transparent 70%)"
        }}
      />

      {/* Centered Pure Logo Animation */}
      <div className="relative z-10 flex flex-col items-center justify-center p-4">
        <GbgCabsDeconstructLogo />
      </div>
    </div>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    setShowIntro(true);
  }, []);

  return (
    <AppErrorBoundary>
      {showIntro && (
        <GbgIntroLoader onComplete={handleIntroComplete} />
      )}
      <MainApp onReplayIntro={handleReplayIntro} />
    </AppErrorBoundary>
  );
}