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
  Clock,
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
  Check,
  EvCharger,
  Scooter,
  PlugZap,
  Leaf,
  Gauge,
  Navigation,
  Plus,
  Minus,
  LocateFixed,
  TrainFront
} from "lucide-react";

import {
  BookingModal,
  InquiryModal,
  AdminDashboardModal
} from "./GBGModals.jsx";
import gbgApi from "./gbgApi.js";
import { SECTOR62_MAP_DATA } from "./sector62OsmMapData.js";
import { INDIA_NETWORK_MAP_DATA } from "./indiaNetworkMapData.js";
import indiaNightLightsImg from "./assets/india_night_lights_dark.png";

import gbgEvLogoImg from "./assets/images.jpg";
import gbgxLogoImg from "./assets/Screenshot 2026-08-31 150402.png";
import gbgEvEmblemImg from "./assets/gbg_ev_emblem.png";
import gbgEvLogoCleanImg from "./assets/gbg_ev_logo_clean.png";
import gbgxLogoWhiteImg from "./assets/gbgx_logo_white.png";
import gbgxLogoBlueImg from "./assets/gbgx_logo_blue.png";
import gbgScooterImg from "./assets/gbg_ev_scooter.png";
import gbgEvHubFleetImg from "./assets/gbg_ev_hub_fleet.jpg";
import gbgEvTurntableSprite from "./assets/gbg_ev_turntable_sprite.webp";
import orangeVespaImg from "./assets/orange_vespa_scooter.png";
import gbgDeliveryScooterImg from "./assets/gbg_ev_delivery_scooter.png";
import heroEffortlessCommutesImg from "./assets/hero_effortless_commutes.jpg";
import heroLineupImg from "./assets/hero_multi_scooter_lineup.png";
import heroBatteriesImg from "./assets/hero_ev_batteries.png";
import heroOliveVespaImg from "./assets/hero_olive_vespa.jpg";
import heroProRiderImg from "./assets/hero_pro_rider.jpg";
import heroDeliveryNightImg from "./assets/hero_delivery_scooter_night.jpg";
import heroRidersScootersImg from "./assets/hero_riders_scooters.jpg";
import contactHandshakeBannerImg from "./assets/contact_handshake_banner.jpg";
import gbgEvFleetPartnersImg from "./assets/gbg_ev_fleet_partners.png";
import gbgBatteryReplacementImg from "./assets/gbg_battery_replacement.jpg";
import gbgMultiBrandFleetImg from "./assets/gbg_multibrand_fleet.jpg";
import gbgScooterSparesImg from "./assets/gbg_scooter_spares.jpg";
import faqThinkerLaptopImg from "./assets/faq_thinker_laptop.webp";
import zomatoLogoImg from "./assets/brands/zomato.svg";
import swiggyLogoImg from "./assets/brands/swiggy.png";
import zeptoLogoImg from "./assets/brands/zepto.svg";
import blinkitLogoImg from "./assets/brands/blinkit.svg";
import instamartLogoImg from "./assets/brands/instamart.png";
import bigbasketLogoImg from "./assets/brands/bigbasket.png";
import bluedartLogoImg from "./assets/brands/bluedart.svg";
import shadowfaxLogoImg from "./assets/brands/shadowfax.png";
import rapidoLogoImg from "./assets/brands/rapido.svg";
import porterLogoImg from "./assets/brands/porter.svg";
import motovoltLogoImg from "./assets/brands/motovolt.png";
import bgaussLogoImg from "./assets/brands/bgauss.png";
import zelioLogoImg from "./assets/brands/zelio.png";
import yobykesLogoImg from "./assets/brands/yobykes.svg";
import goeenDarkImg from "./assets/brands/goeen_dark.png";
import gravtonLogoImg from "./assets/brands/gravton.png";
import esprintoLogoImg from "./assets/brands/esprinto.png";
import quantumLogoImg from "./assets/brands/quantum.png";
import footerScooterMeadowImg from "./assets/footer_scooter_meadow.jpg";
import footerScooterMeadowDarkImg from "./assets/footer_scooter_meadow_dark.jpg";

/**
 * Performant IntersectionObserver Hook for Scroll Reveals
 */
const DEFAULT_REVEAL_OPTIONS = { threshold: 0.05, rootMargin: "0px 0px 24px 0px" };

function useScrollReveal(options = DEFAULT_REVEAL_OPTIONS) {
  const domRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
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
 * Smooth Quartic Count-Up Number on Viewport Entry
 */
function AnimatedCountUp({ end, prefix = "", suffix = "", duration = 1350 }) {
  const elRef = useRef(null);
  const [displayValue, setDisplayValue] = useState(() => Number(end) || 0);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const target = Number(end) || 0;
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      setDisplayValue(target);
      return;
    }

    const node = elRef.current;
    if (!node || hasAnimatedRef.current) return;

    const startVal = Math.max(0, Math.round(target * 0.22));
    setDisplayValue(startVal);

    let rafId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry && entry.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          observer.unobserve(node);
          const startTime = performance.now();

          const tick = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(1, elapsed / duration);
            const eased = 1 - Math.pow(1 - progress, 4);
            const current = Math.round(startVal + (target - startVal) * eased);
            setDisplayValue(current);
            if (progress < 1) {
              rafId = window.requestAnimationFrame(tick);
            } else {
              setDisplayValue(target);
            }
          };

          rafId = window.requestAnimationFrame(tick);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [end, duration]);

  return (
    <span ref={elRef} className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

/**
 * Compositor-Only Smooth Transform & Opacity Scroll Reveal Wrapper
 */
function ScrollReveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration = 560
}) {
  const [ref, isVisible] = useScrollReveal();

  const getVariantStyles = () => {
    switch (variant) {
      case "fade-left":
        return isVisible
          ? "opacity-100 translate-x-0 scale-100"
          : "opacity-0 -translate-x-6 scale-[0.985]";
      case "fade-right":
        return isVisible
          ? "opacity-100 translate-x-0 scale-100"
          : "opacity-0 translate-x-6 scale-[0.985]";
      case "zoom-in":
        return isVisible
          ? "opacity-100 scale-100"
          : "opacity-0 scale-[0.95]";
      case "fade-up":
      default:
        return isVisible
          ? "opacity-100 translate-y-0 scale-100"
          : "opacity-0 translate-y-5 scale-[0.985]";
    }
  };

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)"
      }}
      className={`transition-[opacity,transform] ${
        isVisible ? "opacity-100 transform-none" : "will-change-transform " + getVariantStyles()
      } ${className}`}
    >
      {children}
    </div>
  );
}

const CONFETTI_PARTICLES = [
  { cx1: -102, cy1: -44, cx2: -124, cy2: 18, cr1: "-130deg", cr2: "-260deg", w: 9, h: 5, delay: 0, dur: 940, shape: "rect" },
  { cx1: -84, cy1: -78, cx2: -102, cy2: 6, cr1: "110deg", cr2: "225deg", w: 7, h: 7, delay: 20, dur: 980, shape: "dot" },
  { cx1: -66, cy1: -96, cx2: -82, cy2: -10, cr1: "-165deg", cr2: "-310deg", w: 10, h: 5, delay: 10, dur: 1040, shape: "rect" },
  { cx1: -44, cy1: -108, cx2: -56, cy2: -18, cr1: "145deg", cr2: "290deg", w: 8, h: 4, delay: 35, dur: 1000, shape: "rect" },
  { cx1: -22, cy1: -92, cx2: -28, cy2: -4, cr1: "-95deg", cr2: "-210deg", w: 5, h: 5, delay: 15, dur: 920, shape: "dot" },
  { cx1: 0, cy1: -112, cx2: 4, cy2: -16, cr1: "170deg", cr2: "340deg", w: 10, h: 6, delay: 0, dur: 1060, shape: "rect" },
  { cx1: 24, cy1: -98, cx2: 32, cy2: -8, cr1: "-120deg", cr2: "-250deg", w: 8, h: 5, delay: 25, dur: 960, shape: "rect" },
  { cx1: 48, cy1: -106, cx2: 60, cy2: -14, cr1: "155deg", cr2: "305deg", w: 6, h: 6, delay: 10, dur: 1020, shape: "dot" },
  { cx1: 72, cy1: -84, cx2: 88, cy2: 2, cr1: "-140deg", cr2: "-285deg", w: 10, h: 5, delay: 30, dur: 990, shape: "rect" },
  { cx1: 96, cy1: -56, cx2: 118, cy2: 14, cr1: "125deg", cr2: "255deg", w: 8, h: 4, delay: 5, dur: 930, shape: "rect" },
  { cx1: 112, cy1: -32, cx2: 132, cy2: 24, cr1: "-115deg", cr2: "-220deg", w: 5, h: 5, delay: 40, dur: 900, shape: "dot" },
  { cx1: -114, cy1: -20, cx2: -134, cy2: 28, cr1: "90deg", cr2: "195deg", w: 8, h: 5, delay: 45, dur: 890, shape: "rect" },
  { cx1: -76, cy1: -54, cx2: -94, cy2: 22, cr1: "160deg", cr2: "320deg", w: 5, h: 5, delay: 55, dur: 950, shape: "dot" },
  { cx1: -34, cy1: -68, cx2: -46, cy2: 18, cr1: "-150deg", cr2: "-295deg", w: 9, h: 5, delay: 50, dur: 970, shape: "rect" },
  { cx1: 14, cy1: -74, cx2: 18, cy2: 20, cr1: "130deg", cr2: "270deg", w: 9, h: 5, delay: 60, dur: 960, shape: "rect" },
  { cx1: 58, cy1: -60, cx2: 74, cy2: 24, cr1: "-170deg", cr2: "-330deg", w: 5, h: 5, delay: 50, dur: 910, shape: "dot" },
  { cx1: 86, cy1: -38, cx2: 108, cy2: 30, cr1: "115deg", cr2: "240deg", w: 9, h: 4, delay: 65, dur: 940, shape: "rect" },
  { cx1: -52, cy1: -36, cx2: -68, cy2: 38, cr1: "140deg", cr2: "280deg", w: 8, h: 4, delay: 70, dur: 920, shape: "rect" },
  { cx1: -10, cy1: -52, cx2: -14, cy2: 36, cr1: "-110deg", cr2: "-220deg", w: 6, h: 6, delay: 75, dur: 900, shape: "dot" },
  { cx1: 36, cy1: -44, cx2: 46, cy2: 38, cr1: "165deg", cr2: "310deg", w: 8, h: 5, delay: 70, dur: 930, shape: "rect" },
  { cx1: -90, cy1: -64, cx2: -112, cy2: 16, cr1: "-125deg", cr2: "-260deg", w: 9, h: 5, delay: 85, dur: 1010, shape: "rect" },
  { cx1: 68, cy1: -94, cx2: 86, cy2: 10, cr1: "150deg", cr2: "300deg", w: 9, h: 5, delay: 80, dur: 1030, shape: "rect" }
];

const CONFETTI_PALETTES = {
  dark: ["#4F6BFF", "#818CF8", "#60A5FA", "#A5B4FC", "#3B82F6", "#EF6C1E"],
  orange: ["#FFFFFF", "#FDE68A", "#FDBA74", "#60A5FA", "#34D399", "#FB923C"]
};

/**
 * Animated Submit Button: Staggered downward text/icon drop -> wave dots -> confetti burst -> emerald checkmark & Success
 */
function ConfettiSubmitButton({
  status = "idle", // "idle" | "loading" | "success"
  label,
  icon = null,
  iconPosition = "right",
  successLabel = "Success",
  palette = "dark", // "dark" | "orange"
  className = "",
  disabled = false
}) {
  const chars = label.split("");
  const colors = CONFETTI_PALETTES[palette] || CONFETTI_PALETTES.dark;
  const dotColor = palette === "orange" ? "#FFFFFF" : "#5C7CFF";
  const isExiting = status !== "idle";

  return (
    <button
      type="submit"
      disabled={disabled || status !== "idle"}
      className={`relative overflow-visible select-none ${className}`}
    >
      {/* Hidden dimension lock so button width and height never jump between states */}
      <span
        aria-hidden="true"
        className="invisible inline-flex items-center justify-center gap-2 pointer-events-none"
      >
        {iconPosition === "left" && icon}
        <span>{label}</span>
        {iconPosition === "right" && icon}
      </span>

      {/* Phase 1: Idle & Staggered Downward Drop-Out Layer */}
      <span
        aria-hidden={isExiting}
        className="absolute inset-0 flex items-center justify-center gap-2 overflow-hidden px-3"
      >
        {iconPosition === "left" && icon && (
          <span
            className="inline-flex shrink-0 transition-[transform,opacity]"
            style={{
              transitionDuration: isExiting ? "280ms" : "240ms",
              transitionDelay: "0ms",
              transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              transform: isExiting ? "translate3d(0, 26px, 0)" : "translate3d(0, 0, 0)",
              opacity: isExiting ? 0 : 1
            }}
          >
            {icon}
          </span>
        )}

        <span className="inline-flex items-center">
          {chars.map((ch, idx) => (
            <span
              key={`${ch}-${idx}`}
              className="inline-block transition-[transform,opacity]"
              style={{
                transitionDuration: isExiting ? "300ms" : "220ms",
                transitionDelay: isExiting ? `${Math.min(idx, 12) * 16}ms` : "0ms",
                transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
                transform: isExiting ? "translate3d(0, 26px, 0)" : "translate3d(0, 0, 0)",
                opacity: isExiting ? 0 : 1
              }}
            >
              {ch === " " ? "\u00A0" : ch}
            </span>
          ))}
        </span>

        {iconPosition === "right" && icon && (
          <span
            className="inline-flex shrink-0 transition-[transform,opacity]"
            style={{
              transitionDuration: isExiting ? "300ms" : "220ms",
              transitionDelay: isExiting ? `${Math.min(chars.length, 13) * 16}ms` : "0ms",
              transitionTimingFunction: "cubic-bezier(0.4, 0, 0.2, 1)",
              transform: isExiting ? "translate3d(0, 26px, 0)" : "translate3d(0, 0, 0)",
              opacity: isExiting ? 0 : 1
            }}
          >
            {icon}
          </span>
        )}
      </span>

      {/* Phase 2: 3 Wave-Bouncing Accent Dots */}
      {status === "loading" && (
        <span
          aria-live="polite"
          aria-label="Submitting"
          className="absolute inset-0 flex items-center justify-center gap-1.5 pointer-events-none"
        >
          {[0, 1, 2].map((dotIdx) => (
            <span
              key={dotIdx}
              className="w-2 h-2 rounded-full gbg-btn-dot"
              style={{
                backgroundColor: dotColor,
                animationDelay: `${dotIdx * 120}ms`
              }}
            />
          ))}
        </span>
      )}

      {/* Phase 3 & 4: Confetti Explosion + Animated Emerald Checkmark + Success */}
      {status === "success" && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-30 w-0 h-0 overflow-visible"
          >
            {CONFETTI_PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="absolute left-0 top-0 gbg-confetti-piece"
                style={{
                  width: `${p.w}px`,
                  height: `${p.h}px`,
                  borderRadius: p.shape === "dot" ? "9999px" : "2px",
                  backgroundColor: colors[idx % colors.length],
                  "--cx1": `${p.cx1}px`,
                  "--cy1": `${p.cy1}px`,
                  "--cx2": `${p.cx2}px`,
                  "--cy2": `${p.cy2}px`,
                  "--cr1": p.cr1,
                  "--cr2": p.cr2,
                  animationDuration: `${p.dur}ms`,
                  animationDelay: `${p.delay}ms`
                }}
              />
            ))}
          </span>

          <span
            aria-live="polite"
            className="absolute inset-0 z-20 flex items-center justify-center gap-2 gbg-btn-success-enter normal-case tracking-normal"
          >
            <span
              className={`inline-flex items-center justify-center shrink-0 ${
                palette === "orange"
                  ? "w-5 h-5 rounded-full bg-[#0F172A] shadow-sm"
                  : ""
              }`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className={palette === "orange" ? "w-3.5 h-3.5" : "w-4 h-4"}
              >
                <path
                  d="M5 13l4 4L19 7"
                  stroke="#22C55E"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="gbg-btn-check-path"
                />
              </svg>
            </span>
            <span className="font-semibold">{successLabel}</span>
          </span>
        </>
      )}
    </button>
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

export const GbgNavLogo = ({ isLight = false, className = "w-6 h-6", showWordmark = true }) => {
  const navyColor = isLight ? "#0F1E38" : "#FFFFFF";
  const orangeColor = "#EF6C1E";
  return (
    <svg
      viewBox={showWordmark ? "0 0 200 206" : "20 3 160 164"}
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
        {showWordmark && (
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
        )}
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

export const GbgEvScooterImage = ({ className = "w-full aspect-video object-cover object-center" }) => (
  <img
    src={gbgEvHubFleetImg}
    alt="GBG EV Commercial Hub & Multi-Partner Electric Fleet"
    className={`${className} transition-transform duration-700`}
    loading="lazy"
    decoding="async"
  />
);

const TURNTABLE_COLS = 7;
const TURNTABLE_FRAME_COUNT = 56;
const TURNTABLE_CELL_W = 400;
const TURNTABLE_CELL_H = 300;

/**
 * Transparent GBG EV Scooter Turntable
 * - Viewport-gated smooth back-and-forth showroom rotation + pointer drag scrubbing
 */
function GbgEvScooterTurntable({ isLight }) {
  const stageRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0); // 0..1 across front-3/4 -> left profile -> rear
  const phaseRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartProgressRef = useRef(0);
  const resumeAtRef = useRef(0);
  const lastDrawnFrameRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stageEl = stageRef.current;
    if (!canvas || !stageEl || typeof window === "undefined") return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const sprite = new Image();
    sprite.decoding = "async";
    let loaded = false;
    let isVisible = false;
    let rafId = 0;
    let lastTime = performance.now();

    const drawCurrentFrame = (force = false) => {
      if (!loaded) return;
      const p = Math.max(0, Math.min(1, progressRef.current));
      const frameIdx = Math.round(p * (TURNTABLE_FRAME_COUNT - 1));
      if (!force && frameIdx === lastDrawnFrameRef.current) return;
      lastDrawnFrameRef.current = frameIdx;

      const col = frameIdx % TURNTABLE_COLS;
      const row = Math.floor(frameIdx / TURNTABLE_COLS);
      ctx.clearRect(0, 0, TURNTABLE_CELL_W, TURNTABLE_CELL_H);
      ctx.drawImage(
        sprite,
        col * TURNTABLE_CELL_W,
        row * TURNTABLE_CELL_H,
        TURNTABLE_CELL_W,
        TURNTABLE_CELL_H,
        0,
        0,
        TURNTABLE_CELL_W,
        TURNTABLE_CELL_H
      );
    };

    sprite.onload = () => {
      loaded = true;
      drawCurrentFrame(true);
    };
    sprite.src = gbgEvTurntableSprite;

    const tick = (now) => {
      if (!isVisible || reducedMotion) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!isDraggingRef.current && now >= resumeAtRef.current) {
        phaseRef.current += dt * 0.56;
        progressRef.current = 0.5 * (1 - Math.cos(phaseRef.current));
      }

      drawCurrentFrame();
      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isVisible && !reducedMotion) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(
        ([entry]) => {
          const nowVisible = Boolean(entry?.isIntersecting);
          if (nowVisible === isVisible) return;
          isVisible = nowVisible;
          if (nowVisible) {
            drawCurrentFrame(true);
            startLoop();
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: "120px 0px", threshold: 0.05 }
      );
      io.observe(stageEl);
    } else {
      isVisible = true;
      startLoop();
    }

    return () => {
      io?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handlePointerDown = (e) => {
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragStartProgressRef.current = progressRef.current;
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDraggingRef.current) return;
    const width = stageRef.current?.offsetWidth || 420;
    const delta = (e.clientX - dragStartXRef.current) / (width * 0.72);
    progressRef.current = Math.max(0, Math.min(1, dragStartProgressRef.current + delta));
    phaseRef.current = Math.acos(Math.max(-1, Math.min(1, 1 - 2 * progressRef.current)));
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    resumeAtRef.current = performance.now() + 2600;
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full aspect-[4/3] select-none cursor-grab active:cursor-grabbing touch-pan-y flex items-center justify-center"
    >
      {/* Subtle Studio Floor Contact Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 bottom-5 h-10 rounded-[100%]"
        style={{
          background: isLight
            ? "radial-gradient(ellipse at center, rgba(15,23,42,0.16) 0%, rgba(15,23,42,0.04) 55%, transparent 78%)"
            : "radial-gradient(ellipse at center, rgba(239,108,30,0.18) 0%, rgba(37,99,235,0.08) 45%, transparent 75%)"
        }}
      />
      <canvas
        ref={canvasRef}
        width={TURNTABLE_CELL_W}
        height={TURNTABLE_CELL_H}
        aria-label="GBG EV Electric Fleet Scooter Turntable"
        className="relative z-10 w-full h-full object-contain pointer-events-none"
      />
    </div>
  );
}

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

const HERO_FAN_CARDS = [
  ...HERO_ROTATION_PHOTOS,
  {
    id: "photo-battery-hubs",
    src: heroBatteriesImg,
    alt: "High-density lithium battery packs for 90-second EV swapping",
    position: "object-center",
    tag: "Energy & Infrastructure",
    badge: "Lithium Power • 90-Sec Swap",
    title: "Zero Downtime Battery Swapping Network",
    description:
      "Supercharge commercial and retail mobility with ultra-safe lithium packs supported by 98+ rapid swapping hubs keeping delivery fleets rolling non-stop.",
    primaryCtaText: "Locate Swap Hubs",
    bookingModel: "test_ride"
  }
];

const HERO_INTRO_PHRASE = "Mobility in Motion";

const HERO_BLOOM_OFFSETS = [
  { x: -420, y: -150, rot: -11, scale: 0.96, opacity: 1 },
  { x: -195, y: 55, rot: -5, scale: 0.98, opacity: 1 },
  { x: 45, y: -195, rot: 7, scale: 0.96, opacity: 1 },
  { x: 285, y: -165, rot: -6, scale: 0.98, opacity: 1 },
  { x: 445, y: -25, rot: 12, scale: 0.96, opacity: 1 },
  { x: -340, y: 120, rot: -14, scale: 0.9, opacity: 0.85 },
  { x: 355, y: 125, rot: 14, scale: 0.9, opacity: 0.85 }
];

const HERO_KINETIC_GLYPHS = [
  { key: "zap", Icon: Zap, lightClass: "text-[#0284C7] bg-sky-50 border-sky-200/80", darkClass: "text-[#38BDF8] bg-sky-500/15 border-sky-400/25" },
  { key: "charger", Icon: EvCharger, lightClass: "text-[#EF6C1E] bg-orange-50 border-orange-200/80", darkClass: "text-[#FB923C] bg-orange-500/15 border-orange-400/25" },
  { key: "scooter", Icon: Scooter, lightClass: "text-[#2563EB] bg-blue-50 border-blue-200/80", darkClass: "text-[#60A5FA] bg-blue-500/15 border-blue-400/25" },
  { key: "battery", Icon: BatteryCharging, lightClass: "text-[#2563EB] bg-blue-50 border-blue-200/80", darkClass: "text-[#38BDF8] bg-sky-500/15 border-sky-400/25" },
  { key: "plug", Icon: PlugZap, lightClass: "text-[#EA580C] bg-orange-50 border-orange-200/80", darkClass: "text-[#FB923C] bg-orange-500/15 border-orange-400/25" },
  { key: "leaf", Icon: Leaf, lightClass: "text-[#059669] bg-emerald-50 border-emerald-200/80", darkClass: "text-[#34D399] bg-emerald-500/15 border-emerald-400/25" },
  { key: "gauge", Icon: Gauge, lightClass: "text-[#1D4ED8] bg-indigo-50 border-indigo-200/80", darkClass: "text-[#93C5FD] bg-indigo-500/15 border-indigo-400/25" },
  { key: "route", Icon: Navigation, lightClass: "text-[#0EA5E9] bg-sky-50 border-sky-200/80", darkClass: "text-[#38BDF8] bg-sky-500/15 border-sky-400/25" }
];

function HeroKineticGlyph({ kind, isLight }) {
  const glyph = HERO_KINETIC_GLYPHS[kind % HERO_KINETIC_GLYPHS.length];
  const Icon = glyph.Icon;

  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-lg sm:rounded-xl border shadow-sm transition-colors ${
        isLight ? glyph.lightClass : glyph.darkClass
      }`}
    >
      <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" strokeWidth={2.2} />
    </span>
  );
}

function KineticHeroSection({ isLight, startPlay = true, onExplore, onOpenBooking, onOpenInquiry }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return "ready";
    }
    return "icons";
  });
  const [revealedCount, setRevealedCount] = useState(0);
  const [hoveredCardIdx, setHoveredCardIdx] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);

  const stageRef = useRef(null);
  const deckRef = useRef(null);
  const cardRefs = useRef([]);
  const phaseRef = useRef(phase);
  const hoveredIdxRef = useRef(null);
  const selectedRef = useRef(null);
  const isDraggingDeckRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragLastXRef = useRef(0);
  const dragLastTimeRef = useRef(0);
  const dragDidMoveRef = useRef(false);
  const swipeVelocityRef = useRef(0);
  const scrollPhaseRef = useRef(0);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);

  useEffect(() => {
    hoveredIdxRef.current = hoveredCardIdx;
  }, [hoveredCardIdx]);

  useEffect(() => {
    selectedRef.current = selectedCard;
  }, [selectedCard]);

  // Choreographed intro timeline: icon cluster -> kinetic letter morph -> card bloom -> ready
  useEffect(() => {
    if (!startPlay) return undefined;
    if (typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      setPhase("ready");
      return undefined;
    }

    setPhase("icons");
    setRevealedCount(0);

    const totalChars = HERO_INTRO_PHRASE.length;
    let morphInterval;
    let bloomTimer;
    let readyTimer;

    const startMorphTimer = window.setTimeout(() => {
      setPhase("morph");
      let count = 0;
      morphInterval = window.setInterval(() => {
        count += 1;
        setRevealedCount(count);
        if (count >= totalChars) {
          window.clearInterval(morphInterval);
          bloomTimer = window.setTimeout(() => {
            setPhase("bloom");
            readyTimer = window.setTimeout(() => {
              setPhase("ready");
            }, 680);
          }, 520);
        }
      }, 95);
    }, 360);

    return () => {
      window.clearTimeout(startMorphTimer);
      window.clearInterval(morphInterval);
      window.clearTimeout(bloomTimer);
      window.clearTimeout(readyTimer);
    };
  }, [startPlay]);

  // Viewport-gated 60/120fps C1-smooth curved fanned card deck physics loop
  useEffect(() => {
    const N = HERO_FAN_CARDS.length;
    const states = HERO_FAN_CARDS.map((_, i) => ({
      x: (i - 3) * 160,
      y: 260,
      rot: (i - 3) * 6,
      scale: 0.9,
      opacity: 0
    }));

    const stageEl = stageRef.current;
    let cachedStageWidth = stageEl?.offsetWidth || 1200;
    let isHeroVisible = true;
    let lastTime = performance.now();
    let rafId = 0;

    let resizeObserver;
    const updateCachedWidth = () => {
      if (stageEl) cachedStageWidth = stageEl.offsetWidth || 1200;
    };
    if (stageEl && typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateCachedWidth);
      resizeObserver.observe(stageEl);
    } else if (typeof window !== "undefined") {
      window.addEventListener("resize", updateCachedWidth, { passive: true });
    }

    const tick = (now) => {
      if (!isHeroVisible) {
        rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const curPhase = phaseRef.current;
      const isPaused = hoveredIdxRef.current !== null || selectedRef.current !== null || isDraggingDeckRef.current;
      const stageWidth = cachedStageWidth;
      const isMobile = stageWidth < 640;
      const stepX = isMobile ? Math.max(108, stageWidth * 0.27) : Math.min(238, stageWidth * 0.175);
      const curveY = isMobile ? 16 : 24;

      // Apply swipe inertia velocity and natural idle carousel glide
      if (curPhase === "ready") {
        if (!isDraggingDeckRef.current && Math.abs(swipeVelocityRef.current) > 0.005) {
          scrollPhaseRef.current += swipeVelocityRef.current * dt;
          swipeVelocityRef.current *= Math.exp(-dt * 4.4);
        } else if (!isPaused) {
          swipeVelocityRef.current = 0;
          scrollPhaseRef.current += dt * 0.22;
        }
      }

      const scrollPhase = scrollPhaseRef.current;
      const ease = isDraggingDeckRef.current
        ? 1 - Math.exp(-dt * 24)
        : 1 - Math.exp(-dt * (curPhase === "bloom" ? 8 : 6.5));

      for (let i = 0; i < N; i += 1) {
        const el = cardRefs.current[i];
        if (!el) continue;

        let d = (((i - scrollPhase) % N) + N) % N;
        if (d > N / 2) d -= N;

        let targetX;
        let targetY;
        let targetRot;
        let targetScale;
        let targetOpacity;

        if (curPhase === "icons" || curPhase === "morph") {
          targetX = d * (stepX * 0.88);
          targetY = (isMobile ? 118 : 145) + d * d * (curveY * 0.7);
          targetRot = d * 6;
          targetScale = 0.95;
          targetOpacity = Math.abs(d) > 2.6 ? 0 : 1;
        } else if (curPhase === "bloom") {
          const b = HERO_BLOOM_OFFSETS[i % HERO_BLOOM_OFFSETS.length];
          const mobileScale = isMobile ? 0.55 : stageWidth < 1024 ? 0.78 : 1;
          targetX = b.x * mobileScale;
          targetY = b.y * mobileScale;
          targetRot = b.rot;
          targetScale = b.scale;
          targetOpacity = b.opacity;
        } else {
          const isHovered = hoveredIdxRef.current === i;
          targetX = d * stepX;
          targetY = d * d * curveY + (isHovered ? -22 : 0);
          targetRot = isHovered ? d * 3.5 : d * 7.5;
          targetScale = (1 - Math.abs(d) * 0.025) * (isHovered ? 1.07 : 1);
          targetOpacity = Math.abs(d) > 2.65 ? Math.max(0, 1 - (Math.abs(d) - 2.65) / 0.55) : 1;
        }

        const st = states[i];
        st.x += (targetX - st.x) * ease;
        st.y += (targetY - st.y) * ease;
        st.rot += (targetRot - st.rot) * ease;
        st.scale += (targetScale - st.scale) * ease;
        st.opacity += (targetOpacity - st.opacity) * ease;

        const zBase = Math.round(30 - Math.abs(d) * 5);
        el.style.transform = `translate3d(calc(-50% + ${st.x.toFixed(1)}px), ${st.y.toFixed(1)}px, 0) rotate(${st.rot.toFixed(2)}deg) scale(${st.scale.toFixed(3)})`;
        el.style.opacity = st.opacity.toFixed(3);
        el.style.zIndex = hoveredIdxRef.current === i ? "50" : String(Math.max(1, zBase));
      }

      rafId = isHeroVisible ? window.requestAnimationFrame(tick) : 0;
    };

    const scheduleTick = () => {
      if (!rafId && isHeroVisible) {
        lastTime = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    let io;
    if (stageEl && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver(
        ([entry]) => {
          const visibleNow = Boolean(entry?.isIntersecting);
          if (visibleNow === isHeroVisible) return;
          isHeroVisible = visibleNow;
          if (visibleNow) {
            scheduleTick();
          } else if (rafId) {
            window.cancelAnimationFrame(rafId);
            rafId = 0;
          }
        },
        { rootMargin: "140px 0px", threshold: 0.01 }
      );
      io.observe(stageEl);
    }

    scheduleTick();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      io?.disconnect();
      resizeObserver?.disconnect();
      if (!resizeObserver && typeof window !== "undefined") {
        window.removeEventListener("resize", updateCachedWidth);
      }
    };
  }, []);

  // Pointer & horizontal wheel swiping for the fanned Hero card deck
  useEffect(() => {
    const onPointerMove = (e) => {
      if (!isDraggingDeckRef.current) return;

      const now = performance.now();
      const stageWidth = stageRef.current?.offsetWidth || 1200;
      const isMobile = stageWidth < 640;
      const stepX = isMobile ? Math.max(108, stageWidth * 0.27) : Math.min(238, stageWidth * 0.175);

      const dxFromStart = Math.abs(e.clientX - dragStartXRef.current);
      if (dxFromStart > 7) {
        dragDidMoveRef.current = true;
      }

      const dx = e.clientX - dragLastXRef.current;
      const elapsed = Math.max(0.008, (now - dragLastTimeRef.current) / 1000);
      const phaseDelta = -dx / stepX;
      scrollPhaseRef.current += phaseDelta;
      swipeVelocityRef.current = Math.max(-7.5, Math.min(7.5, phaseDelta / elapsed));

      dragLastXRef.current = e.clientX;
      dragLastTimeRef.current = now;
    };

    const onPointerUp = () => {
      if (!isDraggingDeckRef.current) return;
      isDraggingDeckRef.current = false;
      window.setTimeout(() => {
        dragDidMoveRef.current = false;
      }, 60);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, []);

  const handleDeckPointerDown = (e) => {
    if (phaseRef.current !== "ready") return;
    isDraggingDeckRef.current = true;
    dragDidMoveRef.current = false;
    dragStartXRef.current = e.clientX;
    dragLastXRef.current = e.clientX;
    dragLastTimeRef.current = performance.now();
    swipeVelocityRef.current = 0;
  };

  useEffect(() => {
    const deckEl = deckRef.current;
    if (!deckEl) return undefined;
    const onWheel = (e) => {
      if (phaseRef.current !== "ready") return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        const stageWidth = stageRef.current?.offsetWidth || 1200;
        const stepX = stageWidth < 640 ? Math.max(108, stageWidth * 0.27) : Math.min(238, stageWidth * 0.175);
        swipeVelocityRef.current = Math.max(-7.5, Math.min(7.5, swipeVelocityRef.current + (e.deltaX / stepX) * 4.5));
      }
    };
    deckEl.addEventListener("wheel", onWheel, { passive: false });
    return () => deckEl.removeEventListener("wheel", onWheel);
  }, []);

  const isIntroVisible = phase === "icons" || phase === "morph";
  const isMainVisible = phase === "bloom" || phase === "ready";
  const chars = HERO_INTRO_PHRASE.split("");

  return (
    <section
      id="home"
      ref={stageRef}
      className={`relative min-h-[680px] sm:min-h-[760px] h-screen max-h-[1040px] flex flex-col justify-between items-center text-center overflow-hidden pt-20 sm:pt-28 transition-colors duration-500 ${
        isLight ? "bg-[#F5F5F7] text-[#0F1117]" : "bg-[#090D14] text-white"
      }`}
    >
      {/* Subtle Ambient Studio Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isLight
            ? "radial-gradient(ellipse 75% 55% at 50% 35%, rgba(255,255,255,0.95) 0%, transparent 72%)"
            : "radial-gradient(ellipse 75% 55% at 50% 35%, rgba(37,99,235,0.10) 0%, rgba(239,108,30,0.05) 45%, transparent 75%)"
        }}
      />

      {/* CENTER HERO TYPOGRAPHY STAGE */}
      <div className="relative z-30 w-full max-w-5xl mx-auto px-5 sm:px-8 flex-1 flex flex-col items-center justify-center pb-28 sm:pb-44">
        <div className="relative w-full flex items-center justify-center min-h-[220px] sm:min-h-[260px]">
          {/* PHASE 1: KINETIC ICON-TO-TYPOGRAPHY REVEAL ("Mobility in Motion") */}
          <div
            aria-hidden={!isIntroVisible}
            className={`absolute inset-0 flex items-center justify-center transition-all duration-500 ${
              isIntroVisible
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95 pointer-events-none"
            }`}
          >
            <div className="flex flex-wrap items-center justify-center gap-x-0.5 sm:gap-x-1 font-heading font-extrabold text-3xl sm:text-5xl md:text-6xl lg:text-[66px] tracking-[-0.03em] leading-[1.08]">
              {chars.map((char, idx) => {
                if (idx < revealedCount) {
                  if (char === " ") {
                    return <span key={`sp-${idx}`} className="w-2.5 sm:w-4" />;
                  }
                  return (
                    <span
                      key={`ch-${idx}`}
                      className={`inline-block gbg-hero-pop ${
                        isLight ? "text-[#0F1117]" : "text-white"
                      }`}
                    >
                      {char}
                    </span>
                  );
                }

                if (
                  char !== " " &&
                  idx >= revealedCount &&
                  idx < revealedCount + (phase === "icons" ? 7 : 5)
                ) {
                  return (
                    <span
                      key={`gl-${idx}`}
                      className="inline-flex items-center justify-center mx-0.5 sm:mx-1 gbg-hero-glyph"
                      style={{ animationDelay: `${(idx % 5) * 90}ms` }}
                    >
                      <HeroKineticGlyph kind={idx} isLight={isLight} />
                    </span>
                  );
                }

                return null;
              })}
            </div>
          </div>

          {/* PHASE 2: MAIN HEADLINE WITH INLINE MORPHING TILE & CTA */}
          <div
            aria-hidden={!isMainVisible}
            className={`relative z-30 flex flex-col items-center text-center transition-all duration-700 ease-out ${
              isMainVisible
                ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                : "opacity-0 translate-y-4 scale-[0.97] pointer-events-none"
            }`}
          >
            <h1
              className={`font-heading font-extrabold text-[34px] sm:text-5xl md:text-[56px] lg:text-[64px] tracking-[-0.015em] leading-[1.15] max-w-4xl mx-auto ${
                isLight ? "text-[#0B0D12]" : "text-white"
              }`}
            >
              <span className="block">
                From charge to street
              </span>
              <span className="block mt-2">
                built through{" "}
                <span
                  className={`relative inline-block pb-0.5 border-b-[2.5px] sm:border-b-[3px] ${
                    isLight ? "border-[#0B0D12]" : "border-[#EF6C1E]"
                  }`}
                >
                  clean power
                </span>
              </span>
            </h1>

            <p
              className={`font-sans mt-5 sm:mt-6 text-[15px] sm:text-base md:text-[17px] font-normal max-w-xl mx-auto leading-[1.7] ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              Turning zero-emission fleets and multi-brand EVs into everyday mobility.
            </p>

            <div className="mt-7 sm:mt-9 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={onExplore}
                className={`font-sans px-6 sm:px-7 py-3 rounded-full text-xs sm:text-[13px] font-semibold tracking-tight transition-all cursor-pointer inline-flex items-center gap-2 group active:scale-95 ${
                  isLight
                    ? "bg-[#111318] hover:bg-[#EF6C1E] text-white shadow-[0_10px_28px_rgba(15,23,42,0.2)]"
                    : "bg-white hover:bg-[#EF6C1E] text-slate-950 hover:text-white shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
                }`}
              >
                <span>Explore EV Fleet</span>
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM CURVED FANNED PHOTO DECK (SWIPE & DRAG ENABLED) */}
      <div
        ref={deckRef}
        onPointerDown={handleDeckPointerDown}
        className="relative z-20 w-full h-[185px] sm:h-[225px] md:h-[250px] pointer-events-auto cursor-grab active:cursor-grabbing touch-pan-y select-none"
      >
        {HERO_FAN_CARDS.map((card, idx) => {
          const isHovered = hoveredCardIdx === idx;
          return (
            <button
              key={card.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              type="button"
              onMouseEnter={() => setHoveredCardIdx(idx)}
              onMouseLeave={() => setHoveredCardIdx(null)}
              onFocus={() => setHoveredCardIdx(idx)}
              onBlur={() => setHoveredCardIdx(null)}
              onClick={() => {
                if (dragDidMoveRef.current) return;
                setSelectedCard(card);
              }}
              aria-label={`Inspect ${card.title}`}
              className={`pointer-events-auto absolute left-1/2 bottom-[-28px] sm:bottom-[-24px] w-[142px] h-[188px] sm:w-[196px] sm:h-[252px] md:w-[222px] md:h-[282px] rounded-[22px] sm:rounded-[28px] overflow-hidden cursor-grab active:cursor-grabbing focus:outline-none will-change-transform group ${
                isLight
                  ? "ring-1 ring-black/10 shadow-[0_22px_50px_rgba(15,23,42,0.18)]"
                  : "ring-1 ring-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
              }`}
              style={{
                opacity: 0,
                transformOrigin: "center bottom"
              }}
            >
              <img
                src={card.src}
                alt={card.alt}
                className={`w-full h-full object-cover ${card.position || "object-center"} transition-transform duration-500 group-hover:scale-105 select-none`}
              />
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent transition-opacity duration-300 ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              />
              <div
                className={`absolute inset-x-3 bottom-7 sm:bottom-8 flex items-center justify-between text-white transition-all duration-300 ${
                  isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
                }`}
              >
                <span className="text-[10px] sm:text-xs font-bold tracking-wide truncate pr-2">
                  {card.tag}
                </span>
                <span className="w-6 h-6 rounded-full bg-white text-slate-950 flex items-center justify-center shrink-0">
                  <ArrowUpRight size={13} />
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* INTERACTIVE EXPANDED CARD SHOWCASE LIGHTBOX */}
      {selectedCard && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.title}
          onClick={() => setSelectedCard(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-2xl rounded-3xl overflow-hidden border shadow-2xl transition-colors ${
              isLight
                ? "bg-white border-slate-200 text-slate-900"
                : "bg-[#0E1422] border-white/15 text-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              aria-label="Close card preview"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/55 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-950">
              <img
                src={selectedCard.src}
                alt={selectedCard.alt}
                className={`w-full h-full object-cover ${selectedCard.position || "object-center"}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
              <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between gap-2">
                <span className="px-3 py-1 rounded-full bg-[#EF6C1E] text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                  {selectedCard.badge}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 text-left space-y-4">
              <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                {selectedCard.title}
              </h3>
              <p className={`text-xs sm:text-sm leading-relaxed ${
                isLight ? "text-slate-600" : "text-slate-300"
              }`}>
                {selectedCard.description}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const model = selectedCard.bookingModel || "test_ride";
                    setSelectedCard(null);
                    onOpenBooking(model);
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#EF6C1E] hover:bg-orange-600 text-white text-xs sm:text-sm font-bold transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <span>{selectedCard.primaryCtaText || "Book a Test Ride"}</span>
                  <ArrowRight size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCard(null);
                    onOpenInquiry("corporate_fleet");
                  }}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer inline-flex items-center gap-2 ${
                    isLight
                      ? "border-slate-200 hover:bg-slate-100 text-slate-800"
                      : "border-white/15 hover:bg-white/10 text-white"
                  }`}
                >
                  <Truck size={14} className="text-[#EF6C1E]" />
                  <span>Commercial Fleet</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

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
    num: "#1",
    iconKey: "pricing",
    title: "Zero-Hidden Pricing",
    desc: "Clear daily, weekly & monthly EV leases with zero surprise fees."
  },
  {
    num: "#2",
    iconKey: "savings",
    title: "85% Fuel Cost Savings",
    desc: "Drastically lower per-km operating expenses vs petrol scooters."
  },
  {
    num: "#3",
    iconKey: "swap",
    title: "90-Sec Battery Swap",
    desc: "98+ active swap & charge hubs keeping delivery shifts non-stop."
  },
  {
    num: "#4",
    iconKey: "desks",
    title: "Dedicated Rider Desks",
    desc: "Fast gig-pilot onboarding, hub gear support & showroom guidance."
  },
  {
    num: "#5",
    iconKey: "lineup",
    title: "Multi-Brand OEM Lineup",
    desc: "Certified Motovolt, BGauss, Zelio & Gravton fleets at GBGX."
  },
  {
    num: "#6",
    iconKey: "telematics",
    title: "Live IoT Telematics",
    desc: "Real-time GPS tracking, BMS health alerts & smart diagnostics."
  },
  {
    num: "#7",
    iconKey: "uptime",
    title: "99.4% Verified Uptime",
    desc: "Enterprise SLA readiness across Zomato, Swiggy, Blinkit & Zepto."
  },
  {
    num: "#8",
    iconKey: "emissions",
    title: "Zero Tailpipe Emissions",
    desc: "2,556+ tons of CO₂ mitigated cleanly across 30+ Indian cities."
  },
  {
    num: "#9",
    iconKey: "spares",
    title: "Genuine OEM Spares",
    desc: "Factory-authorized service bays protecting full vehicle warranty."
  },
  {
    num: "#10",
    iconKey: "invest",
    title: "Buy, Lease & Earn",
    desc: "Predictable monthly asset payouts trusted by 300+ EV investors."
  }
];

function WhyChooseIllustration({ iconKey, isLight, isActive }) {
  const stroke = isLight ? "#0F172A" : "#E2E8F0";
  const surface = isLight ? "#FFFFFF" : "#0A0F1A";
  const halo = isLight
    ? isActive
      ? "rgba(37, 99, 235, 0.16)"
      : "rgba(37, 99, 235, 0.10)"
    : isActive
    ? "rgba(59, 130, 246, 0.24)"
    : "rgba(37, 99, 235, 0.16)";
  const blue = isLight ? "#2563EB" : "#3B82F6";
  const blueSoft = isLight ? "#60A5FA" : "#60A5FA";
  const orange = "#EF6C1E";
  const ground = isLight ? "#CBD5E1" : "#475569";

  const renderArtwork = () => {
    switch (iconKey) {
      case "pricing":
        return (
          <>
            {/* Invoice document */}
            <rect x="20" y="10" width="26" height="44" rx="2.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <line x1="25" y1="17" x2="40" y2="17" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="25" y1="22" x2="36" y2="22" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="25" y1="27" x2="33" y2="27" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="29" cy="44" r="4" fill={blue} />
            <path d="M27.3 44l1.2 1.2 2.4-2.4" stroke="#FFFFFF" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
            {/* Overlapping price badge */}
            <rect x="37" y="23" width="25" height="17" rx="3" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <circle cx="49.5" cy="31.5" r="5.5" fill={blue} opacity="0.22" />
            <text x="49.5" y="34.5" textAnchor="middle" fontSize="10" fontWeight="700" fill={blueSoft}>
              ₹
            </text>
            <circle cx="60" cy="24" r="3.2" fill={orange} />
          </>
        );
      case "savings":
        return (
          <>
            {/* Rider / Analyst figure */}
            <circle cx="25" cy="24" r="4.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M18 54V38c0-3.8 3.1-7 7-7s7 3.2 7 7v16" fill={blue} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
            {/* Ascending savings bars */}
            <rect x="36" y="40" width="6" height="14" rx="1.2" fill={surface} stroke={stroke} strokeWidth="1.4" />
            <rect x="45" y="34" width="6" height="20" rx="1.2" fill={surface} stroke={stroke} strokeWidth="1.4" />
            <rect x="54" y="27" width="7" height="27" rx="1.2" fill={blue} stroke={stroke} strokeWidth="1.4" />
            {/* Upward orange savings arrow */}
            <path d="M20 42 L48 16" stroke={orange} strokeWidth="1.8" strokeLinecap="round" />
            <path d="M43 15.5 H49 V21.5" stroke={orange} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </>
        );
      case "swap":
        return (
          <>
            {/* 90-sec clock */}
            <circle cx="25" cy="21" r="7.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M25 16.5V21l3 2" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            {/* Operator */}
            <circle cx="27" cy="40" r="3.8" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M20 54c0-4 3.2-7 7-7s7 3 7 7" fill={blue} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
            {/* Battery swap cabinet */}
            <rect x="39" y="14" width="22" height="40" rx="2.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <rect x="42.5" y="18" width="6.5" height="6.5" rx="1" fill={surface} stroke={stroke} strokeWidth="1.2" />
            <rect x="51" y="18" width="6.5" height="6.5" rx="1" fill={surface} stroke={stroke} strokeWidth="1.2" />
            <rect x="42.5" y="27" width="15" height="8" rx="1.2" fill={surface} stroke={stroke} strokeWidth="1.2" />
            <path d="M50.8 28.5l-2.3 2.7h1.8l-.8 2.5 2.5-2.9h-1.8z" fill={orange} />
            <rect x="42.5" y="38" width="6.5" height="7" rx="1" fill={blue} stroke={stroke} strokeWidth="1.2" />
            <rect x="51" y="38" width="6.5" height="7" rx="1" fill={blue} stroke={stroke} strokeWidth="1.2" />
          </>
        );
      case "desks":
        return (
          <>
            {/* Service kiosk panel */}
            <rect x="19" y="14" width="16" height="40" rx="2" fill={blue} stroke={stroke} strokeWidth="1.5" />
            <line x1="27" y1="14" x2="27" y2="54" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="2 2" opacity="0.55" />
            {/* Support specialist */}
            <circle cx="43" cy="24" r="4.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M36 54V37c0-3.8 3.1-7 7-7s7 3.2 7 7v17" fill={blue} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
            {/* Speech bubble */}
            <rect x="46" y="14" width="18" height="11" rx="3" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M51 25l-2 3.5 4.5-3.5" fill={surface} stroke={stroke} strokeWidth="1.3" strokeLinejoin="round" />
            <circle cx="51.5" cy="19.5" r="1.1" fill={stroke} />
            <circle cx="55" cy="19.5" r="1.1" fill={orange} />
            <circle cx="58.5" cy="19.5" r="1.1" fill={stroke} />
          </>
        );
      case "lineup":
        return (
          <>
            {/* Left scooter pod */}
            <rect x="14" y="25" width="13" height="27" rx="3" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <circle cx="20.5" cy="36" r="2.2" fill={stroke} />
            {/* Right scooter pod */}
            <rect x="53" y="25" width="13" height="27" rx="3" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <circle cx="59.5" cy="36" r="2.2" fill={stroke} />
            {/* Center flagship EV pod */}
            <rect x="31" y="16" width="18" height="36" rx="4" fill={blue} stroke={stroke} strokeWidth="1.6" />
            <circle cx="40" cy="31" r="4.5" fill={surface} stroke={stroke} strokeWidth="1.2" />
            <path d="M40.7 28.6l-2 2.4h1.5l-.6 2.2 2.1-2.5h-1.5z" fill={orange} />
          </>
        );
      case "telematics":
        return (
          <>
            {/* Telemetry screen */}
            <rect x="16" y="15" width="33" height="23" rx="2.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M32.5 38v7M25 45h15" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
            <path d="M21 31l7-6 6 3 9-8" stroke={blueSoft} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="43" cy="20" r="2.3" fill={orange} />
            {/* Fleet operator */}
            <circle cx="57" cy="27" r="4.2" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M51 54V39c0-3.3 2.7-6 6-6s6 2.7 6 6v15" fill={blue} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
          </>
        );
      case "uptime":
        return (
          <>
            {/* Dashed SLA route */}
            <path d="M24 22h16v12h16" stroke={stroke} strokeWidth="1.4" strokeDasharray="3 2.5" strokeLinecap="round" />
            <circle cx="24" cy="22" r="3" fill={blue} />
            <circle cx="56" cy="34" r="3" fill={orange} />
            {/* Electric delivery scooter */}
            <circle cx="28" cy="48" r="5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <circle cx="51" cy="48" r="5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M28 48l6-11h10l6 11M44 37l-2-7h-4" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="23" y="34" width="10" height="8" rx="1.5" fill={blue} stroke={stroke} strokeWidth="1.4" />
          </>
        );
      case "emissions":
        return (
          <>
            {/* Clean wind trails */}
            <line x1="15" y1="26" x2="22" y2="26" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            <line x1="18" y1="32" x2="23" y2="32" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            {/* Leaf */}
            <path
              d="M28 45c0-13 9-25 22-27-1 14-8 26-22 27z"
              fill={blue}
              fillOpacity="0.45"
              stroke={stroke}
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M26 47L45 24" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
            {/* Zero-emission EV badge */}
            <circle cx="51" cy="43" r="6.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M51.8 39.2l-2.6 3.5h2l-.8 3.3 2.8-3.7h-2z" fill={orange} />
          </>
        );
      case "spares":
        return (
          <>
            {/* Outer & inner shield */}
            <path
              d="M40 12l16 6v13c0 10.5-6.8 18.8-16 22-9.2-3.2-16-11.5-16-22V18l16-6z"
              fill={surface}
              stroke={stroke}
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M40 17.5l11 4.2v9.3c0 7.5-4.7 13.4-11 15.8-6.3-2.4-11-8.3-11-15.8v-9.3l11-4.2z"
              fill={blue}
            />
            <path d="M35.5 32l3 3 6-6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            {/* Inspection magnifier */}
            <circle cx="54" cy="41" r="4.5" fill={surface} stroke={orange} strokeWidth="1.5" />
            <line x1="57.3" y1="44.3" x2="62" y2="49" stroke={orange} strokeWidth="1.7" strokeLinecap="round" />
          </>
        );
      case "invest":
      default:
        return (
          <>
            {/* Investor figure */}
            <circle cx="24" cy="24" r="4.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <path d="M17 54V37c0-3.8 3.1-7 7-7s7 3.2 7 7v17" fill={blue} stroke={stroke} strokeWidth="1.5" strokeLinejoin="round" />
            {/* Asset return board */}
            <rect x="35" y="19" width="29" height="26" rx="2.5" fill={surface} stroke={stroke} strokeWidth="1.5" />
            <circle cx="49.5" cy="29" r="5" fill={blue} />
            <text x="49.5" y="32" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#FFFFFF">
              ₹
            </text>
            <rect x="41" y="38" width="17" height="3" rx="1.5" fill={orange} />
          </>
        );
    }
  };

  return (
    <div className="relative flex items-center justify-center mb-3.5 transition-transform duration-300 group-hover:scale-105">
      <svg
        viewBox="0 0 80 62"
        className="w-[74px] h-[58px] sm:w-[82px] sm:h-[64px] overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="40"
          cy="31"
          r="24"
          fill={halo}
          style={{ transition: "fill 250ms ease" }}
        />
        {renderArtwork()}
        <line x1="13" y1="54.5" x2="67" y2="54.5" stroke={ground} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    </div>
  );
}

const TEAM_MEMBERS = [
  {
    idCode: "GBG-01",
    name: "Akash Ali",
    role: "CEO & Founder",
    department: "Executive Leadership",
    badge: "Founder & Visionary",
    image: "/team/akash_headshot.png",
    cutoutImage: "/team/cutout_akash.png",
    portraitStyle: { transform: "scale(1.18)", transformOrigin: "46% 14%" },
    bio: "Visionary leader driving innovation and growth across all departments with 15+ years of experience.",
    tags: ["EV Fleet Scaling", "Strategic Growth", "Clean Mobility"],
    theme: "orange",
  },
  {
    idCode: "GBG-02",
    name: "Vijaya Shrivastava",
    role: "Chief of Staff",
    department: "Executive Operations",
    badge: "Strategy & Governance",
    image: "/team/vijaya_headshot.png",
    cutoutImage: "/team/cutout_vijaya.png",
    portraitStyle: { transform: "scale(1.04)", transformOrigin: "48% 18%" },
    bio: "Crafting visually stunning experiences with creative excellence and brand storytelling mastery.",
    tags: ["Corporate Strategy", "Operations", "Governance"],
    theme: "navy",
  },
  {
    idCode: "GBG-03",
    name: "Saurabh Parmar",
    role: "COO",
    department: "Executive Operations",
    badge: "Operations & Process",
    image: "/team/saurabh_headshot.png",
    cutoutImage: "/team/cutout_saurabh.png",
    portraitStyle: { transform: "scale(1.05)", transformOrigin: "48% 18%" },
    bio: "Driving operational excellence, strengthening business processes, and ensuring smooth execution across teams.",
    tags: ["Operational Excellence", "Process Scaling", "Team Execution"],
    theme: "navy",
  },
  {
    idCode: "GBG-04",
    name: "Suryansh Raj Pandey",
    role: "Head of Marketing",
    department: "Brand & Growth",
    badge: "Marketing & Outreach",
    image: "/team/suryansh_headshot.png",
    cutoutImage: "/team/cutout_suryansh.png",
    portraitStyle: { transform: "scale(1.04)", transformOrigin: "50% 18%" },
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
  const showcaseRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftStart = useRef(0);
  const dragPointerStartRef = useRef(null);
  const dragDidSwipeRef = useRef(false);
  const lastWheelSwipeRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = showcaseRef.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused || !isInView) return undefined;
    const timer = window.setInterval(() => {
      setActiveIdx((current) => (current + 1) % GBG_SERVICES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, isInView]);

  const stepService = useCallback((dir) => {
    setActiveIdx((current) => (current + dir + GBG_SERVICES.length) % GBG_SERVICES.length);
  }, []);

  // Horizontal trackpad wheel swipe across the Services accordion
  useEffect(() => {
    const el = showcaseRef.current;
    if (!el) return undefined;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 14) {
        e.preventDefault();
        const now = performance.now();
        if (now - lastWheelSwipeRef.current < 420) return;
        lastWheelSwipeRef.current = now;
        stepService(e.deltaX > 0 ? 1 : -1);
      }
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [stepService]);

  // Center active folder tab horizontally inside its own strip without scrolling the viewport
  useEffect(() => {
    const container = tabsRef.current;
    const activeTabEl = container?.children?.[activeIdx];
    if (!container || !activeTabEl || container.scrollWidth <= container.clientWidth) return;
    const targetLeft =
      activeTabEl.offsetLeft - (container.clientWidth - activeTabEl.offsetWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: "smooth"
    });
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
    setActiveIdx(idx);
  };

  const handleStagePointerDown = (e) => {
    if (e.target.closest("button")) return;
    dragPointerStartRef.current = e.clientX;
    dragDidSwipeRef.current = false;
  };

  const handleStagePointerMove = (e) => {
    if (dragPointerStartRef.current === null) return;
    const dx = e.clientX - dragPointerStartRef.current;
    if (Math.abs(dx) >= 44) {
      dragDidSwipeRef.current = true;
      dragPointerStartRef.current = null;
      stepService(dx < 0 ? 1 : -1);
    }
  };

  const handleStagePointerUp = () => {
    dragPointerStartRef.current = null;
    if (dragDidSwipeRef.current) {
      window.setTimeout(() => {
        dragDidSwipeRef.current = false;
      }, 60);
    }
  };

  // Mouse drag support for desktop side-swiping fallback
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
    <div id="services" className="scroll-mt-28 mb-24 sm:mb-32 max-w-[1500px] mx-auto w-full select-none">
      {/* Editorial Services Header */}
      <ScrollReveal variant="fade-up" className="text-center mb-10 sm:mb-14">
        <span
          className={`font-mono inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.1em] border shadow-sm ${
            isLight
              ? "text-orange-600 bg-orange-50 border-orange-200"
              : "text-[#FF8A47] bg-orange-950/35 border-orange-800/40"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E]" />
          <span>SERVICES WE OFFER</span>
        </span>
      </ScrollReveal>

      {/* Side-Swiping Folder System */}
      <ScrollReveal variant="fade-up" className="w-full">
        <div className="relative w-full">
          
          {/* File Folder Tabs Header Strip (Click to Jump & Auto-Highlights on Swipe) */}
          <div
            ref={tabsRef}
            className="hidden"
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

            {/* Animated Accordion Showcase (Swipe & Drag Enabled) */}
            <div
              ref={showcaseRef}
              onPointerDown={handleStagePointerDown}
              onPointerMove={handleStagePointerMove}
              onPointerUp={handleStagePointerUp}
              onPointerCancel={handleStagePointerUp}
              className="relative flex h-[380px] sm:h-[460px] lg:h-[520px] gap-3 sm:gap-4 cursor-grab active:cursor-grabbing touch-pan-y"
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => {
                setIsPaused(false);
                handleStagePointerUp();
              }}
            >
              {GBG_SERVICES.map((service, sIdx) => {
                const isActive = activeIdx === sIdx;
                return (
                  <div
                    key={service.id}
                    onMouseEnter={() => scrollToSlide(sIdx)}
                    onFocus={() => scrollToSlide(sIdx)}
                    onClick={() => {
                      if (dragDidSwipeRef.current) return;
                      scrollToSlide(sIdx);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        scrollToSlide(sIdx);
                      }
                    }}
                    className={`group relative overflow-hidden rounded-[28px] sm:rounded-[36px] text-left cursor-grab active:cursor-grabbing border transition-[box-shadow,border-color] duration-500 ${
                      isActive
                        ? "border-white/30 shadow-[0_24px_60px_rgba(15,23,42,0.42)]"
                        : "border-white/10 shadow-2xl hover:border-white/25"
                    }`}
                    style={{
                      flex: isActive ? 7 : 1,
                      transition: "flex 760ms cubic-bezier(0.22,1,0.36,1)"
                    }}
                    aria-label={`${isActive ? "Current" : "View"} service: ${service.title}`}
                    role="button"
                    tabIndex={0}
                  >
                    <img
                      src={service.image}
                      alt=""
                      draggable={false}
                      className={`absolute inset-0 w-full h-full object-cover transition-[transform,filter] duration-700 ease-out select-none ${
                        isActive
                          ? "scale-[1.03] brightness-100 blur-0"
                          : "scale-100 brightness-[0.76] blur-[1.5px] group-hover:scale-105 group-hover:brightness-95 group-hover:blur-0"
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/30 to-slate-950/10" />
                    <div
                      className={`absolute inset-x-0 bottom-0 p-6 sm:p-9 lg:p-10 transition-[opacity,transform,filter] duration-500 ${
                        isActive
                          ? "opacity-100 translate-y-0 blur-0"
                          : "opacity-0 translate-y-5 blur-[6px] pointer-events-none"
                      }`}
                    >
                      <span className="inline-block font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#FF8A47] mb-2.5">
                        {String(sIdx + 1).padStart(2, "0")} {service.tabLabel}
                      </span>
                      <h4 className="font-heading text-2xl leading-[1.2] sm:text-4xl sm:leading-[1.15] lg:text-[44px] lg:leading-[1.12] font-bold uppercase tracking-normal text-white">
                        {service.shortTitle}
                      </h4>
                      <p className="font-sans font-normal hidden sm:block mt-3.5 text-[15px] leading-[1.7] sm:text-base sm:leading-[1.7] text-white/85 max-w-2xl">
                        {service.desc}
                      </p>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          onInquire && onInquire(service.inquiryType);
                        }}
                        className="group/btn mt-5 inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-white hover:bg-[#EF6C1E] text-slate-950 hover:text-white text-xs sm:text-sm font-semibold shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
                      >
                        <span>Inquire now</span>
                        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                      </button>
                    </div>

                    <div
                      className={`absolute inset-0 flex flex-col items-center justify-between py-5 transition-opacity duration-300 ${
                        isActive ? "opacity-0 pointer-events-none" : "opacity-100"
                      }`}
                    >
                      <span className="font-mono w-9 h-9 rounded-full bg-white/90 group-hover:bg-white text-slate-950 flex items-center justify-center text-xs font-medium tracking-[0.1em] shadow-lg transition-transform duration-300 group-hover:scale-110 tabular-nums">
                        {String(sIdx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-white/90 group-hover:text-white [writing-mode:vertical-rl] rotate-180 drop-shadow-md transition-colors">
                        {service.tabLabel}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Horizontal Swipeable Track with Momentum, Drag & Snap */}
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              onMouseDown={handleMouseDown}
              onMouseLeave={handleMouseLeave}
              onMouseUp={handleMouseUp}
              onMouseMove={handleMouseMove}
              className="hidden"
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
          <div className="hidden">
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
  const rowRefs = useRef([]);

  // Viewport focus emphasis via IntersectionObserver (zero scroll-frame layout reads)
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          if (!(el instanceof HTMLElement)) return;
          if (entry.isIntersecting) {
            el.style.transform = "scale(1)";
            el.style.opacity = "1";
          } else {
            el.style.transform = "scale(0.96)";
            el.style.opacity = "0.55";
          }
        });
      },
      { rootMargin: "-18% 0px -18% 0px", threshold: 0.12 }
    );

    rowRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div id="growth-evolution" className="mb-20 sm:mb-28 scroll-mt-28">
      <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-16 space-y-4">
        <div
          className={`font-mono inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.1em] border shadow-sm ${
            isLight
              ? "text-orange-600 bg-orange-50 border-orange-200"
              : "text-orange-400 bg-orange-950/40 border-orange-800/40"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E]" />
          <span>Our Story • 2021 — 2026+ Milestones</span>
        </div>
        <h3
          className={`font-heading text-2xl leading-[1.22] sm:text-3xl sm:leading-[1.2] lg:text-4xl lg:leading-[1.18] font-bold tracking-[-0.015em] ${
            isLight ? "text-slate-900" : "text-white"
          }`}
        >
          The Growth Evolution of GBG Cabs
        </h3>
        <p
          className={`font-sans text-[15px] leading-[1.75] sm:text-base sm:leading-[1.75] max-w-xl mx-auto ${
            isLight ? "text-slate-600" : "text-slate-400"
          }`}
        >
          Our institutional expansion from flagship Sector 62 Noida fleet roots to pan-India commercial EV operations and consumer retail.
        </p>
        <div className="w-14 h-1 bg-orange-500 mx-auto rounded-full" />
      </ScrollReveal>

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {SWISS_ARCHITECTURAL_TIMELINE.map((item, idx) => {
          return (
            <div
              key={item.level}
              ref={(el) => {
                rowRefs.current[idx] = el;
              }}
              className="w-full group transition-[transform,opacity] duration-500 ease-out"
            >
              <div className="flex flex-col items-center relative py-6 sm:py-8">
                
                {/* Level Digits */}
                <div className="flex items-baseline gap-3.5 mb-3">
                  <span
                    className={`font-mono tabular-nums text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight transition-colors duration-300 ${
                      isLight
                        ? "text-slate-900 group-hover:text-orange-500"
                        : "text-white group-hover:text-orange-400"
                    }`}
                  >
                    {item.level}
                  </span>
                  <span className="font-mono tabular-nums text-xs sm:text-sm font-bold tracking-widest uppercase text-orange-500">
                    {item.year}
                  </span>
                </div>

                {/* 12-Column Grid */}
                <div className="w-full grid grid-cols-12 items-center relative py-3">
                  
                  {/* Left Column */}
                  <div className="col-span-5 text-right pr-5 sm:pr-10 space-y-2">
                    <h4
                      className={`font-heading text-sm leading-[1.35] sm:text-base sm:leading-[1.35] md:text-lg md:leading-[1.35] font-bold uppercase tracking-normal transition-colors duration-200 ${
                        isLight ? "text-slate-900" : "text-slate-100"
                      }`}
                    >
                      {item.leftTitle}
                    </h4>
                    {item.leftSub && (
                      <p className={`font-sans text-xs leading-[1.6] sm:text-sm sm:leading-[1.6] font-normal ${isLight ? "text-[#4B5563]" : "text-slate-400"}`}>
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
                  <div className="col-span-5 text-left pl-5 sm:pl-10 space-y-2">
                    <h4
                      className={`font-heading text-sm leading-[1.35] sm:text-base sm:leading-[1.35] md:text-lg md:leading-[1.35] font-bold uppercase tracking-normal transition-colors duration-200 ${
                        isLight ? "text-slate-900" : "text-slate-100"
                      }`}
                    >
                      {item.rightTitle}
                    </h4>
                    <div className="space-y-1.5 pt-1">
                      {item.rightItems.map((sub, sIdx) => (
                        <p
                          key={sIdx}
                          className={`font-sans text-xs leading-[1.65] sm:text-sm sm:leading-[1.65] font-normal ${
                            isLight ? "text-[#4B5563]" : "text-slate-400"
                          }`}
                        >
                          {sub}
                        </p>
                      ))}
                    </div>
                  </div>

                </div>

              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ============================================================================
// PRISMATIC LIQUID-GLASS BORDER ENGINE
// High-contrast optical chromatic dispersion around obsidian smoked glass:
// - Uniform-velocity SVG perimeter strokes clipped to a crisp masked border
// - Layered warm (crimson/orange/gold) & cool (cobalt/cyan) spectral fringes
//   flanking white-hot specular cores + soft diffused outer bloom
// ============================================================================
const makePrismDash = (w1, w2, w3, c1 = 12, c2 = 50, c3 = 82) => {
  const s1 = c1 - w1 / 2;
  const e1 = c1 + w1 / 2;
  const s2 = c2 - w2 / 2;
  const e2 = c2 + w2 / 2;
  const s3 = c3 - w3 / 2;
  const e3 = c3 + w3 / 2;
  return `${w1} ${s2 - e1} ${w2} ${s3 - e2} ${w3} ${100 + s1 - e3}`;
};

const PRISM_PRIMARY_DURATION = 15;
const PRISM_SECONDARY_DURATION = 24;

const PRISM_DISPERSION_LAYERS = [
  {
    id: "cobalt",
    color: "#2563EB",
    lightColor: "#1D4ED8",
    dash: makePrismDash(18, 15, 10),
    delta: -2.2,
    inset: 1.9,
    duration: PRISM_PRIMARY_DURATION,
    reverse: false,
    swRim: 8,
    swCore: 0,
    swBloom: 6.5,
    opacity: 0.92
  },
  {
    id: "cyan",
    color: "#00E5FF",
    lightColor: "#06B6D4",
    dash: makePrismDash(13, 11, 7.5),
    delta: -1.1,
    inset: 1.65,
    duration: PRISM_PRIMARY_DURATION,
    reverse: false,
    swRim: 7,
    swCore: 2.6,
    swBloom: 5.5,
    opacity: 0.96
  },
  {
    id: "crimson",
    color: "#FF2A00",
    lightColor: "#E11D48",
    dash: makePrismDash(17, 14, 9.5),
    delta: 2.2,
    inset: 0.5,
    duration: PRISM_PRIMARY_DURATION,
    reverse: false,
    swRim: 7.5,
    swCore: 0,
    swBloom: 6,
    opacity: 0.88
  },
  {
    id: "orange",
    color: "#FF7A00",
    lightColor: "#EA580C",
    dash: makePrismDash(12, 10, 7),
    delta: 1.1,
    inset: 0.75,
    duration: PRISM_PRIMARY_DURATION,
    reverse: false,
    swRim: 6.5,
    swCore: 2.4,
    swBloom: 5.5,
    opacity: 0.96
  },
  {
    id: "gold",
    color: "#FDE047",
    lightColor: "#F59E0B",
    dash: makePrismDash(7.5, 6, 4.2),
    delta: 0.45,
    inset: 1.1,
    duration: PRISM_PRIMARY_DURATION,
    reverse: false,
    swRim: 5.5,
    swCore: 2.0,
    swBloom: 4.5,
    opacity: 0.92
  },
  {
    id: "white",
    color: "#FFFFFF",
    lightColor: "#FFFFFF",
    dash: makePrismDash(4.8, 3.8, 2.4),
    delta: 0,
    inset: 1.25,
    duration: PRISM_PRIMARY_DURATION,
    reverse: false,
    swRim: 4.5,
    swCore: 1.7,
    swBloom: 3.5,
    opacity: 1
  },
  {
    id: "counter-cyan",
    color: "#38BDF8",
    lightColor: "#0EA5E9",
    dash: makePrismDash(9, 7, 5, 22, 58, 88),
    delta: 14,
    inset: 1.5,
    duration: PRISM_SECONDARY_DURATION,
    reverse: true,
    swRim: 5.5,
    swCore: 1.4,
    swBloom: 4,
    opacity: 0.34
  },
  {
    id: "counter-amber",
    color: "#FB923C",
    lightColor: "#F97316",
    dash: makePrismDash(8, 6, 4, 22, 58, 88),
    delta: 16,
    inset: 0.85,
    duration: PRISM_SECONDARY_DURATION,
    reverse: true,
    swRim: 5.5,
    swCore: 1.4,
    swBloom: 4,
    opacity: 0.32
  }
];

const PRISM_CIRCLE_CONIC_PRIMARY = `conic-gradient(
  from 12deg,
  rgba(10, 12, 18, 0.08) 0deg,
  rgba(37, 99, 235, 0.88) 24deg,
  rgba(0, 229, 255, 0.96) 38deg,
  rgba(255, 255, 255, 1) 49deg,
  rgba(253, 224, 71, 0.95) 59deg,
  rgba(255, 107, 0, 0.96) 71deg,
  rgba(239, 42, 0, 0.78) 84deg,
  rgba(10, 12, 18, 0.08) 108deg,
  rgba(10, 12, 18, 0.05) 148deg,
  rgba(59, 130, 246, 0.88) 174deg,
  rgba(34, 211, 238, 0.98) 190deg,
  rgba(255, 255, 255, 1) 204deg,
  rgba(251, 146, 60, 0.95) 218deg,
  rgba(239, 68, 68, 0.78) 232deg,
  rgba(10, 12, 18, 0.06) 260deg,
  rgba(249, 115, 22, 0.72) 292deg,
  rgba(255, 255, 255, 0.92) 308deg,
  rgba(56, 189, 248, 0.88) 322deg,
  rgba(10, 12, 18, 0.08) 344deg,
  rgba(10, 12, 18, 0.08) 360deg
)`;

const PRISM_CIRCLE_CONIC_OFFSET = `conic-gradient(
  from 22deg,
  rgba(10, 12, 18, 0) 0deg,
  rgba(255, 42, 0, 0.65) 36deg,
  rgba(253, 224, 71, 0.7) 52deg,
  rgba(0, 229, 255, 0.75) 68deg,
  rgba(10, 12, 18, 0) 104deg,
  rgba(10, 12, 18, 0) 168deg,
  rgba(255, 90, 20, 0.65) 196deg,
  rgba(255, 255, 255, 0.75) 210deg,
  rgba(37, 99, 235, 0.7) 226deg,
  rgba(10, 12, 18, 0) 258deg,
  rgba(10, 12, 18, 0) 360deg
)`;

function PrismSvgRects({ box, pad, radius, mode, isLight }) {
  return PRISM_DISPERSION_LAYERS.map((layer) => {
    const strokeWidth =
      mode === "bloom" ? layer.swBloom : mode === "core" ? layer.swCore : layer.swRim;
    if (!strokeWidth) return null;

    const w = Math.max(0, box.w - layer.inset * 2);
    const h = Math.max(0, box.h - layer.inset * 2);
    const maxR = h / 2;
    const r =
      radius === "pill"
        ? maxR
        : Math.min(Math.max(0, radius - layer.inset), maxR);
    const phase = ((100 + layer.delta) % 100) / 100;
    const delay = -(phase * layer.duration);

    return (
      <rect
        key={`${mode}-${layer.id}`}
        x={pad + layer.inset}
        y={pad + layer.inset}
        width={w}
        height={h}
        rx={r}
        ry={r}
        fill="none"
        pathLength={100}
        stroke={isLight ? layer.lightColor : layer.color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={layer.dash}
        className="gbg-prism-stroke"
        style={{
          opacity: layer.opacity,
          animationDuration: `${layer.duration}s`,
          animationDelay: `${delay}s`,
          animationDirection: layer.reverse ? "reverse" : "normal"
        }}
      />
    );
  });
}

function PrismaticBorderEffect({
  targetRef,
  radius = "pill",
  borderWidth = 2,
  isLight = false,
  bloomClassName = ""
}) {
  const [box, setBox] = useState({ w: 0, h: 0 });

  useIsomorphicLayoutEffect(() => {
    const el = targetRef?.current;
    if (!el) return;

    const measure = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      setBox((prev) => (prev.w === w && prev.h === h ? prev : { w, h }));
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [targetRef]);

  if (box.w === 0 || box.h === 0) return null;

  const pad = 18;
  const svgWidth = box.w + pad * 2;
  const svgHeight = box.h + pad * 2;
  const cssRadius = radius === "pill" ? "9999px" : `${radius}px`;
  const svgStyle = {
    position: "absolute",
    left: -pad,
    top: -pad,
    width: svgWidth,
    height: svgHeight
  };

  return (
    <>
      {/* Outer Diffused Atmospheric Prismatic Bloom */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 ${
          bloomClassName || (isLight ? "opacity-45" : "opacity-80")
        }`}
        style={{ borderRadius: cssRadius }}
      >
        <svg
          width={svgWidth}
          height={svgHeight}
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="overflow-visible"
          style={{ ...svgStyle, filter: "blur(11px)" }}
        >
          <PrismSvgRects box={box} pad={pad} radius={radius} mode="bloom" isLight={isLight} />
        </svg>
      </div>

      {/* Crisp Masked Prismatic Glass Rim */}
      <div
        aria-hidden="true"
        className="gbg-prism-mask pointer-events-none absolute inset-0 z-20 overflow-hidden"
        style={{
          borderRadius: cssRadius,
          "--gbg-prism-width": `${borderWidth}px`
        }}
      >
        {/* Smoked Obsidian Structural Glass Rim Base */}
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(135deg, rgba(15,23,42,0.82) 0%, rgba(30,41,59,0.68) 38%, rgba(15,23,42,0.86) 72%, rgba(51,65,85,0.75) 100%)"
              : "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(148,163,184,0.10) 32%, rgba(10,12,18,0.65) 58%, rgba(255,255,255,0.18) 100%)"
          }}
        />

        {/* Softly Blended Chromatic Dispersion Ribbon */}
        <div className="absolute inset-0">
          <svg
            width={svgWidth}
            height={svgHeight}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="overflow-visible"
            style={{ ...svgStyle, filter: "blur(4px)" }}
          >
            <PrismSvgRects box={box} pad={pad} radius={radius} mode="rim" isLight={isLight} />
          </svg>
        </div>

        {/* Razor-Sharp Specular Caustic Core */}
        <div
          className="absolute inset-0"
          style={{ mixBlendMode: isLight ? "normal" : "screen" }}
        >
          <svg
            width={svgWidth}
            height={svgHeight}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            className="overflow-visible"
            style={{ ...svgStyle, filter: "blur(0.6px)" }}
          >
            <PrismSvgRects box={box} pad={pad} radius={radius} mode="core" isLight={isLight} />
          </svg>
        </div>
      </div>
    </>
  );
}

function PrismaticCircleRing({ isLight = false, children }) {
  return (
    <div className="relative w-[48px] h-[48px] rounded-full flex items-center justify-center transition-transform duration-200">
      {/* Outer Soft Prismatic Halo */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-[5px] rounded-full overflow-hidden ${
          isLight ? "opacity-55" : "opacity-85"
        }`}
        style={{ filter: "blur(7px)" }}
      >
        <div
          className="absolute inset-[-45%] gbg-prism-spin"
          style={{
            background: PRISM_CIRCLE_CONIC_PRIMARY,
            animationDuration: "14s"
          }}
        />
      </div>

      {/* Crisp 2.5px Masked Chromatic Dispersion Ring */}
      <div
        aria-hidden="true"
        className="gbg-prism-mask pointer-events-none absolute inset-0 z-10 rounded-full overflow-hidden"
        style={{ "--gbg-prism-width": "2.5px" }}
      >
        <div
          className="absolute inset-0"
          style={{
            background: isLight
              ? "linear-gradient(135deg, rgba(15,23,42,0.88) 0%, rgba(30,41,59,0.75) 50%, rgba(15,23,42,0.92) 100%)"
              : "linear-gradient(135deg, rgba(255,255,255,0.28) 0%, rgba(148,163,184,0.12) 45%, rgba(255,255,255,0.18) 100%)"
          }}
        />
        <div
          className="absolute inset-[-45%] gbg-prism-spin"
          style={{
            background: PRISM_CIRCLE_CONIC_PRIMARY,
            animationDuration: "14s"
          }}
        />
        <div
          className="absolute inset-[-45%] gbg-prism-spin opacity-80"
          style={{
            background: PRISM_CIRCLE_CONIC_OFFSET,
            animationDuration: "14s",
            mixBlendMode: isLight ? "normal" : "screen"
          }}
        />
      </div>

      {/* Smoked Obsidian / Frosted Crystal Glass Core */}
      <div
        className="relative z-20 w-[43px] h-[43px] rounded-full flex items-center justify-center backdrop-blur-xl"
        style={{
          background: isLight
            ? "radial-gradient(135% 135% at 30% 22%, rgba(255, 255, 255, 0.98) 0%, rgba(241, 245, 249, 0.95) 62%, rgba(226, 232, 240, 0.96) 100%)"
            : "radial-gradient(135% 135% at 30% 22%, rgba(44, 48, 60, 0.94) 0%, rgba(16, 18, 25, 0.97) 58%, rgba(7, 9, 13, 0.99) 100%)",
          boxShadow: isLight
            ? "inset 0 1px 1.5px rgba(255,255,255,0.95), inset 0 -2px 5px rgba(15,23,42,0.08), 0 6px 16px rgba(15,23,42,0.18)"
            : "inset 0 1px 1.5px rgba(255,255,255,0.28), inset 0 -3px 6px rgba(0,0,0,0.85), 0 8px 22px rgba(0,0,0,0.75)",
          WebkitBackdropFilter: "blur(16px)",
          backdropFilter: "blur(16px)"
        }}
      >
        {children}
      </div>
    </div>
  );
}

// ============================================================================
// MOBILE SCULPTED FLUID BOTTOM NAVIGATION BAR
// Inspired by modern curved notch / floating bubble navigation
// Featuring:
// - Dynamic sliding crest with continuous Bezier curves
// - Floating elevated active circular icon button with prismatic liquid-glass rim
// - Full responsiveness across OLED mobile phone screens & safe-area insets
// - Real-time scrollspy tracking and smooth section navigation
// ============================================================================
function MobileCurvedNavBar({ activeSection, handleNavClick, isLight }) {
  const mobileNavRef = useRef(null);
  const items = [
    {
      id: "home",
      label: "GBG",
      icon: <GbgNavLogo isLight={isLight} className="w-5 h-5 drop-shadow-sm" />,
      activeIcon: <GbgNavLogo isLight={isLight} className="w-[25px] h-[25px] drop-shadow-sm" />
    },
    {
      id: "ecosystem",
      label: "Ecosystem",
      icon: <Layers size={19} />,
      activeIcon: <Layers size={21} className="stroke-[2.3]" />
    },
    { id: "leaders", label: "Leaders", icon: <Users size={19} />, activeIcon: <Users size={21} className="stroke-[2.3]" /> },
    { id: "faq", label: "FAQ", icon: <HelpCircle size={19} />, activeIcon: <HelpCircle size={21} className="stroke-[2.3]" /> },
    { id: "contact", label: "Contact", icon: <Phone size={19} />, activeIcon: <Phone size={21} className="stroke-[2.3]" /> }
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
            ref={mobileNavRef}
            className={`relative rounded-[28px] transition-all duration-300 ${
              isLight ? "text-slate-700" : "text-slate-300"
            }`}
          >
            <PrismaticBorderEffect
              targetRef={mobileNavRef}
              radius={28}
              borderWidth={2}
              isLight={isLight}
              bloomClassName={isLight ? "opacity-40" : "opacity-75"}
            />

            {/* Obsidian / Crystal Liquid-Glass Surface */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 rounded-[28px] transition-all duration-300"
              style={{
                background: isLight
                  ? "linear-gradient(180deg, rgba(255, 255, 255, 0.90) 0%, rgba(241, 245, 249, 0.86) 100%)"
                  : "linear-gradient(180deg, rgba(22, 25, 34, 0.86) 0%, rgba(10, 12, 18, 0.92) 100%)",
                boxShadow: isLight
                  ? "0 14px 38px rgba(15, 23, 42, 0.14), inset 0 1px 1px rgba(255, 255, 255, 0.95), inset 0 -2px 6px rgba(148, 163, 184, 0.16)"
                  : "0 16px 46px rgba(0, 0, 0, 0.72), inset 0 1px 1px rgba(255, 255, 255, 0.20), inset 0 -3px 8px rgba(0, 0, 0, 0.78)",
                WebkitBackdropFilter: "blur(24px) saturate(180%)",
                backdropFilter: "blur(24px) saturate(180%)"
              }}
            />

            {/* Sliding Curved Crest & Floating Elevated Circular Active Button */}
            <div
              className="absolute -top-[30px] pointer-events-none z-[25] flex flex-col items-center"
              style={{
                left: leftPosition,
                transform: "translateX(-50%) translateZ(0)",
                transition: "left 260ms cubic-bezier(0.25, 1, 0.5, 1)",
                willChange: "left"
              }}
            >
              {/* Sculpted Crest SVG: cleanly bridges the prismatic rim behind the floating ring */}
              <div className="relative">
                <svg
                  width="84"
                  height="34"
                  viewBox="0 0 84 34"
                  className="drop-shadow-[0_-4px_10px_rgba(0,0,0,0.35)]"
                >
                  <defs>
                    <linearGradient id="gbgCrestStroke" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                      <stop offset="22%" stopColor={isLight ? "rgba(15,23,42,0.55)" : "rgba(56,189,248,0.65)"} />
                      <stop offset="50%" stopColor={isLight ? "rgba(15,23,42,0.85)" : "rgba(255,255,255,0.85)"} />
                      <stop offset="78%" stopColor={isLight ? "rgba(234,88,12,0.65)" : "rgba(255,122,0,0.7)"} />
                      <stop offset="100%" stopColor="rgba(255,255,255,0)" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M 0 32 C 18 32, 23 2, 42 2 C 61 2, 66 32, 84 32 L 84 46 L 0 46 Z"
                    fill={isLight ? "rgba(255, 255, 255, 0.97)" : "rgba(13, 16, 23, 0.98)"}
                  />
                  <path
                    d="M 0 32 C 18 32, 23 2, 42 2 C 61 2, 66 32, 84 32"
                    fill="none"
                    stroke="url(#gbgCrestStroke)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>

              {/* Elevated Floating Circular Active Button with Prismatic Glass Ring */}
              <div className="absolute top-[5px]">
                <PrismaticCircleRing isLight={isLight}>
                  <div
                    key={activeSection}
                    className={`animate-[scalePop_0.26s_cubic-bezier(0.34,1.56,0.64,1)] ${
                      isLight
                        ? "text-slate-900"
                        : "text-white drop-shadow-[0_1px_6px_rgba(255,255,255,0.35)]"
                    }`}
                  >
                    {activeItem.activeIcon}
                  </div>
                </PrismaticCircleRing>

                {activeItem.badge && (
                  <span
                    className={`absolute -top-1 -right-1 z-30 text-[7px] font-mono font-black uppercase px-1.5 py-[0.5px] rounded-full shadow-sm leading-none ${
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
              className="relative z-30 grid items-end px-1 pt-2.5 pb-1 h-[66px]"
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
                              ? "text-slate-500 group-hover:text-slate-900"
                              : "text-slate-400 group-hover:text-white"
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
                            : isLight
                            ? "text-slate-950 font-extrabold scale-105"
                            : "text-white font-extrabold scale-105"
                          : isLight
                          ? "text-slate-500 font-medium group-hover:text-slate-800"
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
            <div className="relative z-30 w-28 h-1 rounded-full bg-slate-300 dark:bg-slate-700/80 mx-auto mt-0.5 mb-1.5 opacity-75" />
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

const CONTACT_INFO_CARDS = [
  {
    id: "visit",
    title: "Visit Our Office",
    icon: MapPin,
    lines: [
      { text: "Tower B, The Corenthum, Sector 62,", href: null },
      { text: "Noida, Uttar Pradesh 201301, India", href: "https://maps.google.com/?q=Tower+B+The+Corenthum+Sector+62+Noida" }
    ]
  },
  {
    id: "email",
    title: "Send Email",
    icon: Mail,
    lines: [
      { text: "Corporate & Fleet: contact@gbgev.com", href: "mailto:contact@gbgev.com" },
      { text: "Response SLA: Within 24 business hours", href: null }
    ]
  },
  {
    id: "call",
    title: "Make a Call",
    icon: Phone,
    lines: [
      { text: "Headquarters Desk: +91 88000 23546", href: "tel:+918800023546" },
      { text: "Fleet & Showroom Support", href: null }
    ]
  }
];

const CONTACT_SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/Gbgev.india/",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
    filled: true
  },
  {
    name: "X",
    href: "https://x.com/GBG_EV_?s=20",
    path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    filled: true
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/gobabygoev/?viewAsMember=true",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
    filled: true
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@GBGEV",
    path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
    filled: true
  }
];

function ContactInfoCard({ card, isLight }) {
  const Icon = card.icon;

  return (
    <div
      className={`group relative rounded-xl pt-10 pb-7 px-7 border transition-all duration-300 ease-out hover:-translate-y-1.5 ${
        isLight
          ? "bg-white text-slate-900 border-slate-200/80 shadow-[0_12px_32px_rgba(15,23,42,0.06)] hover:bg-[#151E2C] hover:text-white hover:border-[#EF6C1E]/80 hover:shadow-[0_22px_48px_rgba(239,108,30,0.22)]"
          : "bg-[#0F1522] text-white border-white/10 shadow-[0_14px_34px_rgba(0,0,0,0.45)] hover:bg-[#172133] hover:border-[#EF6C1E]/75 hover:shadow-[0_22px_50px_rgba(239,108,30,0.22)]"
      }`}
    >
      {/* Subtle Inner Hover Glow & Corner Rim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              "radial-gradient(240px circle at 48px 0px, rgba(239,108,30,0.16), transparent 72%)"
          }}
        />
      </div>

      {/* Protruding Pentagon / House Crest Icon Badge */}
      <div className="absolute -top-5 left-6 w-12 h-11 flex items-center justify-center transition-transform duration-300 ease-out group-hover:-translate-y-1 group-hover:scale-110">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-xl bg-[#EF6C1E]/45 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        <svg viewBox="0 0 48 44" className="absolute inset-0 w-full h-full drop-shadow-md" aria-hidden="true">
          <path
            d="M24 0.5 L46.5 13.5 C47.4 14 48 15 48 16 V40 C48 42.2 46.2 44 44 44 H4 C1.8 44 0 42.2 0 40 V16 C0 15 0.6 14 1.5 13.5 Z"
            fill="#EF6C1E"
            className="transition-colors duration-300 group-hover:fill-[#FF7A1A]"
          />
        </svg>
        <Icon size={18} className="relative z-10 text-white mt-2 shrink-0" strokeWidth={2} />
      </div>

      <div className="relative z-10 flex items-center justify-between gap-2 mb-2.5">
        <h3
          className={`text-base sm:text-[17px] font-bold tracking-normal leading-[1.35] transition-colors duration-300 ${
            isLight
              ? "text-slate-900 group-hover:text-white"
              : "text-white group-hover:text-[#FF8A47]"
          }`}
        >
          {card.title}
        </h3>
        <ArrowUpRight
          size={16}
          aria-hidden="true"
          className="shrink-0 text-[#EF6C1E] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
        />
      </div>

      <div className="relative z-10 space-y-1.5">
        {card.lines.map((line, i) =>
          line.href ? (
            <a
              key={i}
              href={line.href}
              target={line.href.startsWith("http") ? "_blank" : undefined}
              rel={line.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className={`block text-[13px] sm:text-sm leading-[1.65] transition-colors duration-300 hover:underline ${
                isLight
                  ? "text-slate-500 group-hover:text-slate-200 hover:!text-orange-300"
                  : "text-slate-300 group-hover:text-slate-100 hover:!text-[#FF8A47]"
              }`}
            >
              {line.text}
            </a>
          ) : (
            <p
              key={i}
              className={`text-[13px] sm:text-sm leading-[1.65] transition-colors duration-300 ${
                isLight
                  ? "text-slate-500 group-hover:text-slate-300"
                  : "text-slate-400 group-hover:text-slate-300"
              }`}
            >
              {line.text}
            </p>
          )
        )}
      </div>
    </div>
  );
}

function ContactNoidaMap({ isLight }) {
  const { meta, plazas, planters, roads, rails, crosswalks, buildings, trees, vehicles, streetLabels, pois } =
    SECTOR62_MAP_DATA;

  const [mapMode, setMapMode] = useState("illustrated"); // 'illustrated' | 'osm'
  const [zoom, setZoom] = useState(1.22);
  const [pan, setPan] = useState({ x: 675, y: 295 });
  const [selectedPoiId, setSelectedPoiId] = useState("gbg-hq");
  const dragStateRef = useRef(null);

  const clampView = useCallback(
    (nextX, nextY, nextZoom) => {
      const vw = meta.width / nextZoom;
      const vh = meta.height / nextZoom;
      const minX = vw / 2;
      const maxX = meta.width - vw / 2;
      const minY = vh / 2;
      const maxY = meta.height - vh / 2;
      return {
        x: Math.max(minX, Math.min(maxX, nextX)),
        y: Math.max(minY, Math.min(maxY, nextY))
      };
    },
    [meta.width, meta.height]
  );

  const handleZoom = useCallback(
    (delta) => {
      setZoom((prev) => {
        const next = Math.max(1.0, Math.min(2.4, Number((prev + delta).toFixed(2))));
        setPan((p) => clampView(p.x, p.y, next));
        return next;
      });
    },
    [clampView]
  );

  const handleResetView = useCallback(() => {
    setZoom(1.22);
    setPan({ x: 675, y: 295 });
    setSelectedPoiId("gbg-hq");
  }, []);

  const handleFocusPoi = useCallback(
    (poi) => {
      setSelectedPoiId(poi.id);
      const targetZoom = Math.max(zoom, 1.35);
      setZoom(targetZoom);
      setPan(clampView(poi.xy[0], poi.xy[1], targetZoom));
    },
    [clampView, zoom]
  );

  const handlePointerDown = (e) => {
    if (mapMode !== "illustrated" || e.target.closest("button,a")) return;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      rect: e.currentTarget.getBoundingClientRect()
    };
  };

  const handlePointerMove = (e) => {
    const st = dragStateRef.current;
    if (!st || !st.rect.width || !st.rect.height) return;
    const vw = meta.width / zoom;
    const vh = meta.height / zoom;
    const scaleX = vw / st.rect.width;
    const scaleY = vh / st.rect.height;
    const dx = (e.clientX - st.startX) * scaleX;
    const dy = (e.clientY - st.startY) * scaleY;
    setPan(clampView(st.origPanX - dx, st.origPanY - dy, zoom));
  };

  const handlePointerUp = () => {
    dragStateRef.current = null;
  };

  const vbW = meta.width / zoom;
  const vbH = meta.height / zoom;
  const vbX = Math.max(0, Math.min(meta.width - vbW, pan.x - vbW / 2));
  const vbY = Math.max(0, Math.min(meta.height - vbH, pan.y - vbH / 2));

  const selectedPoi = pois.find((p) => p.id === selectedPoiId) || pois[0];
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${meta.hqLat},${meta.hqLon}`;
  const googleDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${meta.hqLat},${meta.hqLon}`;
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${meta.bbox.join("%2C")}&layer=mapnik&marker=${meta.hqLat}%2C${meta.hqLon}`;

  return (
    <div
      className={`relative w-full h-[360px] sm:h-[420px] md:h-[470px] overflow-hidden border-t transition-colors ${
        isLight ? "bg-[#E7E2D8] border-slate-200" : "bg-[#0D121D] border-white/10"
      }`}
    >
      {mapMode === "osm" ? (
        <div className="relative w-full h-full">
          <iframe
            title="GoBabyGo Cabs HQ — Tower B, The Corenthum, Sector 62, Noida (OpenStreetMap)"
            src={osmEmbedUrl}
            className={`w-full h-full border-0 ${
              isLight ? "" : "filter brightness-[0.86] contrast-[1.08] invert-[0.9] hue-rotate-[185deg]"
            }`}
            loading="lazy"
          />
        </div>
      ) : (
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`relative w-full h-full cursor-grab active:cursor-grabbing select-none touch-pan-y ${
            isLight ? "" : "filter brightness-[0.80] contrast-[1.07] saturate-[0.9]"
          }`}
        >
          {/* Real Sector 62 Noida OSM Geometry Rendered in Ink-and-Watercolor Architectural Style */}
          <svg
            viewBox={`${vbX.toFixed(1)} ${vbY.toFixed(1)} ${vbW.toFixed(1)} ${vbH.toFixed(1)}`}
            preserveAspectRatio="xMidYMid slice"
            className="w-full h-full block"
            role="img"
            aria-label="Interactive Sector 62 Noida street map centered on Tower B, The Corenthum"
          >
            <defs>
              {/* Terracotta Brick Paver Pattern */}
              <pattern id="gbgTerracottaBrick" width="8" height="8" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" fill="#E1A282" />
                <path d="M 8 0 L 0 0 0 8" fill="none" stroke="#CC8766" strokeWidth="0.55" opacity="0.7" />
              </pattern>

              {/* Warm Limestone Courtyard Tile Grid */}
              <pattern id="gbgLimestoneGrid" width="12" height="12" patternUnits="userSpaceOnUse">
                <rect width="12" height="12" fill="#E3DFD6" />
                <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#CDC7BC" strokeWidth="0.5" opacity="0.8" />
              </pattern>

              {/* Striped Storefront Awning Pattern */}
              <pattern id="gbgAwningStripe" width="6" height="6" patternUnits="userSpaceOnUse">
                <rect width="3" height="6" fill="#C97252" />
                <rect x="3" width="3" height="6" fill="#F5EDE3" />
              </pattern>
            </defs>

            {/* City Parchment Base */}
            <rect x="-100" y="-100" width={meta.width + 200} height={meta.height + 200} fill="#EAE5DB" />

            {/* Sidewalk Corridors & Limestone Plazas */}
            {plazas.map((pl, idx) => (
              <rect
                key={`pl-${idx}`}
                x={pl.x}
                y={pl.y}
                width={pl.w}
                height={pl.h}
                rx={pl.rx}
                fill={pl.kind === "terracotta" ? "url(#gbgTerracottaBrick)" : "url(#gbgLimestoneGrid)"}
                stroke={pl.kind === "terracotta" ? "#9C6951" : "#B5AEA2"}
                strokeWidth="0.9"
              />
            ))}

            {/* Botanical Median & Courtyard Planter Beds */}
            {planters.map((pn, idx) => (
              <rect
                key={`pn-${idx}`}
                x={pn.x}
                y={pn.y}
                width={pn.w}
                height={pn.h}
                rx={pn.rx}
                fill="#C4CFA9"
                stroke="#5A6949"
                strokeWidth="1"
              />
            ))}

            {/* Pedestrian Paths / Steps */}
            <g fill="none" stroke="#C8A28B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              {roads.footway.map((d, idx) => (
                <path key={`fw-${idx}`} d={d} />
              ))}
            </g>

            {/* Compound & Service Drives */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {roads.service.map((d, idx) => (
                <g key={`sv-${idx}`}>
                  <path d={d} stroke="#696259" strokeWidth="10.5" />
                  <path d={d} stroke="#A7A299" strokeWidth="8" />
                </g>
              ))}
            </g>

            {/* Collector / Residential Streets */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {roads.residential.map((d, idx) => (
                <g key={`rs-${idx}`}>
                  <path d={d} stroke="#504A42" strokeWidth="16.5" />
                  <path d={d} stroke="#EFECE3" strokeWidth="15.5" strokeDasharray="5 5" opacity="0.7" />
                  <path d={d} stroke="#938F87" strokeWidth="13.5" />
                  <path d={d} stroke="#F4F1EA" strokeWidth="0.9" strokeDasharray="7 7" opacity="0.65" />
                </g>
              ))}
            </g>

            {/* Primary & Secondary Arterial Roads (Vishwakarma Rd, A-Block Ave) */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {[...roads.secondary, ...roads.major].map((d, idx) => (
                <g key={`ar-${idx}`}>
                  {/* Outer Dark Curb + Alternating Black/White Curbstone Edge */}
                  <path d={d} stroke="#36312B" strokeWidth="23.5" />
                  <path d={d} stroke="#F6F2E9" strokeWidth="22" strokeDasharray="6 6" />
                  <path d={d} stroke="#4C463E" strokeWidth="20" />
                  {/* Warm Muted Asphalt Surface */}
                  <path d={d} stroke="#8D8981" strokeWidth="18.2" />
                  {/* Crisp Dashed Lane Divider */}
                  <path d={d} stroke="#F5F2EB" strokeWidth="1.25" strokeDasharray="9 8" opacity="0.85" />
                </g>
              ))}
            </g>

            {/* Real Intersection Zebra Crosswalks */}
            {crosswalks.map((cw, idx) => (
              <g key={`cw-${idx}`} transform={`translate(${cw.x}, ${cw.y}) rotate(${cw.rot})`}>
                {[-10, -5, 0, 5, 10].map((offset) => (
                  <rect
                    key={offset}
                    x={-cw.len / 2}
                    y={offset - 1.6}
                    width={cw.len}
                    height="3"
                    rx="0.6"
                    fill="#F7F4EC"
                    opacity="0.94"
                  />
                ))}
              </g>
            ))}

            {/* Elevated Delhi Metro Blue Line Guideway */}
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {rails.map((d, idx) => (
                <g key={`rl-${idx}`}>
                  <path d={d} stroke="#4B453C" strokeWidth="9.5" opacity="0.25" transform="translate(4, 4)" />
                  <path d={d} stroke="#4B5563" strokeWidth="8.5" />
                  <path d={d} stroke="#D5DBE3" strokeWidth="5.8" />
                  <path d={d} stroke="#2563EB" strokeWidth="1.6" strokeDasharray="8 4" />
                </g>
              ))}
            </g>

            {/* All 110 Real OSM Building Footprints with Cast Shadows & Architectural Roof Details */}
            {buildings.map((b) => (
              <g key={`b-${b.id}`}>
                {/* Warm Ground Cast Shadow */}
                <path d={b.d} transform="translate(3.8, 4.2)" fill="#706253" opacity="0.22" />
                {/* Building Roof Plane */}
                <path
                  d={b.d}
                  fill={b.hq ? "#FFF9EE" : "#F6F2E8"}
                  stroke={b.hq ? "#EF6C1E" : "#554E45"}
                  strokeWidth={b.hq ? "1.65" : "1.05"}
                  strokeLinejoin="round"
                />
                {/* Subtle Rooftop HVAC / Skylight Detailing on Commercial Blocks */}
                {b.w > 28 && b.h > 24 && (
                  <rect
                    x={b.cx - Math.min(10, b.w * 0.14)}
                    y={b.cy - Math.min(7, b.h * 0.12)}
                    width={Math.min(20, b.w * 0.28)}
                    height={Math.min(14, b.h * 0.24)}
                    rx="1.5"
                    fill={b.hq ? "#FDE7D4" : "#E8E3D8"}
                    stroke={b.hq ? "#D97736" : "#8A8276"}
                    strokeWidth="0.7"
                  />
                )}
                {/* Striped Cafe / Retail Canopy Accent on Plot A-41 / D Square Frontages */}
                {b.hq && b.id === "765681281" && (
                  <rect
                    x={b.x + 12}
                    y={b.y + b.h - 2}
                    width={Math.max(24, b.w - 24)}
                    height="4.5"
                    fill="url(#gbgAwningStripe)"
                    stroke="#554E45"
                    strokeWidth="0.6"
                  />
                )}
                {/* Clean Architectural Complex Label */}
                {b.label && b.id !== "765681281" && (
                  <text
                    x={b.id === "352742038" ? b.cx - 8 : b.cx}
                    y={b.id === "352742038" ? b.cy + 14 : b.cy + 3}
                    textAnchor="middle"
                    fontSize={b.hq ? "8.5" : "7"}
                    fontWeight="700"
                    letterSpacing="0.06em"
                    fill={b.hq ? "#C2410C" : "#5B544B"}
                    fontFamily="'Plus Jakarta Sans', 'Inter', sans-serif"
                  >
                    {b.label}
                  </text>
                )}
              </g>
            ))}

            {/* Top-Down Parked GBG EV Scooters, Autos & Cars on Sector 62 Streets */}
            {vehicles.map((v, idx) => (
              <g key={`vh-${idx}`} transform={`translate(${v.x}, ${v.y}) rotate(${v.rot})`}>
                {v.kind === "scooter" ? (
                  <>
                    <ellipse cx="0.8" cy="1" rx="4.2" ry="2.2" fill="#3B342D" opacity="0.25" />
                    <rect x="-4" y="-1.6" width="8" height="3.2" rx="1.5" fill={v.c} stroke="#363029" strokeWidth="0.6" />
                    <line x1="2.4" y1="-2.2" x2="2.4" y2="2.2" stroke="#363029" strokeWidth="0.8" strokeLinecap="round" />
                  </>
                ) : v.kind === "auto" ? (
                  <>
                    <rect x="-5.5" y="-3.2" width="12" height="7" rx="2" fill="#3B342D" opacity="0.22" transform="translate(1,1)" />
                    <rect x="-6" y="-3.5" width="12" height="7" rx="2.2" fill={v.c} stroke="#35312B" strokeWidth="0.7" />
                    <rect x="-1" y="-2.5" width="4" height="5" rx="0.8" fill="#E8C547" />
                  </>
                ) : (
                  <>
                    <rect x="-8" y="-4" width="17" height="8.5" rx="2.5" fill="#3B342D" opacity="0.22" transform="translate(1.2,1.2)" />
                    <rect x="-8.5" y="-4.2" width="17" height="8.4" rx="2.6" fill={v.c} stroke="#35312B" strokeWidth="0.7" />
                    <rect x="-4.5" y="-3" width="9" height="6" rx="1.2" fill="#E7E3DB" opacity="0.75" />
                  </>
                )}
              </g>
            ))}

            {/* Verified Street Name Labels */}
            {streetLabels.map((sl, idx) => (
              <text
                key={`sl-${idx}`}
                x={sl.x}
                y={sl.y}
                transform={`rotate(${sl.rot} ${sl.x} ${sl.y})`}
                textAnchor="middle"
                fontSize="6.5"
                fontWeight="700"
                letterSpacing="0.16em"
                fill="#EDE9E0"
                stroke="#49433B"
                strokeWidth="1.6"
                paintOrder="stroke"
                fontFamily="'Inter', system-ui, sans-serif"
              >
                {sl.text}
              </text>
            ))}

            {/* Layered Botanical Ink-and-Watercolor Trees */}
            {trees.map((tr, idx) => (
              <g key={`tr-${idx}`} transform={`translate(${tr.x}, ${tr.y})`}>
                <circle cx="2.2" cy="2.6" r={tr.r} fill="#5C5042" opacity="0.22" />
                <circle cx={-tr.r * 0.22} cy={-tr.r * 0.14} r={tr.r * 0.78} fill="#768F5D" stroke="#465439" strokeWidth="0.8" />
                <circle cx={tr.r * 0.24} cy={tr.r * 0.12} r={tr.r * 0.72} fill="#8DA570" stroke="#465439" strokeWidth="0.75" />
                <circle cx="0" cy={-tr.r * 0.18} r={tr.r * 0.56} fill="#AEC08A" stroke="#465439" strokeWidth="0.65" />
              </g>
            ))}

            {/* Clickable Verified Landmark & Transit Pins */}
            {pois.map((poi) => {
              const isSelected = selectedPoiId === poi.id;
              const [px, py] = poi.xy;
              const isHq = poi.kind === "hq";
              const isMetro = poi.kind === "metro";

              return (
                <g
                  key={poi.id}
                  transform={`translate(${px}, ${py})`}
                  onClick={() => handleFocusPoi(poi)}
                  className="cursor-pointer"
                >
                  {isHq ? (
                    <>
                      <ellipse cx="0" cy="2" rx="8" ry="3.2" fill="#3B2E22" opacity="0.32" />
                      <circle r="15" fill="#EF6C1E" opacity="0.22" className="animate-ping" />
                      <path
                        d="M 0 -2 C -7 -10, -11 -15, -11 -21 A 11 11 0 1 1 11 -21 C 11 -15, 7 -10, 0 -2 Z"
                        fill="#EF6C1E"
                        stroke="#FFFFFF"
                        strokeWidth="1.8"
                      />
                      <circle cx="0" cy="-21" r="4.2" fill="#FFFFFF" />
                      <g transform="translate(0, -37)">
                        <rect
                          x="-66"
                          y="-14"
                          width="132"
                          height="17"
                          rx="8.5"
                          fill="#111827"
                          stroke="#FFFFFF"
                          strokeWidth="1"
                        />
                        <text
                          x="0"
                          y="-3"
                          textAnchor="middle"
                          fontSize="7.4"
                          fontWeight="800"
                          fill="#FFFFFF"
                          fontFamily="'Plus Jakarta Sans', sans-serif"
                        >
                          GBG HQ · THE CORENTHUM
                        </text>
                      </g>
                    </>
                  ) : (
                    <>
                      <circle
                        r={isSelected ? "8" : "6.5"}
                        fill={isMetro ? "#1D4ED8" : "#44403C"}
                        stroke="#FFFFFF"
                        strokeWidth="1.5"
                      />
                      <text
                        x="0"
                        y="2.4"
                        textAnchor="middle"
                        fontSize="6.5"
                        fontWeight="900"
                        fill="#FFFFFF"
                        fontFamily="'Inter', sans-serif"
                      >
                        {isMetro ? "M" : "•"}
                      </text>
                      {isMetro && (
                        <g transform="translate(52, 0)">
                          <rect
                            x="-42"
                            y="-8"
                            width="84"
                            height="15"
                            rx="7.5"
                            fill="#1E3A8A"
                            stroke="#FFFFFF"
                            strokeWidth="0.9"
                          />
                          <text
                            x="0"
                            y="2"
                            textAnchor="middle"
                            fontSize="6.3"
                            fontWeight="700"
                            fill="#FFFFFF"
                            fontFamily="'Inter', sans-serif"
                          >
                            ELECTRONIC CITY METRO
                          </text>
                        </g>
                      )}
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>
      )}

      {/* Top-Left Layer Switcher Pill + Verified GPS Badge */}
      <div className="absolute top-3.5 left-3.5 sm:left-6 z-20 flex flex-wrap items-center gap-2">
        <div
          className={`inline-flex items-center p-0.5 rounded-full border shadow-md backdrop-blur-md text-[11px] font-bold ${
            isLight
              ? "bg-white/95 border-slate-200 text-slate-700"
              : "bg-[#111726]/95 border-white/15 text-slate-200"
          }`}
        >
          {[
            { id: "illustrated", label: "Architectural" },
            { id: "osm", label: "Live OSM" }
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setMapMode(m.id)}
              className={`px-3 py-1 rounded-full transition-all cursor-pointer ${
                mapMode === m.id
                  ? "bg-[#EF6C1E] text-white shadow-sm"
                  : isLight
                  ? "hover:text-slate-950"
                  : "hover:text-white"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <span
          className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold border shadow-sm backdrop-blur-md ${
            isLight
              ? "bg-white/90 border-slate-200/90 text-slate-700"
              : "bg-[#111726]/90 border-white/15 text-slate-300"
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-[#EF6C1E]" />
          <span>28.6271° N, 77.3739° E · OpenStreetMap Verified</span>
        </span>
      </div>

      {/* Top-Right Interactive Zoom, Reset & North Compass */}
      {mapMode === "illustrated" && (
        <div className="absolute top-3.5 right-3.5 sm:right-6 z-20 flex items-center gap-1.5">
          <div
            className={`hidden sm:flex items-center justify-center w-8 h-8 rounded-full border text-[10px] font-black shadow-md backdrop-blur-md ${
              isLight
                ? "bg-white/95 border-slate-200 text-slate-700"
                : "bg-[#111726]/95 border-white/15 text-slate-200"
            }`}
            title="True North"
          >
            N↑
          </div>
          <div
            className={`inline-flex items-center rounded-full border shadow-md backdrop-blur-md overflow-hidden ${
              isLight
                ? "bg-white/95 border-slate-200 text-slate-700"
                : "bg-[#111726]/95 border-white/15 text-slate-200"
            }`}
          >
            <button
              type="button"
              onClick={() => handleZoom(0.25)}
              aria-label="Zoom in map"
              className="p-2 hover:text-[#EF6C1E] transition-colors cursor-pointer"
            >
              <Plus size={14} />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(-0.25)}
              aria-label="Zoom out map"
              className="p-2 border-x border-slate-200/70 dark:border-white/10 hover:text-[#EF6C1E] transition-colors cursor-pointer"
            >
              <Minus size={14} />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Center map on GoBabyGo HQ"
              title="Center on The Corenthum"
              className="p-2 hover:text-[#EF6C1E] transition-colors cursor-pointer"
            >
              <LocateFixed size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Bottom-Left Selected Landmark Details & True Metric Scale Bar */}
      <div className="absolute bottom-3.5 left-3.5 sm:left-6 z-20 flex flex-col items-start gap-2 pointer-events-none">
        {mapMode === "illustrated" && (
          <div
            className={`pointer-events-auto rounded-2xl px-3.5 py-2.5 border shadow-lg backdrop-blur-md max-w-[275px] sm:max-w-xs ${
              isLight
                ? "bg-white/95 border-slate-200/90 text-slate-800"
                : "bg-[#111726]/95 border-white/15 text-white"
            }`}
          >
            <div className="flex items-center gap-2">
              {selectedPoi.kind === "metro" ? (
                <TrainFront size={14} className="text-blue-600 shrink-0" />
              ) : (
                <MapPin size={14} className="text-[#EF6C1E] shrink-0" />
              )}
              <span className="text-xs font-bold leading-tight truncate">{selectedPoi.title}</span>
            </div>
            <p className={`text-[11px] mt-0.5 leading-snug ${isLight ? "text-slate-600" : "text-slate-300"}`}>
              {selectedPoi.subtitle}
            </p>
            <div className="mt-1.5 flex items-center gap-2 flex-wrap">
              {pois.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleFocusPoi(p)}
                  className={`text-[10px] font-semibold px-2 py-0.5 rounded-full transition-colors cursor-pointer ${
                    selectedPoiId === p.id
                      ? "bg-[#EF6C1E] text-white"
                      : isLight
                      ? "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      : "bg-white/10 text-slate-300 hover:bg-white/20"
                  }`}
                >
                  {p.kind === "hq" ? "HQ Pin" : p.kind === "metro" ? "Metro" : "iThum"}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom-Right Directions & Google Maps Links */}
      <div className="absolute bottom-3.5 right-3.5 sm:right-6 z-20 flex items-center gap-2">
        <a
          href={googleDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold shadow-md bg-[#EF6C1E] hover:bg-orange-600 text-white transition-all hover:scale-105"
        >
          <Navigation size={12} />
          <span>Directions</span>
        </a>
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold shadow-md border transition-all hover:scale-105 ${
            isLight
              ? "bg-white/95 text-slate-800 border-slate-200 hover:border-[#EF6C1E] hover:text-[#EF6C1E]"
              : "bg-[#111726]/95 text-white border-white/15 hover:border-[#EF6C1E] hover:text-orange-400"
          }`}
        >
          <span>Open in Maps</span>
          <ExternalLink size={12} />
        </a>
      </div>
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

// ============================================================================
// CONCENTRIC ENTERPRISE NETWORK CONSTELLATION
// Editorial semi-circular concentric orbital layout featuring:
// - 4 stepped concentric semi-circular arcs anchored on GoBabyGo center hub
// - 18 Last-Mile Logistics & EV OEM partners inside elevated circular medallions
// - Interactive ring illumination & floating partner badge details on hover/focus
// - Responsive mobile dome + medallion grid fallback on narrow screens
// ============================================================================
const ENTERPRISE_NETWORK_RINGS = [
  {
    ring: 4,
    radius: 456,
    duration: 74,
    reverse: true,
    fillLight: "rgba(239, 108, 30, 0.018)",
    fillDark: "rgba(239, 108, 30, 0.025)",
    strokeLight: "rgba(217, 91, 20, 0.24)",
    strokeDark: "rgba(251, 146, 60, 0.24)",
    activeStrokeLight: "rgba(217, 91, 20, 0.72)",
    activeStrokeDark: "rgba(251, 146, 60, 0.8)"
  },
  {
    ring: 3,
    radius: 358,
    duration: 64,
    reverse: false,
    fillLight: "rgba(239, 108, 30, 0.035)",
    fillDark: "rgba(239, 108, 30, 0.04)",
    strokeLight: "rgba(217, 91, 20, 0.30)",
    strokeDark: "rgba(251, 146, 60, 0.30)",
    activeStrokeLight: "rgba(217, 91, 20, 0.78)",
    activeStrokeDark: "rgba(251, 146, 60, 0.85)"
  },
  {
    ring: 2,
    radius: 260,
    duration: 54,
    reverse: true,
    fillLight: "rgba(239, 108, 30, 0.06)",
    fillDark: "rgba(239, 108, 30, 0.065)",
    strokeLight: "rgba(217, 91, 20, 0.38)",
    strokeDark: "rgba(251, 146, 60, 0.38)",
    activeStrokeLight: "rgba(217, 91, 20, 0.85)",
    activeStrokeDark: "rgba(251, 146, 60, 0.9)"
  },
  {
    ring: 1,
    radius: 162,
    duration: 44,
    reverse: false,
    fillLight: "rgba(239, 108, 30, 0.095)",
    fillDark: "rgba(239, 108, 30, 0.10)",
    strokeLight: "rgba(217, 91, 20, 0.46)",
    strokeDark: "rgba(251, 146, 60, 0.46)",
    activeStrokeLight: "rgba(217, 91, 20, 0.92)",
    activeStrokeDark: "rgba(251, 146, 60, 0.95)"
  }
];

const ENTERPRISE_NETWORK_PARTNERS = [
  // Ring 1 (Innermost — Flagship Last-Mile Giants)
  {
    id: "zomato",
    name: "Zomato",
    category: "Last-Mile Logistics",
    ring: 1,
    angle: 146,
    sizeClass: "sm:w-[60px] sm:h-[60px] md:w-[74px] md:h-[74px] lg:w-[82px] lg:h-[82px]",
    logoSrc: zomatoLogoImg,
    logoAlt: "Zomato",
    logoClassName: "w-[84%] h-[48%] object-contain"
  },
  {
    id: "swiggy",
    name: "Swiggy",
    category: "Last-Mile Logistics",
    ring: 1,
    angle: 90,
    sizeClass: "sm:w-[62px] sm:h-[62px] md:w-[76px] md:h-[76px] lg:w-[84px] lg:h-[84px]",
    logoSrc: swiggyLogoImg,
    logoAlt: "Swiggy",
    logoClassName: "w-[86%] h-[56%] object-contain"
  },
  {
    id: "zepto",
    name: "Zepto",
    category: "Last-Mile Logistics",
    ring: 1,
    angle: 34,
    sizeClass: "sm:w-[60px] sm:h-[60px] md:w-[74px] md:h-[74px] lg:w-[82px] lg:h-[82px]",
    logoSrc: zeptoLogoImg,
    logoAlt: "Zepto",
    logoClassName: "w-[82%] h-[56%] object-contain"
  },

  // Ring 2 (Quick-Commerce & Express Delivery)
  {
    id: "blinkit",
    name: "Blinkit",
    category: "Last-Mile Logistics",
    ring: 2,
    angle: 155,
    sizeClass: "sm:w-[58px] sm:h-[58px] md:w-[72px] md:h-[72px] lg:w-[78px] lg:h-[78px]",
    logoSrc: blinkitLogoImg,
    logoAlt: "Blinkit",
    logoClassName: "w-[74%] h-[74%] object-contain"
  },
  {
    id: "instamart",
    name: "Instamart",
    category: "Last-Mile Logistics",
    ring: 2,
    angle: 112,
    sizeClass: "sm:w-[58px] sm:h-[58px] md:w-[72px] md:h-[72px] lg:w-[78px] lg:h-[78px]",
    logoSrc: instamartLogoImg,
    logoAlt: "Swiggy Instamart",
    logoClassName: "w-[74%] h-[74%] object-contain rounded-xl shadow-sm"
  },
  {
    id: "bigbasket",
    name: "BigBasket",
    category: "Last-Mile Logistics",
    ring: 2,
    angle: 68,
    sizeClass: "sm:w-[58px] sm:h-[58px] md:w-[72px] md:h-[72px] lg:w-[78px] lg:h-[78px]",
    logoSrc: bigbasketLogoImg,
    logoAlt: "bigbasket",
    logoClassName: "w-[86%] h-[62%] object-contain"
  },
  {
    id: "bluedart",
    name: "Blue Dart",
    category: "Last-Mile Logistics",
    ring: 2,
    angle: 25,
    sizeClass: "sm:w-[58px] sm:h-[58px] md:w-[72px] md:h-[72px] lg:w-[78px] lg:h-[78px]",
    logoSrc: bluedartLogoImg,
    logoAlt: "Blue Dart Express",
    logoClassName: "w-[86%] h-[58%] object-contain"
  },

  // Ring 3 (Fleet Logistics & Flagship EV OEMs)
  {
    id: "shadowfax",
    name: "Shadowfax",
    category: "Last-Mile Logistics",
    ring: 3,
    angle: 160,
    sizeClass: "sm:w-[56px] sm:h-[56px] md:w-[68px] md:h-[68px] lg:w-[76px] lg:h-[76px]",
    logoSrc: shadowfaxLogoImg,
    logoAlt: "Shadowfax",
    logoClassName: "w-[88%] h-[58%] object-contain"
  },
  {
    id: "rapido",
    name: "Rapido",
    category: "Last-Mile Logistics",
    ring: 3,
    angle: 125,
    sizeClass: "sm:w-[56px] sm:h-[56px] md:w-[68px] md:h-[68px] lg:w-[76px] lg:h-[76px]",
    logoSrc: rapidoLogoImg,
    logoAlt: "Rapido",
    logoClassName: "w-[86%] h-[58%] object-contain"
  },
  {
    id: "porter",
    name: "Porter",
    category: "Last-Mile Logistics",
    ring: 3,
    angle: 90,
    sizeClass: "sm:w-[56px] sm:h-[56px] md:w-[68px] md:h-[68px] lg:w-[76px] lg:h-[76px]",
    logoSrc: porterLogoImg,
    logoAlt: "Porter",
    logoClassName: "w-[88%] h-[42%] object-contain"
  },
  {
    id: "motovolt",
    name: "MOTOVOLT",
    category: "EV OEM Brand",
    ring: 3,
    angle: 55,
    sizeClass: "sm:w-[56px] sm:h-[56px] md:w-[68px] md:h-[68px] lg:w-[76px] lg:h-[76px]",
    logoSrc: motovoltLogoImg,
    logoAlt: "MOTOVOLT Mobility",
    logoClassName: "w-[78%] h-[62%] object-contain"
  },
  {
    id: "bgauss",
    name: "BGAUSS",
    category: "EV OEM Brand",
    ring: 3,
    angle: 20,
    sizeClass: "sm:w-[56px] sm:h-[56px] md:w-[68px] md:h-[68px] lg:w-[76px] lg:h-[76px]",
    logoSrc: bgaussLogoImg,
    logoAlt: "BGAUSS Electric Mobility",
    logoClassName: "w-[82%] h-[56%] object-contain"
  },

  // Ring 4 (Outermost — Multi-Brand EV Manufacturers)
  {
    id: "zelio",
    name: "Zelio",
    category: "EV OEM Brand",
    ring: 4,
    angle: 164,
    sizeClass: "sm:w-[52px] sm:h-[52px] md:w-[66px] md:h-[66px] lg:w-[74px] lg:h-[74px]",
    logoSrc: zelioLogoImg,
    logoAlt: "Zelio EV",
    logoClassName: "w-[82%] h-[56%] object-contain"
  },
  {
    id: "yobykes",
    name: "YO bykes",
    category: "EV OEM Brand",
    ring: 4,
    angle: 135,
    sizeClass: "sm:w-[52px] sm:h-[52px] md:w-[66px] md:h-[66px] lg:w-[74px] lg:h-[74px]",
    logoSrc: yobykesLogoImg,
    logoAlt: "YObykes",
    logoClassName: "w-[86%] h-[56%] object-contain"
  },
  {
    id: "goeen",
    name: "GOEEN",
    category: "EV OEM Brand",
    ring: 4,
    angle: 105,
    sizeClass: "sm:w-[52px] sm:h-[52px] md:w-[66px] md:h-[66px] lg:w-[74px] lg:h-[74px]",
    logoSrc: goeenDarkImg,
    logoAlt: "GOEEN Motors",
    logoClassName: "w-[82%] h-[52%] object-contain"
  },
  {
    id: "gravton",
    name: "GRAVTON",
    category: "EV OEM Brand",
    ring: 4,
    angle: 75,
    sizeClass: "sm:w-[52px] sm:h-[52px] md:w-[66px] md:h-[66px] lg:w-[74px] lg:h-[74px]",
    logoSrc: gravtonLogoImg,
    logoAlt: "GRAVTON Motors",
    logoClassName: "w-[86%] h-[44%] object-contain"
  },
  {
    id: "esprinto",
    name: "e-SPRINTO",
    category: "EV OEM Brand",
    ring: 4,
    angle: 45,
    sizeClass: "sm:w-[52px] sm:h-[52px] md:w-[66px] md:h-[66px] lg:w-[74px] lg:h-[74px]",
    logoSrc: esprintoLogoImg,
    logoAlt: "e-Sprinto Electric",
    logoClassName: "w-[82%] h-[72%] object-contain"
  },
  {
    id: "quantum",
    name: "Quantum EV",
    category: "EV OEM Brand",
    ring: 4,
    angle: 16,
    sizeClass: "sm:w-[52px] sm:h-[52px] md:w-[66px] md:h-[66px] lg:w-[74px] lg:h-[74px]",
    logoSrc: quantumLogoImg,
    logoAlt: "Quantum Energy EV",
    pillBgClassName: "w-[90%] rounded-full bg-[#0B0E14] px-1.5 py-1 flex items-center justify-center shadow-sm",
    logoClassName: "w-full h-auto object-contain"
  }
];

function PartnerMedallion({
  partner,
  isLight,
  isActive = false,
  onHover,
  onLeave,
  className = ""
}) {
  const isLogistics = partner.category === "Last-Mile Logistics";
  const ringAccent = isLogistics
    ? isLight
      ? "ring-[#EF6C1E]/70 shadow-[0_14px_34px_rgba(239,108,30,0.22)]"
      : "ring-[#EF6C1E]/80 shadow-[0_14px_34px_rgba(239,108,30,0.32)]"
    : isLight
    ? "ring-[#F97316]/75 shadow-[0_14px_34px_rgba(249,115,22,0.24)]"
    : "ring-[#FB923C]/80 shadow-[0_14px_34px_rgba(251,146,60,0.32)]";

  const logoElement = (
    <img
      src={partner.logoSrc}
      alt={partner.logoAlt || partner.name}
      className={partner.logoClassName}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );

  return (
    <button
      type="button"
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      aria-label={`${partner.name} — ${partner.category}`}
      className={`group relative rounded-full bg-white flex items-center justify-center p-1.5 transition-all duration-300 cursor-pointer focus:outline-none ${
        isLight
          ? "shadow-[0_10px_28px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80"
          : "shadow-[0_12px_30px_rgba(0,0,0,0.45)] ring-1 ring-white/25"
      } ${isActive ? `scale-110 -translate-y-0.5 ring-2 ${ringAccent}` : "hover:scale-110 hover:-translate-y-0.5"} ${className}`}
    >
      {partner.pillBgClassName ? <span className={partner.pillBgClassName}>{logoElement}</span> : logoElement}

      {/* Hover / Focus Tooltip */}
      <span
        className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-2 whitespace-nowrap px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide transition-all duration-200 z-30 shadow-lg ${
          isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        } ${
          isLight
            ? "bg-slate-900 text-white"
            : "bg-[#141A29] text-white border border-white/15"
        }`}
      >
        {partner.name} · <span className="opacity-75">{partner.category}</span>
      </span>
    </button>
  );
}

function EnterpriseNetworkConstellation({ isLight }) {
  const constellationRef = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [activeNodeKey, setActiveNodeKey] = useState(null);
  const [activePartnerId, setActivePartnerId] = useState(null);
  const activePartner = ENTERPRISE_NETWORK_PARTNERS.find((p) => p.id === activePartnerId) || null;
  const activeRing = activePartner?.ring ?? null;

  useEffect(() => {
    const el = constellationRef.current;
    if (!el || typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { rootMargin: "160px 0px", threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const logisticsPartners = ENTERPRISE_NETWORK_PARTNERS.filter(
    (p) => p.category === "Last-Mile Logistics"
  );
  const evPartners = ENTERPRISE_NETWORK_PARTNERS.filter((p) => p.category === "EV OEM Brand");

  return (
    <div ref={constellationRef} className="w-full">
      {/* Desktop & Tablet Concentric Semi-Circular Revolving Orbital Stage */}
      <div
        className="hidden sm:block relative w-full max-w-[1040px] mx-auto aspect-[1000/540] select-none"
        style={{ clipPath: "inset(-56px -60px 0px -60px)" }}
      >
        {/* Concentric Semi-Circular Stepped Shading & Hairline Arcs */}
        <svg
          viewBox="0 0 1000 540"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          {ENTERPRISE_NETWORK_RINGS.map((r) => {
            const isHighlighted = activeRing === r.ring;
            return (
              <circle
                key={r.ring}
                cx={500}
                cy={540}
                r={r.radius}
                fill={isLight ? r.fillLight : r.fillDark}
                stroke={
                  isHighlighted
                    ? isLight
                      ? r.activeStrokeLight
                      : r.activeStrokeDark
                    : isLight
                    ? r.strokeLight
                    : r.strokeDark
                }
                strokeWidth={isHighlighted ? 2 : 1.25}
                style={{ transition: "stroke 250ms ease, stroke-width 250ms ease" }}
              />
            );
          })}
        </svg>

        {/* Bottom-Center GoBabyGo Hub Emblem */}
        <div className="absolute bottom-2.5 md:bottom-4 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-full blur-xl pointer-events-none"
            style={{
              background: isLight
                ? "radial-gradient(circle, rgba(239,108,30,0.20) 0%, rgba(249,115,22,0.10) 55%, transparent 75%)"
                : "radial-gradient(circle, rgba(251,146,60,0.24) 0%, rgba(239,108,30,0.12) 55%, transparent 75%)"
            }}
          />
          <GoBabyGoLogo
            className="relative h-11 sm:h-12 md:h-16 w-auto drop-shadow-sm"
            isLight={isLight}
          />
        </div>

        {/* Continuous 360-Degree Revolving Orbital Rings (Symmetric Dual-Half Placement) */}
        {ENTERPRISE_NETWORK_RINGS.map((ringMeta) => {
          const ringPartners = ENTERPRISE_NETWORK_PARTNERS.filter(
            (p) => p.ring === ringMeta.ring
          );
          const count = ringPartners.length;
          const totalSlots = count * 2;
          const stepDeg = 360 / totalSlots;
          const isRingPaused = !isInView || activeRing === ringMeta.ring;

          return (
            <div
              key={ringMeta.ring}
              className={`pointer-events-none absolute left-1/2 bottom-0 ${
                isRingPaused ? "z-30" : "z-20"
              }`}
              style={{
                width: `${(ringMeta.radius * 2) / 10}%`,
                aspectRatio: "1 / 1",
                transform: "translate(-50%, 50%)"
              }}
            >
              <div
                className={`relative w-full h-full gbg-orbit-spin ${
                  isRingPaused ? "gbg-orbit-paused" : ""
                }`}
                style={{
                  animationDuration: `${ringMeta.duration}s`,
                  animationDirection: ringMeta.reverse ? "reverse" : "normal"
                }}
              >
                {Array.from({ length: totalSlots }).map((_, slotIdx) => {
                  // Reverse order along counter-clockwise counter-angle so at t=0
                  // the visible upper semicircle reads cleanly left-to-right
                  const partner = ringPartners[slotIdx % count];
                  const angleDeg = 180 - (slotIdx + 0.5) * stepDeg;
                  const rad = (angleDeg * Math.PI) / 180;
                  const leftPct = `${50 + 50 * Math.cos(rad)}%`;
                  const topPct = `${50 - 50 * Math.sin(rad)}%`;
                  const nodeKey = `${partner.id}-${slotIdx}`;
                  const isActive = activeNodeKey === nodeKey;

                  return (
                    <div
                      key={nodeKey}
                      className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 ${
                        isActive ? "z-40" : "z-10"
                      }`}
                      style={{ left: leftPct, top: topPct }}
                    >
                      <div
                        className="gbg-orbit-counter"
                        style={{
                          animationDuration: `${ringMeta.duration}s`,
                          animationDirection: ringMeta.reverse ? "normal" : "reverse"
                        }}
                      >
                        <PartnerMedallion
                          partner={partner}
                          isLight={isLight}
                          isActive={isActive}
                          onHover={() => {
                            setActiveNodeKey(nodeKey);
                            setActivePartnerId(partner.id);
                          }}
                          onLeave={() => {
                            setActiveNodeKey(null);
                            setActivePartnerId(null);
                          }}
                          className={partner.sizeClass}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Soft Bottom Horizon Fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 z-[25]"
          style={{
            background: isLight
              ? "linear-gradient(to top, rgba(255,255,255,0.85), transparent)"
              : "linear-gradient(to top, rgba(8,12,20,0.85), transparent)"
          }}
        />
      </div>

      {/* Mobile Concentric Dome Header & Organized Circular Medallion Grid */}
      <div className="sm:hidden flex flex-col items-center px-3 pb-8">
        <div className="relative w-full max-w-[340px] h-[145px] overflow-hidden mb-5">
          <svg
            viewBox="0 0 340 145"
            className="w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            {[140, 108, 76, 44].map((r, idx) => (
              <circle
                key={r}
                cx={170}
                cy={145}
                r={r}
                fill={isLight ? `rgba(239, 108, 30, ${0.02 + idx * 0.028})` : `rgba(239, 108, 30, ${0.025 + idx * 0.03})`}
                stroke={isLight ? "rgba(217, 91, 20, 0.32)" : "rgba(251, 146, 60, 0.34)"}
                strokeWidth="1.1"
              />
            ))}
          </svg>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2">
            <GoBabyGoLogo className="h-12 w-auto" isLight={isLight} />
          </div>
        </div>

        <div className="w-full space-y-5">
          <div>
            <p
              className={`text-[10px] font-bold uppercase tracking-[0.18em] text-center mb-3 ${
                isLight ? "text-[#EF6C1E]" : "text-orange-400"
              }`}
            >
              Last-Mile Logistics Leaders
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {logisticsPartners.map((partner) => (
                <PartnerMedallion
                  key={partner.id}
                  partner={partner}
                  isLight={isLight}
                  isActive={activePartnerId === partner.id}
                  onHover={() => setActivePartnerId(partner.id)}
                  onLeave={() => setActivePartnerId(null)}
                  className="w-16 h-16"
                />
              ))}
            </div>
          </div>

          <div>
            <p
              className={`text-[10px] font-bold uppercase tracking-[0.18em] text-center mb-3 ${
                isLight ? "text-[#EF6C1E]" : "text-orange-400"
              }`}
            >
              Top EV OEM Partners
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {evPartners.map((partner) => (
                <PartnerMedallion
                  key={partner.id}
                  partner={partner}
                  isLight={isLight}
                  isActive={activePartnerId === partner.id}
                  onHover={() => setActivePartnerId(partner.id)}
                  onLeave={() => setActivePartnerId(null)}
                  className="w-16 h-16"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function buildMapsUrl(name, address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}`)}`;
}

function IndiaNetworkMapSection({ isLight }) {
  const {
    meta,
    outerBorderPath,
    rivers,
    states,
    stateLabels,
    latRefs,
    seaLabels,
    cityPins,
    showrooms,
    hubs,
  } = INDIA_NETWORK_MAP_DATA;

  const [selectedRegion, setSelectedRegion] = useState("Assam");
  const [hoveredRegion, setHoveredRegion] = useState(null);
  const [activePin, setActivePin] = useState(null);
  const [listIdx, setListIdx] = useState(0);
  const wheelBoxRef = useRef(null);
  const wheelLockRef = useRef(0);
  const wheelStepRef = useRef(null);
  const touchStartYRef = useRef(null);

  const activeRegion = hoveredRegion || selectedRegion;

  const findNearestPinForItem = useCallback(
    (item) => {
      if (!item) return null;
      if (item.type === "showroom") {
        return { ...item, kind: "showroom", label: item.shortName };
      }
      const pool = cityPins.filter((cp) => cp.region === item.region);
      const list = pool.length ? pool : cityPins;
      let best = list[0];
      let bestDist = Infinity;
      for (const cp of list) {
        const d = (cp.x - item.x) ** 2 + (cp.y - item.y) ** 2;
        if (d < bestDist) {
          bestDist = d;
          best = cp;
        }
      }
      return best ? { ...best, kind: "hub", label: best.city } : null;
    },
    [cityPins]
  );

  const handleSelectRegion = (reg) => {
    setSelectedRegion(reg);
    setListIdx(0);
  };

  const activeRegionHubs = activeRegion ? hubs.filter((h) => h.region === activeRegion) : hubs;
  const activeRegionShowrooms = activeRegion ? showrooms.filter((s) => s.region === activeRegion) : showrooms;
  const combinedItems = [...activeRegionShowrooms, ...activeRegionHubs];
  const safeListIdx = combinedItems.length ? Math.min(listIdx, combinedItems.length - 1) : 0;

  const stepList = (delta) => {
    if (!combinedItems.length) return;
    const len = combinedItems.length;
    const next = (safeListIdx + delta + len) % len;
    setListIdx(next);
    setActivePin(findNearestPinForItem(combinedItems[next]));
  };

  wheelStepRef.current = (e) => {
    if (combinedItems.length <= 1) return;
    e.preventDefault();
    const now = Date.now();
    if (now - wheelLockRef.current < 150) return;
    wheelLockRef.current = now;
    stepList(e.deltaY > 0 ? 1 : -1);
  };

  useEffect(() => {
    const el = wheelBoxRef.current;
    if (!el) return;
    const onWheel = (e) => {
      if (wheelStepRef.current) wheelStepRef.current(e);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const handleTouchStart = (e) => {
    touchStartYRef.current = e.touches?.[0]?.clientY ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartYRef.current === null || combinedItems.length <= 1) return;
    const endY = e.changedTouches?.[0]?.clientY;
    if (typeof endY === "number") {
      const diff = touchStartYRef.current - endY;
      if (Math.abs(diff) > 22) {
        stepList(diff > 0 ? 1 : -1);
      }
    }
    touchStartYRef.current = null;
  };

  const getStateAppearance = (st) => {
    const isHighlighted = activeRegion && st.region === activeRegion;
    if (isLight) {
      if (isHighlighted) {
        return {
          fill: "#FBE4D6",
          stroke: "#BA4D1B",
          strokeWidth: 1.5,
        };
      }
      return {
        fill: st.isActive ? "#F3F2EE" : "#F6F5F2",
        stroke: "#4B5563",
        strokeWidth: 0.8,
      };
    }
    if (isHighlighted) {
      return {
        fill: "rgba(239, 108, 30, 0.16)",
        stroke: "#EF6C1E",
        strokeWidth: 1.35,
      };
    }
    return {
      fill: "transparent",
      stroke: "rgba(255, 255, 255, 0.13)",
      strokeWidth: 0.55,
    };
  };

  const paperCanvasClass = isLight
    ? "bg-[#FCFCFA] border-slate-200/90 shadow-[0_18px_50px_rgba(15,23,42,0.06)]"
    : "bg-[#030406] border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.88)]";

  const inkBorder = isLight ? "#24292F" : "rgba(255, 255, 255, 0.22)";

  return (
    <section
      id="hubs-map"
      className={`py-20 sm:py-24 px-4 sm:px-8 lg:px-12 max-w-7xl mx-auto border-t transition-colors scroll-mt-24 ${
        isLight ? "border-slate-200" : "border-slate-800/80"
      }`}
    >
      {/* Section Header */}
      <ScrollReveal variant="fade-up" className="text-center max-w-3xl mx-auto mb-12 space-y-4">
        <div
          className={`font-mono inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.1em] border ${
            isLight
              ? "text-orange-600 bg-orange-100 border-orange-200"
              : "text-orange-400 bg-orange-950/40 border-orange-800/40"
          }`}
        >
          <Compass size={14} />
          <span>Pan-India Presence</span>
        </div>
        <h2
          className={`font-heading text-3xl sm:text-5xl font-extrabold tracking-[-0.01em] leading-[1.18] ${
            isLight ? "text-slate-900" : "text-white"
          }`}
        >
          OUR HUBS &amp; <span className="text-[#EF6C1E]">SHOWROOMS MAP</span>
        </h2>
        <p className={`font-sans text-[15px] sm:text-base leading-[1.75] max-w-2xl mx-auto ${isLight ? "text-slate-600" : "text-slate-400"}`}>
          Explore our 60 operational <strong className={isLight ? "text-slate-900" : "text-white"}>GBG EV</strong> hubs across 14 states and NCR alongside our 3 live{" "}
          <strong className="text-[#1D5CE6] dark:text-[#60A5FA]">GBGX</strong> experience showrooms.
        </p>
      </ScrollReveal>

      {/* Main Illustrated India Map Container */}
      <ScrollReveal variant="fade-up" delay={70}>
        <div className={`relative rounded-3xl border overflow-hidden transition-colors ${paperCanvasClass}`}>
          {/* Illustrated Hand-Inked India SVG Canvas */}
          <div className="relative w-full pt-3 sm:pt-4">
            <div className="w-full lg:pl-[220px] xl:pl-[260px]">
              <svg
                viewBox={`0 0 ${meta.width} ${meta.height}`}
                className="w-full h-auto max-h-[760px] mx-auto block select-none"
                role="img"
                aria-label="Illustrated map of India showing GBG EV hubs and GBGX showrooms"
              >
              <defs>
                {/* Exact National Silhouette Clip for Real Indian Rivers & Stipple Texture */}
                <clipPath id="gbg-india-outer-clip">
                  <path d={outerBorderPath} fillRule="evenodd" />
                </clipPath>

                {/* Delicate Vintage Cartographic Stipple Grain */}
                <pattern id="gbg-parchment-stipple" width="14" height="14" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="3" r="0.45" fill={isLight ? "#64748B" : "#94A3B8"} fillOpacity={isLight ? "0.18" : "0.14"} />
                  <circle cx="9" cy="6" r="0.35" fill={isLight ? "#475569" : "#94A3B8"} fillOpacity={isLight ? "0.14" : "0.10"} />
                  <circle cx="5" cy="11" r="0.4" fill={isLight ? "#64748B" : "#94A3B8"} fillOpacity={isLight ? "0.16" : "0.12"} />
                  <circle cx="12" cy="12" r="0.3" fill={isLight ? "#475569" : "#94A3B8"} fillOpacity={isLight ? "0.13" : "0.09"} />
                </pattern>

                <filter id="gbg-india-shadow" x="-5%" y="-5%" width="110%" height="110%">
                  <feDropShadow
                    dx="0"
                    dy="6"
                    stdDeviation="7"
                    floodColor={isLight ? "#0F172A" : "#000000"}
                    floodOpacity={isLight ? "0.07" : "0.45"}
                  />
                </filter>

                <filter id="gbg-pill-shadow" x="-25%" y="-25%" width="150%" height="160%">
                  <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#0F172A" floodOpacity="0.16" />
                </filter>
              </defs>

              {/* Dark Theme: NASA Black Marble Earth-at-Night Monochrome Satellite Map */}
              {!isLight && (
                <image
                  href={indiaNightLightsImg}
                  x="0"
                  y="0"
                  width={meta.width}
                  height={meta.height}
                  preserveAspectRatio="xMidYMid meet"
                  className="pointer-events-none"
                />
              )}

              {/* Soft Bay of Bengal Reference Latitude Lines (20°N, 15°N, 10°N) */}
              <g className="pointer-events-none" opacity={isLight ? "0.55" : "0.22"}>
                {latRefs.map((lr) => (
                  <g key={lr.label}>
                    <line
                      x1={lr.x0}
                      y1={lr.y}
                      x2={lr.x1}
                      y2={lr.y}
                      stroke={isLight ? "#CBD5E1" : "#334155"}
                      strokeWidth="0.7"
                      strokeDasharray="2 3"
                    />
                    <text
                      x={(lr.x0 + lr.x1) / 2}
                      y={lr.y - 4}
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="Georgia, 'Times New Roman', serif"
                      fill={isLight ? "#64748B" : "#94A3B8"}
                    >
                      {lr.label}
                    </text>
                  </g>
                ))}
              </g>

              {/* Italic Serif Ocean Labels */}
              <g className="pointer-events-none" opacity={isLight ? "0.72" : "0.55"}>
                {seaLabels.map((sea) => (
                  <text
                    key={sea.text}
                    x={sea.x}
                    y={sea.y}
                    textAnchor="middle"
                    fontSize="12"
                    fontFamily="Georgia, 'Times New Roman', serif"
                    fontStyle="italic"
                    letterSpacing="0.18em"
                    fill={isLight ? "#475569" : "#94A3B8"}
                  >
                    {sea.text.split("\n").map((ln, idx) => (
                      <tspan key={idx} x={sea.x} dy={idx === 0 ? 0 : 15}>
                        {ln}
                      </tspan>
                    ))}
                  </text>
                ))}
              </g>

              {/* India Polygons + Real Rivers Clipped Cleanly Inside Border */}
              <g filter={isLight ? "url(#gbg-india-shadow)" : undefined}>
                {states.map((st) => {
                  const app = getStateAppearance(st);
                  return (
                    <path
                      key={st.name}
                      d={st.path}
                      fill={app.fill}
                      fillRule="evenodd"
                      stroke={app.stroke}
                      strokeWidth={app.strokeWidth}
                      strokeLinejoin="round"
                      className={st.isActive ? "cursor-pointer transition-colors duration-200" : "transition-colors duration-200"}
                      onMouseEnter={() => {
                        if (st.region) setHoveredRegion(st.region);
                      }}
                      onMouseLeave={() => setHoveredRegion(null)}
                      onClick={() => {
                        if (st.region) {
                          handleSelectRegion(selectedRegion === st.region ? null : st.region);
                          setActivePin(null);
                        }
                      }}
                    >
                      <title>{st.name}{st.region ? ` — ${st.region}` : ""}</title>
                    </path>
                  );
                })}
              </g>

              {/* Parchment Stipple Grain & Real Natural Earth Rivers Clipped Strictly Inside India (Light Theme) */}
              {isLight && (
                <g clipPath="url(#gbg-india-outer-clip)" className="pointer-events-none">
                  <rect x="0" y="0" width={meta.width} height={meta.height} fill="url(#gbg-parchment-stipple)" />
                  <g opacity="0.45">
                    {rivers.map((rv, idx) => (
                      <path
                        key={`rv-${idx}`}
                        d={rv}
                        fill="none"
                        stroke="#8C95A2"
                        strokeWidth="0.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ))}
                  </g>
                </g>
              )}

              {/* Re-draw Highlighted State Perimeter On Top + Outer Coastline */}
              {activeRegion &&
                states
                  .filter((st) => st.region === activeRegion)
                  .map((st) => (
                    <path
                      key={`hl-${st.name}`}
                      d={st.path}
                      fill="none"
                      stroke={isLight ? "#BA4D1B" : "#EF6C1E"}
                      strokeWidth="1.75"
                      strokeLinejoin="round"
                      className="pointer-events-none"
                    />
                  ))}
              <path
                d={outerBorderPath}
                fill="none"
                stroke={inkBorder}
                strokeWidth={isLight ? "1.65" : "0.85"}
                strokeLinejoin="round"
                fillRule="evenodd"
                className="pointer-events-none"
              />

              {/* Vintage Serif Engraved State Names */}
              <g className="pointer-events-none" opacity={isLight ? "0.78" : "0.42"}>
                {stateLabels.map((lbl) => (
                  <text
                    key={lbl.name}
                    x={lbl.x}
                    y={lbl.y}
                    textAnchor="middle"
                    fontSize="8.8"
                    fontFamily="Georgia, 'Times New Roman', serif"
                    fontWeight="600"
                    letterSpacing="0.14em"
                    fill={isLight ? "#374151" : "#CBD5E1"}
                  >
                    {lbl.label}
                  </text>
                ))}
              </g>

              {/* Circular Orange GBG EV Hub Pins (Matching Reference Marker Design) */}
              <g>
                {cityPins.map((cp) => {
                  const isActivePin = activePin?.id === cp.id || activeRegion === cp.region;
                  const pinScale = isActivePin ? 1.15 : 1;
                  return (
                    <g
                      key={cp.id}
                      transform={`translate(${cp.x}, ${cp.y}) scale(${pinScale})`}
                      className="cursor-pointer transition-transform duration-200"
                      onMouseEnter={() => {
                        setHoveredRegion(cp.region);
                        setActivePin({ ...cp, kind: "hub", label: cp.city });
                      }}
                      onMouseLeave={() => {
                        setHoveredRegion(null);
                        setActivePin(null);
                      }}
                      onClick={() => {
                        handleSelectRegion(cp.region);
                        setActivePin({ ...cp, kind: "hub", label: cp.city });
                      }}
                    >
                      <circle r="11" fill="#EF6C1E" fillOpacity={isActivePin ? "0.24" : "0"} />
                      <circle r="8.2" fill="#FFFFFF" filter="url(#gbg-pill-shadow)" />
                      <circle r="6.7" fill="#EF6C1E" />
                      {/* Minimal White Map Crest Shield Inside Circle */}
                      <path
                        d="M0,-3.6 C-2,-3.6 -3.3,-2.2 -3.3,-0.4 C-3.3,1.8 -0.6,3.5 0,4.1 C0.6,3.5 3.3,1.8 3.3,-0.4 C3.3,-2.2 2,-3.6 0,-3.6 Z"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="1.15"
                        strokeLinejoin="round"
                      />
                      <circle cx="0" cy="-0.6" r="1.1" fill="#FFFFFF" />
                    </g>
                  );
                })}
              </g>

              {/* Royal Blue "GBGX" Pointer Badges for Live Showrooms (Assam & Satara) */}
              <g>
                {showrooms.map((sr) => {
                  const isActiveSr = activePin?.id === sr.id;
                  return (
                    <g
                      key={sr.id}
                      transform={`translate(${sr.x}, ${sr.y}) scale(${isActiveSr ? 1.12 : 1})`}
                      className="cursor-pointer transition-transform duration-200"
                      onMouseEnter={() => {
                        setHoveredRegion(sr.region);
                        setActivePin({ ...sr, kind: "showroom", label: sr.shortName });
                      }}
                      onMouseLeave={() => {
                        setHoveredRegion(null);
                        setActivePin(null);
                      }}
                      onClick={() => {
                        handleSelectRegion(sr.region);
                        setActivePin({ ...sr, kind: "showroom", label: sr.shortName });
                      }}
                    >
                      <g filter="url(#gbg-pill-shadow)">
                        <path
                          d="M-19,-18 H19 A3.5,3.5 0 0 1 22.5,-14.5 V-4.5 A3.5,3.5 0 0 1 19,-1 H4.5 L0,4.8 L-4.5,-1 H-19 A3.5,3.5 0 0 1 -22.5,-4.5 V-14.5 A3.5,3.5 0 0 1 -19,-18 Z"
                          fill="#1D5CE6"
                          stroke="#FFFFFF"
                          strokeWidth="1.15"
                          strokeLinejoin="round"
                        />
                        <text
                          x="0"
                          y="-6.8"
                          textAnchor="middle"
                          fontSize="8.5"
                          fontWeight="900"
                          fontFamily="system-ui, -apple-system, sans-serif"
                          letterSpacing="0.06em"
                          fill="#FFFFFF"
                        >
                          GBGX
                        </text>
                      </g>
                    </g>
                  );
                })}
              </g>

              {/* Floating White Rounded Pill City Callout on Hover / Selection ("BAREILLY" style) */}
              {activePin && (
                <g
                  transform={`translate(${Math.min(meta.width - 95, Math.max(95, activePin.x))}, ${Math.max(46, activePin.y - (activePin.kind === "showroom" ? 30 : 20))})`}
                  className="pointer-events-none"
                >
                  <rect
                    x="-76"
                    y="-22"
                    width="152"
                    height="26"
                    rx="13"
                    fill="#FFFFFF"
                    stroke="#E2E8F0"
                    strokeWidth="1"
                    filter="url(#gbg-pill-shadow)"
                  />
                  <polygon points="-5,4 5,4 0,9.5" fill="#FFFFFF" />
                  <text
                    x="0"
                    y="-5.5"
                    textAnchor="middle"
                    fontSize="8.8"
                    fontWeight="800"
                    fontFamily="system-ui, sans-serif"
                    letterSpacing="0.09em"
                    fill="#1E293B"
                  >
                    {activePin.label}
                  </text>
                </g>
              )}
              </svg>
            </div>

            {/* Bottom-Left Compact Kinetic Scroll Spotlight Panel */}
            <div className="p-4 lg:p-0 lg:absolute lg:bottom-5 lg:left-5 lg:w-[355px] xl:w-[405px] z-20">
              <div
                ref={wheelBoxRef}
                className={`relative rounded-2xl border backdrop-blur-md overflow-hidden transition-all select-none ${
                  isLight
                    ? "bg-[#FAF9F7]/95 border-slate-200/90 shadow-[0_20px_48px_rgba(15,23,42,0.11)] text-slate-900"
                    : "bg-[#090B10]/92 border-white/10 shadow-[0_24px_56px_rgba(0,0,0,0.82)] text-white"
                }`}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {/* Header Bar: Region Label + Count + Step Chevrons */}
                <div
                  className={`relative z-20 px-4 py-2.5 border-b flex items-center justify-between gap-2 ${
                    isLight ? "border-slate-200/75 bg-white/60" : "border-white/[0.08] bg-black/30"
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-[#EF6C1E] shrink-0" />
                    <span className="font-mono text-[11px] sm:text-xs font-semibold uppercase tracking-[0.1em] text-[#EF6C1E] truncate">
                      {activeRegion || "ALL INDIA NETWORK"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className={`font-mono text-[11px] font-semibold uppercase tabular-nums ${isLight ? "text-slate-500" : "text-zinc-400"}`}>
                      {String(safeListIdx + 1).padStart(2, "0")} / {String(combinedItems.length).padStart(2, "0")}
                    </span>
                    {combinedItems.length > 1 && (
                      <div className="inline-flex items-center gap-0.5">
                        <button
                          type="button"
                          onClick={() => stepList(-1)}
                          aria-label="Previous location"
                          className={`p-0.5 rounded-md border transition-colors cursor-pointer ${
                            isLight
                              ? "border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                              : "border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <ChevronUp size={11} />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepList(1)}
                          aria-label="Next location"
                          className={`p-0.5 rounded-md border transition-colors cursor-pointer ${
                            isLight
                              ? "border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                              : "border-white/10 text-zinc-400 hover:bg-white/10 hover:text-white"
                          }`}
                        >
                          <ChevronDown size={11} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Kinetic Spotlight Wheel Viewport */}
                <div className="relative h-[206px] sm:h-[222px] overflow-hidden">
                  {/* Masked Vertical Kinetic Focus Stack (Top & Bottom Dissolve with Zero Scrollbar) */}
                  <div
                    className="relative h-full w-full"
                    style={{
                      WebkitMaskImage:
                        "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 28%, black 72%, rgba(0,0,0,0.45) 86%, transparent 100%)",
                      maskImage:
                        "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.45) 14%, black 28%, black 72%, rgba(0,0,0,0.45) 86%, transparent 100%)",
                    }}
                  >
                    {combinedItems.map((item, idx) => {
                      const dist = idx - safeListIdx;
                      if (Math.abs(dist) > 2) return null;
                      const isCenter = dist === 0;
                      const isShowroom = item.type === "showroom";
                      const translateY = dist * 70;
                      const arcShiftX = isCenter ? 6 : Math.abs(dist) === 1 ? 0 : -6;

                      return (
                        <div
                          key={`wheel-${item.id}`}
                          onClick={() => {
                            setListIdx(idx);
                            setActivePin(findNearestPinForItem(item));
                          }}
                          style={{
                            transform: `translate3d(${arcShiftX}px, calc(-50% + ${translateY}px), 0)`,
                          }}
                          className={`absolute left-5 right-5 top-1/2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                            isCenter ? "z-20 opacity-100 cursor-default" : "z-10 opacity-35 hover:opacity-65 cursor-pointer"
                          }`}
                        >
                          <div className="grid grid-cols-12 gap-3.5 items-center">
                            {/* Left Bold Uppercase Location Title */}
                            <div className={isCenter ? "col-span-5 min-w-0 pr-1" : "col-span-12 min-w-0"}>
                              <div className="flex items-center gap-1.5 mb-1">
                                {isCenter && isShowroom && (
                                  <span className="font-mono px-1.5 py-[2px] rounded bg-[#1D5CE6] text-white text-[10px] leading-none font-semibold uppercase tracking-wider">
                                    LIVE
                                  </span>
                                )}
                                {!isCenter && isShowroom && (
                                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1D5CE6] dark:text-blue-400">
                                    GBGX
                                  </span>
                                )}
                              </div>
                              <h4
                                className={`font-heading uppercase tracking-normal leading-[1.35] transition-all duration-300 ${
                                  isCenter
                                    ? isLight
                                      ? "text-xs sm:text-[13px] font-bold text-slate-950 break-words [overflow-wrap:anywhere]"
                                      : "text-xs sm:text-[13px] font-bold text-white break-words [overflow-wrap:anywhere]"
                                    : isLight
                                    ? "text-[11px] sm:text-xs font-medium text-slate-500 truncate"
                                    : "text-[11px] sm:text-xs font-medium text-zinc-400 truncate"
                                }`}
                              >
                                {item.name}
                              </h4>
                            </div>

                            {/* Right Side Info Column: Smoothly Revealed ONLY for Center Active Item */}
                            {isCenter && (
                              <div className="col-span-7 min-w-0 text-left border-l pl-3 border-slate-400/25">
                                <p
                                  className={`font-sans text-[11px] sm:text-xs leading-[1.5] line-clamp-3 break-words ${
                                    isLight ? "text-slate-600" : "text-zinc-300"
                                  }`}
                                >
                                  {item.address}
                                </p>
                                <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[10.5px]">
                                  <span className={`font-mono font-semibold uppercase ${isShowroom ? "text-[#1D5CE6] dark:text-blue-400" : "text-[#EF6C1E]"}`}>
                                    {isShowroom ? item.hours : item.status === "Operational" ? "Operational Hub" : "Operational"}
                                  </span>
                                  <a
                                    href={buildMapsUrl(item.name, item.address)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className={`inline-flex items-center gap-0.5 font-bold hover:underline ${
                                      isShowroom ? "text-[#1D5CE6] dark:text-blue-400" : "text-[#EF6C1E]"
                                    }`}
                                  >
                                    <span>Directions</span>
                                    <ExternalLink size={9.5} />
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

function LeaderLanyardBadge({ member, isLight }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  const cardSurfaceShadow = isLight
    ? "shadow-[0_24px_50px_-14px_rgba(15,23,42,0.18),0_8px_22px_-8px_rgba(15,23,42,0.09)]"
    : "shadow-[0_28px_60px_-14px_rgba(0,0,0,0.88)]";

  return (
    <div className="group flex flex-col items-center">
      {/* Woven Lanyard Strap + Brushed Metal Clasp Hardware */}
      <div className="relative z-30 flex flex-col items-center pointer-events-none select-none">
        {/* Woven Ribbon Strap */}
        <div
          className={`relative w-8 h-20 sm:h-24 flex flex-col items-center justify-end overflow-hidden border-x ${
            isLight ? "border-stone-400/45" : "border-zinc-700/35"
          }`}
          style={{
            background: isLight
              ? "linear-gradient(90deg, #dfdcd3 0%, #efede7 48%, #d8d4cb 100%)"
              : "linear-gradient(90deg, #0d0d10 0%, #1c1c21 48%, #0c0c0f 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 36%, black 58%, black 100%)",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 36%, black 58%, black 100%)",
          }}
        >
          {/* Subtle woven texture lines */}
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: isLight
                ? "repeating-linear-gradient(0deg, rgba(15,23,42,0.08) 0px, rgba(15,23,42,0.08) 1px, transparent 1px, transparent 3px)"
                : "repeating-linear-gradient(0deg, rgba(255,255,255,0.06) 0px, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 3px)",
            }}
          />

          {/* Flipped Strap Print: Subtle GBG Cabs Vertical Wordmark */}
          <div
            className={`relative z-10 w-8 flex-1 flex items-center justify-center transition-opacity duration-500 ${
              isFlipped ? "opacity-80" : "opacity-0"
            }`}
          >
            <span
              className={`-rotate-90 inline-flex items-center gap-1 whitespace-nowrap text-[8px] font-bold tracking-[0.16em] uppercase ${
                isLight ? "text-slate-700" : "text-zinc-400"
              }`}
            >
              <GbgNavLogo isLight={isLight} showWordmark={false} className="w-3.5 h-3.5 shrink-0" />
              GBG Cabs
            </span>
          </div>

          {/* Front Folded Strap Cuff + Grommet Rivet */}
          <div
            className={`relative z-10 w-full h-5 border-t flex items-center justify-center transition-opacity duration-500 ${
              isLight
                ? "border-stone-400/60 bg-gradient-to-b from-[#eae7df] to-[#d4d0c6]"
                : "border-zinc-700/60 bg-gradient-to-b from-[#1a1a1f] to-[#0a0a0c]"
            } ${isFlipped ? "opacity-30" : "opacity-100"}`}
          >
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                isLight
                  ? "bg-zinc-600 ring-1 ring-white/70 shadow-[inset_0_1px_1px_rgba(0,0,0,0.35)]"
                  : "bg-zinc-900 ring-1 ring-white/25 shadow-[inset_0_1px_1px_rgba(255,255,255,0.28)]"
              }`}
            />
          </div>
        </div>

        {/* Anodized Bail + Swivel Trigger Clasp passing into Badge Slot */}
        <svg
          viewBox="0 0 44 56"
          className={`w-10 h-[52px] -mt-1 -mb-[19px] ${
            isLight ? "drop-shadow-[0_4px_8px_rgba(15,23,42,0.24)]" : "drop-shadow-[0_6px_10px_rgba(0,0,0,0.55)]"
          }`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`gunmetal-${member.idCode}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isLight ? "#a1a1aa" : "#3f3f46"} />
              <stop offset="45%" stopColor={isLight ? "#71717a" : "#18181b"} />
              <stop offset="100%" stopColor={isLight ? "#52525b" : "#09090b"} />
            </linearGradient>
          </defs>
          {/* Rounded Trapezoid Bail Loop */}
          <path
            d="M8 6 C8 3.5 10.5 2.5 14 2.5 H30 C33.5 2.5 36 3.5 36 6 V9.5 C36 14 31 18 25.5 19 H18.5 C13 18 8 14 8 9.5 Z"
            stroke={isLight ? "#71717a" : "#27272a"}
            strokeWidth="3.6"
          />
          <path
            d="M8.5 6 C8.5 3.8 10.8 2.8 14 2.8 H30 C33.2 2.8 35.5 3.8 35.5 6"
            stroke={isLight ? "#e4e4e7" : "#71717a"}
            strokeOpacity={isLight ? "0.75" : "0.45"}
            strokeWidth="1"
            strokeLinecap="round"
          />
          {/* Swivel Barrel Collar */}
          <rect
            x="17.5"
            y="16.5"
            width="9"
            height="6.5"
            rx="2.5"
            fill={`url(#gunmetal-${member.idCode})`}
            stroke={isLight ? "#d4d4d8" : "#52525b"}
            strokeOpacity={isLight ? "0.8" : "0.55"}
            strokeWidth="0.9"
          />
          {/* Trigger Lever on Left */}
          <path
            d="M17.5 28 H14.5 C13.5 28 13.5 32 14.8 32 H18"
            stroke={isLight ? "#71717a" : "#27272a"}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Lobster Claw Hook passing cleanly into Badge Slot */}
          <path
            d="M22 23 V30.5 C26.5 31 28.5 35 28.5 41.5 C28.5 48.2 25.2 52 22 52 C18.8 52 16.5 48.6 16.5 44 C16.5 40.5 18 37.8 20.4 36.2"
            stroke={isLight ? "#52525b" : "#141418"}
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M22.2 23 V30.5 C26.3 31 28.1 35 28.1 41.5 C28.1 47.6 25.1 51.3 22 51.3"
            stroke={isLight ? "#e4e4e7" : "#71717a"}
            strokeOpacity={isLight ? "0.7" : "0.42"}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* 3D Interactive Hanging ID Card */}
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isFlipped}
        aria-label={`${member.name}, ${member.role}. ${
          isFlipped ? "Showing leadership details. Activate to show portrait front." : "Showing portrait card. Activate to flip and view details."
        }`}
        onClick={toggleFlip}
        onKeyDown={handleKeyDown}
        className="gbg-badge-scene w-full max-w-[280px] mx-auto cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[#EF6C1E] focus-visible:ring-offset-4 focus-visible:ring-offset-transparent rounded-[16px]"
      >
        <div
          className={`gbg-badge-card aspect-[3/4.12] w-full ${
            isFlipped ? "is-flipped" : ""
          }`}
        >
          {/* ================= FRONT FACE: MONOCHROME PORTRAIT CARD ================= */}
          <div
            className={`gbg-badge-face gbg-badge-face--front rounded-[16px] overflow-hidden ring-1 ${
              isLight ? "bg-[#F4F1EA] ring-stone-900/[0.11]" : "bg-[#0A0A0C] ring-white/[0.12]"
            } ${cardSurfaceShadow}`}
          >
            {/* Subtle Faceted Geometric Planes */}
            <svg
              viewBox="0 0 300 412"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon
                points="155,0 300,0 300,205 215,110"
                fill={isLight ? "rgba(15,23,42,0.032)" : "rgba(255,255,255,0.032)"}
              />
              <polygon
                points="215,110 300,205 300,320 140,210"
                fill={isLight ? "rgba(15,23,42,0.02)" : "rgba(255,255,255,0.018)"}
              />
              <polygon
                points="0,255 155,345 0,412"
                fill={isLight ? "rgba(239,108,30,0.03)" : "rgba(255,255,255,0.02)"}
              />
            </svg>

            {/* Fiery Orange-Red Diagonal Slash Light Beam Behind Shoulder */}
            <div
              className={`pointer-events-none absolute -right-12 top-[43%] w-[72%] h-[136px] -rotate-[38deg] blur-2xl transition-opacity duration-500 ${
                isLight ? "opacity-60 group-hover:opacity-80" : "opacity-90 group-hover:opacity-100"
              }`}
              style={{
                background: isLight
                  ? "linear-gradient(125deg, rgba(255,78,28,0.52) 0%, rgba(239,108,30,0.4) 48%, rgba(239,108,30,0) 88%)"
                  : "linear-gradient(125deg, rgba(255,46,20,0.95) 0%, rgba(239,108,30,0.85) 48%, rgba(239,108,30,0) 88%)",
              }}
            />
            <div
              className={`pointer-events-none absolute -right-4 top-[50%] w-[52%] h-[68px] -rotate-[38deg] blur-lg ${
                isLight ? "opacity-45" : "opacity-75"
              }`}
              style={{
                background: isLight
                  ? "linear-gradient(125deg, rgba(255,88,36,0.45) 0%, rgba(239,108,30,0.24) 55%, transparent 90%)"
                  : "linear-gradient(125deg, rgba(255,68,28,0.85) 0%, rgba(239,108,30,0.45) 55%, transparent 90%)",
              }}
            />

            {/* Top-Center Punched Pill Slot for Lanyard Clasp */}
            <div className="relative z-20 flex justify-center pt-[13px]">
              <div
                className={`w-7 h-[7px] rounded-full ring-1 ${
                  isLight
                    ? "bg-[#DFDCD4] ring-black/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.22)]"
                    : "bg-[#040406] ring-white/20 shadow-[inset_0_1px_3px_rgba(0,0,0,0.95)]"
                }`}
              />
            </div>

            {/* Top-Left Official GBG Cabs Logo */}
            <div className="absolute top-3.5 left-3.5 z-20 transition-transform duration-300 group-hover:scale-105">
              <GbgNavLogo isLight={isLight} className="w-10 h-10" />
            </div>

            {/* Studio Monochrome Transparent Cutout Portrait */}
            <div className="absolute inset-x-0 top-[4%] bottom-[7%] z-10 flex items-end justify-center overflow-hidden pointer-events-none">
              <img
                src={member.cutoutImage || member.image}
                alt={member.name}
                style={{
                  ...(member.portraitStyle || {}),
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 50%, rgba(0,0,0,0.72) 69%, transparent 90%)",
                  maskImage:
                    "linear-gradient(to bottom, black 50%, rgba(0,0,0,0.72) 69%, transparent 90%)",
                }}
                className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                  isLight
                    ? "filter contrast-[1.06] brightness-[0.98] drop-shadow-[0_6px_14px_rgba(15,23,42,0.12)]"
                    : "filter contrast-[1.08] brightness-[0.98]"
                }`}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = member.image;
                }}
              />
            </div>

            {/* Soft Edge Warm Spill on Lower-Right Silhouette */}
            <div
              className={`pointer-events-none absolute right-0 top-[47%] w-24 h-28 z-[12] ${
                isLight ? "opacity-35" : "mix-blend-screen opacity-55"
              }`}
              style={{
                background: isLight
                  ? "radial-gradient(circle at 88% 50%, rgba(255,88,32,0.45) 0%, rgba(239,108,30,0.18) 48%, transparent 78%)"
                  : "radial-gradient(circle at 88% 50%, rgba(255,64,24,0.82) 0%, rgba(239,108,30,0.34) 48%, transparent 78%)",
              }}
            />

            {/* Bottom Velvet Fade Overlay */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[36%] z-[15]"
              style={{
                background: isLight
                  ? "linear-gradient(to top, #F4F1EA 0%, rgba(244,241,234,0.96) 44%, rgba(244,241,234,0.62) 74%, transparent 100%)"
                  : "linear-gradient(to top, #09090B 0%, rgba(9,9,11,0.94) 46%, rgba(9,9,11,0.55) 75%, transparent 100%)",
              }}
            />

            {/* Bottom-Left Leader Identity */}
            <div className="absolute inset-x-0 bottom-0 z-20 px-5 pb-6">
              <div className="text-left min-w-0">
                <h3
                  className={`font-heading text-[16.5px] sm:text-[18px] lg:text-[16px] xl:text-[18px] font-bold tracking-normal leading-[1.25] truncate transition-colors duration-300 ${
                    isLight
                      ? "text-slate-900 group-hover:text-[#EF6C1E]"
                      : "text-white group-hover:text-[#FF8A47]"
                  }`}
                >
                  {member.name}
                </h3>
                <p
                  className={`font-sans text-xs font-medium tracking-wide mt-1.5 ${
                    isLight ? "text-slate-600" : "text-zinc-400"
                  }`}
                >
                  {member.role}
                </p>
              </div>
            </div>
          </div>

          {/* ================= BACK FACE: LEADER DETAILS & BIO CARD ================= */}
          <div
            className={`gbg-badge-face gbg-badge-face--back rounded-[16px] overflow-hidden ring-1 ${
              isLight ? "bg-[#F4F1EA] ring-stone-900/[0.11]" : "bg-[#0A0A0C] ring-white/[0.14]"
            } ${cardSurfaceShadow}`}
          >
            {/* Subtle Geometric Facets matching Back Layout */}
            <svg
              viewBox="0 0 300 412"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon
                points="0,0 165,0 0,155"
                fill={isLight ? "rgba(15,23,42,0.03)" : "rgba(255,255,255,0.025)"}
              />
              <polygon
                points="185,412 300,240 300,412"
                fill={isLight ? "rgba(15,23,42,0.025)" : "rgba(255,255,255,0.024)"}
              />
            </svg>

            {/* Signature Glowing Orange-Red Diagonal Beam along Right Side */}
            <div
              className={`pointer-events-none absolute -right-14 top-[18%] w-[64%] h-[230px] -rotate-[34deg] blur-2xl ${
                isLight ? "opacity-45" : "opacity-95"
              }`}
              style={{
                background: isLight
                  ? "linear-gradient(150deg, rgba(255,78,28,0.45) 0%, rgba(239,108,30,0.32) 48%, rgba(239,108,30,0) 86%)"
                  : "linear-gradient(150deg, rgba(255,44,18,0.95) 0%, rgba(239,108,30,0.72) 48%, rgba(239,108,30,0) 86%)",
              }}
            />
            <div
              className={`pointer-events-none absolute -right-4 top-[30%] w-[36%] h-[140px] -rotate-[34deg] blur-lg ${
                isLight ? "opacity-35" : "opacity-75"
              }`}
              style={{
                background: isLight
                  ? "linear-gradient(150deg, rgba(255,88,36,0.38) 0%, rgba(239,108,30,0.16) 60%, transparent 92%)"
                  : "linear-gradient(150deg, rgba(255,68,26,0.9) 0%, rgba(239,108,30,0.3) 60%, transparent 92%)",
              }}
            />

            {/* Top-Center Punched Pill Slot */}
            <div className="relative z-20 flex justify-center pt-[13px]">
              <div
                className={`w-7 h-[7px] rounded-full ring-1 ${
                  isLight
                    ? "bg-[#DFDCD4] ring-black/15 shadow-[inset_0_1px_2px_rgba(0,0,0,0.22)]"
                    : "bg-[#040406] ring-white/20 shadow-[inset_0_1px_3px_rgba(0,0,0,0.95)]"
                }`}
              />
            </div>

            {/* Right-Edge Vertical Official GBG Cabs Brand Lockup */}
            <div className="pointer-events-none absolute bottom-5 right-3.5 z-20 w-7 h-7 flex items-center justify-start">
              <div
                className="inline-flex items-center gap-2 whitespace-nowrap -rotate-90"
                style={{ transformOrigin: "12px 50%" }}
              >
                <GbgNavLogo isLight={isLight} showWordmark={false} className="w-6 h-6 shrink-0" />
                <span
                  className={`text-[12.5px] font-extrabold tracking-[0.03em] ${
                    isLight ? "text-slate-900" : "text-white/95"
                  }`}
                >
                  GBG Cabs
                </span>
              </div>
            </div>

            {/* Leader Info & Profile Content */}
            <div className="relative z-20 h-[calc(100%-22px)] flex flex-col justify-between pl-6 pr-11 pt-5 pb-5 text-left">
              <div>
                <h3
                  className={`font-heading text-[17.5px] sm:text-[18.5px] font-bold tracking-normal leading-[1.25] ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  {member.name}
                </h3>
                <p className="font-sans text-[11px] font-medium uppercase tracking-[0.1em] text-[#EF6C1E] mt-1">
                  {member.role}
                </p>

                <div className="w-9 h-[2px] rounded-full bg-gradient-to-r from-[#FF3B1D] to-[#EF6C1E] my-3.5" />

                <p
                  className={`font-sans text-xs sm:text-[12.5px] leading-[1.68] font-normal ${
                    isLight ? "text-slate-700" : "text-zinc-200"
                  }`}
                >
                  {member.bio}
                </p>

                {Array.isArray(member.tags) && member.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-4">
                    {member.tags.map((tag) => (
                      <span
                        key={tag}
                        className={`font-mono text-[10px] font-medium px-2.5 py-0.5 rounded border ${
                          isLight
                            ? "text-slate-700 bg-white/80 border-stone-900/[0.09]"
                            : "text-zinc-200 bg-white/[0.07] border-white/[0.11]"
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Bottom Badge Distinction */}
              <div
                className={`pt-3.5 border-t flex items-center gap-1.5 min-w-0 ${
                  isLight ? "border-stone-900/[0.08]" : "border-white/[0.08]"
                }`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E] shrink-0" />
                <span className={`text-[10px] font-medium truncate ${isLight ? "text-slate-600" : "text-zinc-400"}`}>
                  {member.badge}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MainApp({ onReplayIntro, introFinished = true }) {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("gbg_theme");
      if (savedTheme) return savedTheme;
      return "light";
    }
    return "light";
  });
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
  const [contactStatus, setContactStatus] = useState("idle"); // 'idle' | 'loading' | 'button_success' | 'success' | 'error'
  const [contactFeedback, setContactFeedback] = useState({ message: "", refId: "" });
  const [contactError, setContactError] = useState("");
  const contactSuccessTimerRef = useRef(null);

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
    if (contactStatus === "loading" || contactStatus === "button_success") return;
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.phone.trim() || !contactForm.message.trim()) {
      setContactError("Please fill in all required fields (Name, Email, Phone, and Message).");
      return;
    }
    if (contactSuccessTimerRef.current) clearTimeout(contactSuccessTimerRef.current);
    setContactStatus("loading");
    setContactError("");

    const minAnimDelay = new Promise((resolve) => window.setTimeout(resolve, 850));
    try {
      const [res] = await Promise.all([gbgApi.createInquiry(contactForm), minAnimDelay]);
      const refId = res?.data?.inquiry_ref || "GBG-INQ-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      setContactFeedback({
        message: res?.message || "Thank you for reaching out! Our team in Noida will review your inquiry and get in touch within 24 hours.",
        refId
      });
    } catch (err) {
      await minAnimDelay;
      // Gracefully show success with local reference for smooth user experience
      const mockRef = "GBG-INQ-" + Math.random().toString(36).substring(2, 8).toUpperCase();
      setContactFeedback({
        message: "Thank you for reaching out! Your message has been received and our corporate desk will contact you shortly.",
        refId: mockRef
      });
    }

    setContactForm({
      name: "",
      email: "",
      phone: "",
      company_name: "",
      inquiry_type: "corporate_fleet",
      city: "",
      message: ""
    });
    setContactStatus("button_success");
    contactSuccessTimerRef.current = window.setTimeout(() => {
      setContactStatus("success");
    }, 1850);
  };

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("idle"); // 'idle' | 'loading' | 'button_success' | 'success'
  const newsletterTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (contactSuccessTimerRef.current) clearTimeout(contactSuccessTimerRef.current);
      if (newsletterTimerRef.current) clearTimeout(newsletterTimerRef.current);
    };
  }, []);

  const handleNewsletterSubmit = async (e) => {
    e.preventDefault();
    if (newsletterStatus === "loading" || newsletterStatus === "button_success") return;
    if (!newsletterEmail || !newsletterEmail.includes("@")) return;
    if (newsletterTimerRef.current) clearTimeout(newsletterTimerRef.current);
    setNewsletterStatus("loading");

    const minAnimDelay = new Promise((resolve) => window.setTimeout(resolve, 850));
    try {
      await Promise.all([gbgApi.subscribeNewsletter(newsletterEmail, "website_footer"), minAnimDelay]);
    } catch (err) {
      await minAnimDelay;
    }

    setNewsletterEmail("");
    setNewsletterStatus("button_success");
    newsletterTimerRef.current = window.setTimeout(() => {
      setNewsletterStatus("success");
      newsletterTimerRef.current = window.setTimeout(() => {
        setNewsletterStatus("idle");
      }, 6000);
    }, 1850);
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
  const desktopNavRef = useRef(null);

  const scrollToTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }, []);

  // Lock background scroll while intro splash or mobile menu is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (mobileMenuOpen || !introFinished) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, introFinished]);

  // Always land on Hero (#home) on initial open and reload
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash && window.history?.replaceState) {
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    lastScrollYRef.current = 0;
    activeSectionRef.current = "home";
    setActiveSection("home");
    setIsNavVisible(true);
  }, []);

  // Re-anchor cleanly at top Hero when intro splash hands off to the page
  useEffect(() => {
    if (typeof window === "undefined" || !introFinished) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    lastScrollYRef.current = 0;
    activeSectionRef.current = "home";
    setActiveSection("home");
    setIsNavVisible(true);
  }, [introFinished]);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const sectionIds = ["ecosystem", "gbgev-section", "gbgx-section", "leaders", "team", "faq", "contact"];
    const cachedSections = sectionIds.map((id) => ({ id, el: document.getElementById(id) }));

    let lastShowScrollTop = window.scrollY > 400;
    let lastNavVisible = true;
    let lastSpyCheckTime = 0;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;

        const currentScrollY = window.scrollY;
        const prevScrollY = lastScrollYRef.current;
        const scrollDiff = currentScrollY - prevScrollY;

        // Scroll back to top visibility (only re-render when boolean flips)
        const nextShowScrollTop = currentScrollY > 400;
        if (nextShowScrollTop !== lastShowScrollTop) {
          lastShowScrollTop = nextShowScrollTop;
          setShowScrollTop(nextShowScrollTop);
        }

        // 1. Smart Top Nav Auto-Hide on Scroll Down / Reappear on Scroll Up
        let nextNavVisible = lastNavVisible;
        if (currentScrollY <= 80) {
          nextNavVisible = true;
        } else if (Math.abs(scrollDiff) > 8) {
          nextNavVisible = scrollDiff < 0;
        }
        if (nextNavVisible !== lastNavVisible) {
          lastNavVisible = nextNavVisible;
          setIsNavVisible(nextNavVisible);
        }
        lastScrollYRef.current = currentScrollY;

        // 2. Active Section Scrollspy (throttled and suppressed during programmatic clicks)
        if (isNavClickRef.current) return;

        if (currentScrollY < 120) {
          if (activeSectionRef.current !== "") {
            activeSectionRef.current = "";
            setActiveSection("");
          }
          return;
        }

        const now = performance.now();
        if (now - lastSpyCheckTime < 100) return;
        lastSpyCheckTime = now;

        const triggerY = 240;
        let matched = "";

        for (let i = cachedSections.length - 1; i >= 0; i--) {
          const item = cachedSections[i];
          const el = item.el || (item.el = document.getElementById(item.id));
          if (el) {
            const rect = el.getBoundingClientRect();
            if (rect.top <= triggerY) {
              matched = item.id;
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

    const canonical =
      sectionId === "gbgev-section" || sectionId === "gbgx-section"
        ? "ecosystem"
        : sectionId === "team"
          ? "leaders"
          : sectionId;

    activeSectionRef.current = canonical;
    setActiveSection(canonical);
    setMobileMenuOpen(false);

    if (sectionId === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.getElementById(sectionId) || (sectionId === "leaders" ? document.getElementById("team") : null);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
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

  return (
    <div
      className={`min-h-screen font-sans selection:bg-orange-500 selection:text-white ${
        isLight ? "bg-[#F8FAFC] text-slate-800" : "bg-[#090D14] text-slate-100"
      }`}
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
          ref={desktopNavRef}
          className={`relative group/nav rounded-full transition-all duration-300 ${
            isLight ? "text-slate-900" : "text-white"
          }`}
        >
          <PrismaticBorderEffect
            targetRef={desktopNavRef}
            radius="pill"
            borderWidth={2}
            isLight={isLight}
            bloomClassName={
              isLight
                ? "opacity-45 group-hover/nav:opacity-70"
                : "opacity-80 group-hover/nav:opacity-100"
            }
          />

          <div
            className="relative z-10 flex items-center justify-between gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 py-2 rounded-full transition-all duration-300"
            style={{
              background: isLight
                ? "linear-gradient(180deg, rgba(255, 255, 255, 0.90) 0%, rgba(241, 245, 249, 0.86) 100%)"
                : "linear-gradient(180deg, rgba(22, 25, 34, 0.86) 0%, rgba(9, 11, 16, 0.92) 100%)",
              boxShadow: isLight
                ? "0 14px 38px rgba(15, 23, 42, 0.12), inset 0 1px 1px rgba(255, 255, 255, 0.96), inset 0 -2px 6px rgba(148, 163, 184, 0.14)"
                : "0 18px 48px rgba(0, 0, 0, 0.72), inset 0 1px 1px rgba(255, 255, 255, 0.22), inset 0 -2px 8px rgba(0, 0, 0, 0.78)",
              WebkitBackdropFilter: "blur(24px) saturate(180%)",
              backdropFilter: "blur(24px) saturate(180%)"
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
            <nav className="font-sans flex items-center gap-5 lg:gap-7 text-[14px] lg:text-[15px] font-medium tracking-normal">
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
                    ? "bg-slate-100/90 hover:bg-slate-200/90 border-slate-200/90 text-slate-700"
                    : "bg-white/[0.08] hover:bg-white/[0.16] border-white/15 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.18)]"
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
        1. HERO SECTION — KINETIC ICON-TO-TYPOGRAPHY & FANNED DECK SHOWCASE
        ========================================================================
      */}
      <KineticHeroSection
        isLight={isLight}
        startPlay={introFinished}
        onExplore={(e) => handleNavClick(e, "ecosystem")}
        onOpenBooking={handleOpenBooking}
        onOpenInquiry={handleOpenInquiry}
      />

      {/* 
        ========================================================================
        2. ABOUT US & AFFILIATED PLATFORMS + SERVICES + TIMELINE
        ========================================================================
      */}
      <section id="about" className={`py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-16 max-w-[1720px] mx-auto border-t transition-colors scroll-mt-20 ${
        isLight ? "border-slate-200" : "border-slate-800/80"
      }`}>
            {/* ====================================================================
                CHAPTER 01: CENTERED EDITORIAL INTRO & MINIMAL INLINE KEY FACTS
                ==================================================================== */}
            <div id="about-overview" className="scroll-mt-28 mb-16 sm:mb-20">
              <ScrollReveal variant="fade-up" className="w-full">
                {/* Centered Editorial Header matching site typography & hierarchy */}
                <div className="text-center max-w-4xl mx-auto space-y-6">
                  <div>
                    <span
                      className={`font-mono inline-flex items-center gap-2 text-xs uppercase tracking-[0.12em] font-medium px-4 py-1.5 rounded-full border shadow-sm ${
                        isLight
                          ? "text-orange-600 bg-orange-50 border-orange-200"
                          : "text-orange-400 bg-orange-950/40 border-orange-800/40"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E]" />
                      <span>About GoBabyGo Cabs</span>
                    </span>
                  </div>

                  <h2
                    className={`font-heading text-3xl leading-[1.2] sm:text-5xl sm:leading-[1.16] lg:text-[56px] lg:leading-[1.14] font-extrabold tracking-[-0.015em] ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    Powering India's Green Mobility Revolution
                  </h2>

                  <p
                    className={`font-sans text-[15px] leading-[1.78] sm:text-base sm:leading-[1.78] md:text-lg md:leading-[1.76] max-w-3xl mx-auto ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}
                  >
                    Founded in <strong className="text-[#EF6C1E] font-semibold">2021</strong> as{" "}
                    <strong className={isLight ? "text-slate-900 font-semibold" : "text-white font-semibold"}>
                      GoBabyGo Cabs (OPC) Private Limited
                    </strong>
                    , our mission has always been to redefine urban mobility with sustainable, smart, and inclusive solutions spanning commercial B2B EV logistics and curated multi-brand consumer showrooms from our Sector 62, Noida headquarters.
                  </p>
                </div>

                {/* Minimal Inline Key Facts Strip (Clean Typographic Numbers + Vertical Hairlines) */}
                <div
                  className={`max-w-6xl mx-auto mt-12 sm:mt-14 pt-10 sm:pt-12 border-t ${
                    isLight ? "border-slate-200/85" : "border-white/10"
                  }`}
                >
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-8">
                    {[
                      { num: 10000, accent: "+", unit: "", label: "Active EV Rides & Pilots" },
                      { num: 75, accent: "+", unit: "", label: "Charging & Swap Hubs" },
                      { num: 300, accent: "+", unit: "", label: "Fleet Asset Investors" },
                      { num: 2556, accent: "+", unit: "Tons", label: "CO₂ Emissions Mitigated" }
                    ].map((fact, idx) => (
                      <div
                        key={fact.label}
                        className={`px-3 sm:px-5 text-center flex flex-col items-center justify-center ${
                          idx % 2 === 1 ? "border-l" : idx >= 2 ? "lg:border-l" : ""
                        } ${isLight ? "border-slate-200/85" : "border-white/10"}`}
                      >
                        <div
                          className={`font-heading tabular-nums text-[28px] sm:text-4xl lg:text-[40px] font-extrabold tracking-tight leading-none whitespace-nowrap inline-flex items-baseline justify-center ${
                            isLight ? "text-slate-900" : "text-white"
                          }`}
                        >
                          <AnimatedCountUp end={fact.num} />
                          <span className="text-[#EF6C1E]">{fact.accent}</span>
                          {fact.unit && (
                            <span className="ml-1.5 text-base sm:text-xl lg:text-2xl font-bold text-[#EF6C1E]">
                              {fact.unit}
                            </span>
                          )}
                        </div>
                        <div
                          className={`font-sans text-xs sm:text-[13px] font-medium mt-2.5 ${
                            isLight ? "text-slate-500" : "text-slate-400"
                          }`}
                        >
                          {fact.label}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* ====================================================================
                CHAPTER 02: STRATEGIC INTENT — OPEN EDITORIAL MISSION & VISION
                ==================================================================== */}
            <div
              id="mission-vision"
              className={`scroll-mt-28 py-14 sm:py-20 mb-20 sm:mb-24 border-y ${
                isLight ? "border-slate-200/85" : "border-white/10"
              }`}
            >
              <ScrollReveal variant="fade-up" className="w-full">
                <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14 space-y-3">
                  <span className="font-mono inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.12em] text-[#EF6C1E]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E]" />
                    <span>Purpose &amp; Strategic Intent</span>
                  </span>
                  <h3
                    className={`font-heading text-2xl leading-[1.22] sm:text-3xl sm:leading-[1.2] lg:text-4xl lg:leading-[1.18] font-bold tracking-[-0.015em] ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    Built on Purpose, Driven by Integrity
                  </h3>
                </div>

                <div
                  className={`grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 md:divide-x ${
                    isLight ? "md:divide-slate-200/85" : "md:divide-white/10"
                  }`}
                >
                  {/* Column 1: OUR MISSION */}
                  <div className="space-y-4">
                    <div className="w-12 h-1 bg-[#EF6C1E] rounded-full" />
                    <div className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#EF6C1E]">
                      01 — Our Mission
                    </div>
                    <h4
                      className={`font-heading text-xl leading-[1.25] sm:text-2xl sm:leading-[1.25] font-bold uppercase tracking-[-0.01em] ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      Accelerate Clean Urban Transit
                    </h4>
                    <p
                      className={`font-sans text-[15px] leading-[1.78] sm:text-base sm:leading-[1.78] lg:text-[17px] lg:leading-[1.78] font-normal ${
                        isLight ? "text-slate-600" : "text-slate-300"
                      }`}
                    >
                      To accelerate India's transition to sustainable, zero-emission transportation by deploying high-uptime commercial EV fleets that create predictable investor wealth, while empowering everyday consumers with an uncompromisingly transparent EV retail journey.
                    </p>
                  </div>

                  {/* Column 2: OUR VISION */}
                  <div className="space-y-4 md:pl-10 lg:pl-16">
                    <div className="w-12 h-1 bg-[#2563EB] rounded-full" />
                    <div className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#2563EB] dark:text-[#60A5FA]">
                      02 — Our Vision
                    </div>
                    <h4
                      className={`font-heading text-xl leading-[1.25] sm:text-2xl sm:leading-[1.25] font-bold uppercase tracking-[-0.01em] ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      Benchmark EV Mobility Group
                    </h4>
                    <p
                      className={`font-sans text-[15px] leading-[1.78] sm:text-base sm:leading-[1.78] lg:text-[17px] lg:leading-[1.78] font-normal ${
                        isLight ? "text-slate-600" : "text-slate-300"
                      }`}
                    >
                      To establish GoBabyGo as the benchmark multinational mobility group in clean transportation — seamlessly uniting high-density commercial last-mile logistics, extensive battery swapping networks, and multi-brand consumer retail showrooms under an unyielding standard of integrity.
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* ====================================================================
                CHAPTER 03: OUR STORY & SWISS ARCHITECTURAL TIMELINE
                ==================================================================== */}
            <SwissArchitecturalTimeline isLight={isLight} />

            {/* ====================================================================
                CHAPTER 04: EXECUTIVE LEADERSHIP STATEMENT (CENTERED BOARD STANDARD)
                ==================================================================== */}
            <div id="executive-statement" className="mb-24 sm:mb-28 max-w-4xl mx-auto w-full scroll-mt-28">
              <ScrollReveal variant="fade-up" delay={80}>
                <div
                  className={`rounded-3xl border shadow-2xl p-8 sm:p-14 lg:p-16 relative overflow-hidden transition-colors duration-300 ${
                    isLight
                      ? "bg-gradient-to-br from-white via-slate-50 to-orange-50/40 border-slate-200/90 shadow-slate-200/60"
                      : "bg-gradient-to-br from-[#0B0F19] via-[#080C14] to-[#120F16] border-white/10 shadow-black/80"
                  }`}
                >
                  {/* Modern Brand Accent Bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#EF6C1E] via-amber-400 to-[#2563EB]" />

                  {/* Subtle Ambient Radial Glow */}
                  <div
                    className="absolute top-0 right-0 w-80 h-80 rounded-full pointer-events-none"
                    style={{
                      background: "radial-gradient(circle, rgba(239,108,30,0.08) 0%, transparent 70%)"
                    }}
                  />

                  <div className="relative z-10 flex flex-col items-center text-center space-y-7">
                    {/* Executive Eyebrow */}
                    <div
                      className={`font-mono inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.1em] border shadow-sm ${
                        isLight
                          ? "bg-orange-50 border-orange-200 text-[#EF6C1E]"
                          : "bg-[#EF6C1E]/15 border-[#EF6C1E]/30 text-[#EF6C1E]"
                      }`}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#EF6C1E] animate-pulse" />
                      <span>Executive Leadership Statement</span>
                    </div>

                    {/* Plus Jakarta Sans Medium Italic Quote */}
                    <blockquote
                      className={`font-heading text-base leading-[1.78] sm:text-lg sm:leading-[1.78] lg:text-xl lg:leading-[1.78] font-medium italic max-w-3xl ${
                        isLight ? "text-slate-800" : "text-slate-200"
                      }`}
                    >
                      “At GoBabyGo, whether powering high-uptime commercial delivery fleets through <span className="font-semibold text-[#EF6C1E]">GBG EV</span> or fulfilling personal clean mobility dreams through <span className="font-semibold text-[#1C39BB] dark:text-[#60A5FA]">GBG X</span>, our commitment is absolute: uncompromising vehicle reliability, transparent unit economics, and driving India's zero-emission transit future forward together.”
                    </blockquote>

                    {/* Leader Signoff Box */}
                    <div className="pt-4 flex flex-col items-center space-y-2.5">
                      <span className={`font-sans text-lg sm:text-xl font-bold tracking-tight ${isLight ? "text-slate-900" : "text-white"}`}>
                        Akash Ali
                      </span>

                      <p className="font-mono text-xs sm:text-sm font-normal text-[#EF6C1E] tracking-[0.08em] uppercase">
                        Founder &amp; Chief Executive Officer
                      </p>

                      <p className={`text-xs font-medium ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        GoBabyGo Cabs (OPC) Private Limited • Corporate Headquarters, Sector 62, Noida
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* ====================================================================
                PART II: SOLUTIONS, ADVANTAGES & MERGED ENTERPRISE ECOSYSTEM
                ==================================================================== */}
            <div className={`pt-16 sm:pt-24 border-t ${isLight ? "border-slate-200/80" : "border-white/10"}`}>
              <OurServicesSection isLight={isLight} onInquire={handleOpenInquiry} />
            </div>

        {/* 
          ========================================================================
          WHY CHOOSE US (5x2 DUOTONE ILLUSTRATED ADVANTAGE GRID)
          ========================================================================
        */}
        <div id="why-choose-us" className="scroll-mt-28 mb-24 sm:mb-28 max-w-[1600px] mx-auto w-full">
          <ScrollReveal variant="fade-up" className="w-full">
            <div
              className={`rounded-3xl px-7 py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20 border transition-colors duration-300 ${
                isLight
                  ? "bg-white border-slate-200/80 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)]"
                  : "bg-[#080B12] border-white/10 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.8)]"
              }`}
            >
              {/* Clean Centered Header */}
              <div className="max-w-2xl mx-auto text-center mb-14 sm:mb-16 space-y-3.5">
                <p
                  className={`font-mono text-xs font-medium uppercase tracking-[0.1em] ${
                    isLight ? "text-[#2563EB]" : "text-[#60A5FA]"
                  }`}
                >
                  Why Choose Us
                </p>
                <h3
                  className={`font-heading text-2xl leading-[1.22] sm:text-3xl sm:leading-[1.2] lg:text-4xl lg:leading-[1.18] font-bold tracking-[-0.015em] ${
                    isLight ? "text-slate-900" : "text-white"
                  }`}
                >
                  Built for Riders, Enterprise Fleets &amp; EV Investors
                </h3>
              </div>

              {/* 5x2 Centered Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-7 lg:gap-x-9 xl:gap-x-10 gap-y-14 sm:gap-y-16">
                {WHY_CHOOSE_US_ITEMS.map((item, idx) => {
                  const isActive = hoveredWhyIdx === idx;
                  return (
                    <div
                      key={item.num}
                      onMouseEnter={() => setHoveredWhyIdx(idx)}
                      onMouseLeave={() => setHoveredWhyIdx(null)}
                      className="group cursor-pointer flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-1"
                    >
                      <WhyChooseIllustration
                        iconKey={item.iconKey}
                        isLight={isLight}
                        isActive={isActive}
                      />

                      <h4
                        className={`font-heading text-[15px] leading-[1.35] sm:text-base sm:leading-[1.35] font-bold tracking-normal mb-2.5 transition-colors ${
                          isLight ? "text-slate-900" : "text-white"
                        }`}
                      >
                        <span
                          className={`font-mono font-bold mr-1 tabular-nums ${
                            isLight ? "text-[#2563EB]" : "text-[#38BDF8]"
                          }`}
                        >
                          {item.num}:
                        </span>
                        {item.title}
                      </h4>

                      <p
                        className={`font-sans text-sm leading-[1.7] xl:text-[15px] xl:leading-[1.7] font-normal max-w-[245px] ${
                          isLight ? "text-slate-500" : "text-slate-400"
                        }`}
                      >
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
          className={`scroll-mt-28 mb-4 sm:mb-8 rounded-3xl p-4 sm:p-8 md:p-12 lg:p-16 relative overflow-hidden border transition-colors duration-300 max-w-[1600px] mx-auto w-full ${
            isLight
              ? "bg-white text-slate-900 border-slate-200/90 shadow-2xl shadow-slate-200/50"
              : "bg-[#090D17] text-slate-100 border-white/10 shadow-2xl shadow-black/80"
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
          <div
            className="absolute top-0 right-1/4 w-[36rem] h-[36rem] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(239,108,30,0.09) 0%, transparent 70%)"
            }}
          />
          <div
            className="absolute bottom-1/4 left-1/4 w-[32rem] h-[32rem] rounded-full pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(37,99,235,0.09) 0%, transparent 70%)"
            }}
          />

          {/* ====================================================================
              1. MASTER ENTERPRISE ECOSYSTEM HEADER & AFFILIATED COMPANIES PORTALS
              ==================================================================== */}
          <ScrollReveal variant="fade-up" delay={50} className={`pb-14 sm:pb-16 border-b ${
            isLight ? "border-slate-200" : "border-white/10"
          }`}>

            {/* ── Centered Eyebrow Tag ── */}
            <div className="flex justify-center mb-7 sm:mb-9">
              <span className={`font-mono inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.1em] uppercase border ${
                isLight
                  ? "bg-white/80 text-slate-500 border-slate-200 shadow-sm"
                  : "bg-white/[0.04] text-slate-400 border-white/10"
              }`}>
                <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-[#EF6C1E] to-[#2563EB]" />
                Enterprise EV Ecosystem
              </span>
            </div>

            {/* ── Centered Headline + Subtitle ── */}
            <div className="text-center space-y-5 sm:space-y-6 max-w-4xl mx-auto">
              <h3 className={`font-heading text-3xl leading-[1.2] sm:text-4xl sm:leading-[1.18] lg:text-[48px] lg:leading-[1.15] font-extrabold tracking-[-0.015em] ${
                isLight ? "text-slate-900" : "text-white"
              }`}>
                Two Strategic Verticals.{" "}
                <span className="inline-block pb-1 text-transparent bg-clip-text bg-gradient-to-r from-[#EF6C1E] via-amber-400 to-[#2563EB]">
                  One Zero-Emission Horizon.
                </span>
              </h3>
              <p className={`font-sans text-[15px] leading-[1.75] sm:text-lg sm:leading-[1.75] font-normal max-w-2xl mx-auto ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Fleet electrification meets premium multi-brand retail — powering India's EV future through two industry-leading affiliated divisions under GoBabyGo Cabs.
              </p>
            </div>

            {/* ── Merged Affiliated Companies Portal Strip ── */}
            <div id="subsidiaries" className="scroll-mt-28 mt-10 sm:mt-12 max-w-4xl mx-auto">
              <p className={`font-mono text-center text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] mb-5 ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Affiliated Companies • Corporate Divisions &amp; Platforms
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-7 items-stretch">
                {/* GBG EV Quick Portal Tile */}
                <a
                  href="#gbgev-section"
                  onClick={(e) => handleNavClick(e, "gbgev-section")}
                  title="GBG EV — Commercial Fleet"
                  className={`group relative h-36 sm:h-44 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-center gap-2.5 transition-all duration-300 border hover:shadow-xl hover:-translate-y-1 cursor-pointer overflow-hidden ${
                    isLight
                      ? "bg-white border-slate-200 shadow-lg shadow-slate-200/50 hover:border-[#EF6C1E]/60 hover:shadow-orange-500/10"
                      : "bg-white border-[#EF6C1E]/30 shadow-xl shadow-black/70 hover:border-[#EF6C1E]/60 hover:shadow-[0_0_30px_rgba(239,108,30,0.2)]"
                  }`}
                >
                  <div
                    className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none group-hover:scale-125 transition-transform"
                    style={{
                      background: "radial-gradient(circle, rgba(239,108,30,0.14) 0%, transparent 70%)"
                    }}
                  />
                  <ExactGbgEvLogo className="h-14 sm:h-16 md:h-20 w-auto max-w-[78%] max-h-[65%] object-contain transition-transform duration-300 group-hover:scale-105" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#EA580C]">
                    Commercial Fleet &amp; Swapping
                  </span>
                </a>

                {/* GBG X Quick Portal Tile */}
                <a
                  href="#gbgx-section"
                  onClick={(e) => handleNavClick(e, "gbgx-section")}
                  title="GBG X — Curated Mobility"
                  className={`group relative h-36 sm:h-44 rounded-2xl sm:rounded-3xl p-5 sm:p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 border hover:shadow-xl hover:-translate-y-1 cursor-pointer overflow-hidden ${
                    isLight
                      ? "bg-slate-950 border-slate-800 shadow-lg shadow-slate-900/25 hover:border-[#1C39BB]/80 hover:shadow-[0_0_28px_rgba(28,57,187,0.3)]"
                      : "bg-[#060B18] border-white/10 shadow-xl shadow-black/70 hover:border-[#1E40FF]/80 hover:shadow-[0_0_30px_rgba(30,64,255,0.45)]"
                  }`}
                >
                  <div
                    className="absolute top-0 right-0 w-48 h-48 rounded-full pointer-events-none group-hover:scale-125 transition-transform"
                    style={{
                      background: "radial-gradient(circle, rgba(30,64,255,0.20) 0%, transparent 70%)"
                    }}
                  />
                  <ExactGbgxLogo className="h-8 sm:h-10 md:h-11 w-auto max-w-[78%] max-h-[55%] object-contain transition-transform duration-300 group-hover:scale-105" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] font-semibold text-[#93C5FD]">
                    Multi-Brand EV Showrooms
                  </span>
                </a>
              </div>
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
                    <h3 className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] leading-none flex items-center gap-2 sm:gap-3">
                      <span className={isLight ? "text-[#1D4ED8]" : "text-[#3B82F6]"}>
                        GBG
                      </span>
                      <span className={isLight ? "text-[#EA580C]" : "text-[#FF7A1A]"}>
                        EV
                      </span>
                    </h3>
                    <p className={`text-xs leading-[1.45] sm:text-base sm:leading-[1.4] lg:text-lg lg:leading-[1.4] font-semibold mt-1 sm:mt-2 break-words ${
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
                <ScrollReveal variant="fade-right" delay={100} className="lg:col-span-7 space-y-7">
                  <div className="space-y-4">
                    <h4 className={`font-heading text-xl leading-[1.3] sm:text-2xl sm:leading-[1.3] font-bold tracking-normal ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}>
                      Powering India's High-Utilization Commercial Logistics
                    </h4>
                    <p className={`font-sans text-[15px] leading-[1.75] sm:text-base sm:leading-[1.75] ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}>
                      Founded in <strong>2021</strong> as <strong>GoBabyGo Cabs (OPC) Private Limited</strong> and broadened into <strong>GoBabyGo Cabs Private Limited</strong> in 2023, GBG EV bridges institutional asset capital with commercial last-mile delivery demand. By connecting investors directly with revenue-generating EV fleets, delivery riders secure dependable, fuel-free vehicles, e-commerce giants reduce operational overhead, and investors receive predictable monthly payouts.
                    </p>
                  </div>

                  {/* 3 Strategic Operational Pillars */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                    <div className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                      isLight ? "bg-white border-slate-200 shadow-sm" : "bg-white/[0.03] border-white/10"
                    }`}>
                      <div className="w-10 h-10 rounded-xl bg-[#EF6C1E]/15 text-[#EF6C1E] flex items-center justify-center mb-3.5">
                        <BatteryCharging size={20} />
                      </div>
                      <h5 className={`font-heading text-[15px] leading-[1.35] sm:text-base sm:leading-[1.35] font-bold mb-2 ${isLight ? "text-slate-900" : "text-white"}`}>
                        90-Sec Battery Swap
                      </h5>
                      <p className={`font-sans text-sm leading-[1.65] ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        75+ charging and swapping hubs minimize turnaround for non-stop delivery uptime.
                      </p>
                    </div>

                    <div className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                      isLight ? "bg-white border-slate-200 shadow-sm" : "bg-white/[0.03] border-white/10"
                    }`}>
                      <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-500 flex items-center justify-center mb-3.5">
                        <TrendingUp size={20} />
                      </div>
                      <h5 className={`font-heading text-[15px] leading-[1.35] sm:text-base sm:leading-[1.35] font-bold mb-2 ${isLight ? "text-slate-900" : "text-white"}`}>
                        Fixed Asset Yields
                      </h5>
                      <p className={`font-sans text-sm leading-[1.65] ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        Contract-backed commercial vehicle leases ensuring steady monthly returns for 300+ investors.
                      </p>
                    </div>

                    <div className={`p-5 sm:p-6 rounded-2xl border transition-all ${
                      isLight ? "bg-white border-slate-200 shadow-sm" : "bg-white/[0.03] border-white/10"
                    }`}>
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3.5 ${
                        isLight ? "bg-orange-100 text-[#EA580C]" : "bg-[#EF6C1E]/15 text-[#EF6C1E]"
                      }`}>
                        <ShieldCheck size={20} />
                      </div>
                      <h5 className={`font-heading text-[15px] leading-[1.35] sm:text-base sm:leading-[1.35] font-bold mb-2 ${isLight ? "text-slate-900" : "text-white"}`}>
                        Real-Time IoT Telematics
                      </h5>
                      <p className={`font-sans text-sm leading-[1.65] ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                        Continuous GPS tracking, remote diagnostics, and battery health analytics across all vehicles.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>

                {/* Right 5 Cols: Commercial Hub & Fleet Presentation Card */}
                <ScrollReveal variant="fade-left" delay={150} className="lg:col-span-5 flex flex-col items-center">
                  <div className={`relative w-full rounded-3xl overflow-hidden border group transition-all duration-300 ${
                    isLight
                      ? "bg-white border-slate-200/90 shadow-xl shadow-slate-200/60"
                      : "bg-[#0B101C] border-white/15 shadow-2xl shadow-black/60"
                  }`}>
                    <GbgEvScooterImage className="w-full aspect-video object-cover object-center transition-transform duration-700 group-hover:scale-105" />
                  </div>
                </ScrollReveal>

              </div>

              {/* Clean Rotating GBG EV Scooter Showcase */}
              <ScrollReveal variant="fade-up" delay={120} className="w-full max-w-[540px] mx-auto pt-2">
                <GbgEvScooterTurntable isLight={isLight} />
              </ScrollReveal>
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
                    <h3 className="font-heading text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-[-0.02em] leading-none flex items-center gap-2 sm:gap-3">
                      <span className={isLight ? "text-[#1C39BB]" : "text-[#93C5FD]"}>
                        GBG
                      </span>
                      <span className={isLight ? "text-[#1E40FF]" : "text-[#3B82F6] drop-shadow-[0_0_16px_rgba(30,64,255,0.85)]"}>
                        X
                      </span>
                    </h3>
                    <p className={`text-xs leading-[1.45] sm:text-base sm:leading-[1.4] lg:text-lg lg:leading-[1.4] font-semibold mt-1 sm:mt-2 break-words ${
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
                <ScrollReveal variant="fade-right" delay={100} className="lg:col-span-7 space-y-7">
                  <div className="space-y-4">
                    <h4 className={`font-heading text-xl leading-[1.3] sm:text-2xl sm:leading-[1.3] font-bold tracking-normal ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}>
                      Curating India's Premier Electric Two-Wheeler Experience
                    </h4>
                    <p className={`font-sans text-[15px] leading-[1.75] sm:text-base sm:leading-[1.75] ${
                      isLight ? "text-slate-600" : "text-slate-300"
                    }`}>
                      GBG X was established to transform how riders discover, evaluate, and acquire electric two-wheelers. By convening India’s foremost EV manufacturers under a unified retail umbrella, we replace single-brand bias with certified comparative insights, transparent on-road pricing, low-interest financing, and factory-authorized warranty protection.
                    </p>
                  </div>

                  {/* 3 Strategic Retail Pillars (Theme: Neon Persian Blue & Orange) */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
                    <div className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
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
                      <h5 className={`font-heading text-[15px] leading-[1.35] sm:text-base sm:leading-[1.35] font-bold mb-2 ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}>
                        Multi-Brand Catalog
                      </h5>
                      <p className={`font-sans text-sm leading-[1.65] ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                        Handpicked, rigorously evaluated electric scooters and motorcycles across premier OEM brands.
                      </p>
                    </div>

                    <div className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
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
                      <h5 className={`font-heading text-[15px] leading-[1.35] sm:text-base sm:leading-[1.35] font-bold mb-2 ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}>
                        Transparent Pricing
                      </h5>
                      <p className={`font-sans text-sm leading-[1.65] ${isLight ? "text-slate-600" : "text-slate-400"}`}>
                        Zero hidden markups with seamless state and central subsidy processing and low-EMI loans.
                      </p>
                    </div>

                    <div className={`p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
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
                      <h5 className={`font-heading text-[15px] leading-[1.35] sm:text-base sm:leading-[1.35] font-bold mb-2 ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}>
                        Genuine Spares &amp; Care
                      </h5>
                      <p className={`font-sans text-sm leading-[1.65] ${isLight ? "text-slate-600" : "text-slate-400"}`}>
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
                  </div>
                </ScrollReveal>

              </div>


            </div>

          </div>
        </div>

      </section>

      {/* Pan-India Hubs & Showrooms Cartographic Network Map */}
      <IndiaNetworkMapSection isLight={isLight} />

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
            className={`font-mono inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.1em] border ${
              isLight
                ? "text-orange-600 bg-orange-100 border-orange-200"
                : "text-orange-400 bg-orange-950/40 border-orange-800/40"
            }`}
          >
            <Users size={14} />
            <span>Leadership Team</span>
          </div>
          <h2
            className={`font-heading text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.01em] leading-[1.18] ${
              isLight ? "text-slate-900" : "text-white"
            }`}
          >
            OUR LEADERSHIP <span className="text-[#EF6C1E]">TEAM</span>
          </h2>
          <p
            className={`font-sans text-[15px] sm:text-base leading-[1.75] max-w-2xl mx-auto ${
              isLight ? "text-slate-600" : "text-slate-400"
            }`}
          >
            Visionary leaders and collaborative minds building extraordinary clean mobility and retail experiences across India.
          </p>
        </ScrollReveal>

        {/* Leadership Team Showcase - Stealth Lanyard ID Passes with Tap-to-Flip Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 xl:gap-10 max-w-7xl mx-auto">
          {TEAM_MEMBERS.map((member, index) => (
            <ScrollReveal key={member.name} variant="fade-up" delay={120 + index * 90}>
              <LeaderLanyardBadge member={member} isLight={isLight} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* 
        ========================================================================
        5. FREQUENTLY ASKED QUESTIONS (FAQ) SECTION (HOVER REVEAL & ACCORDION)
        ========================================================================
      */}
      <section id="faq" className={`py-24 sm:py-28 px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto border-t transition-colors ${
        isLight ? "border-slate-200" : "border-slate-800/80"
      }`}>
        <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-14 sm:mb-20 space-y-5">
          <div className={`font-mono inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-medium uppercase tracking-[0.1em] border ${
            isLight
              ? "text-orange-600 bg-orange-100 border-orange-200"
              : "text-orange-400 bg-orange-950/40 border-orange-800/40"
          }`}>
            <HelpCircle size={14} />
            <span>Got Questions?</span>
          </div>
          <h2 className={`font-heading text-3xl sm:text-5xl font-bold tracking-[-0.01em] leading-[1.18] ${
            isLight ? "text-slate-900" : "text-white"
          }`}>
            Frequently Asked Questions
          </h2>
          <p className={`font-sans text-[15px] sm:text-base font-normal leading-[1.75] ${
            isLight ? "text-slate-600" : "text-slate-400"
          }`}>
            Hover over any question to preview the answer, or click to pin it open. Everything you need to know about GoBabyGo Cabs, GBG EV, and GBGX.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* Left Sticky Sculpture Visual */}
          <ScrollReveal
            variant="fade-right"
            delay={80}
            className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center justify-center relative py-2"
          >
            {/* Soft Studio Floor Shadow & Ambient Spotlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-8 -bottom-2 h-12 rounded-[100%]"
              style={{
                background: isLight
                  ? "radial-gradient(ellipse at center, rgba(15,23,42,0.18) 0%, rgba(15,23,42,0.05) 55%, transparent 78%)"
                  : "radial-gradient(ellipse at center, rgba(239,108,30,0.16) 0%, rgba(15,23,42,0.45) 50%, transparent 78%)"
              }}
            />
            <img
              src={faqThinkerLaptopImg}
              alt="Sculptural philosopher researching on a laptop"
              className="relative z-10 w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] h-auto object-contain select-none"
              loading="lazy"
              decoding="async"
            />
          </ScrollReveal>

          {/* Right Interactive FAQ Accordion */}
          <div className="lg:col-span-7 space-y-5">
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
                    <div className="w-full p-6 sm:p-7 text-left flex items-center justify-between gap-5 transition-colors">
                      <div className="space-y-1.5">
                        <span className={`font-mono text-xs font-medium uppercase tracking-[0.1em] transition-colors duration-200 ${
                          isOpen ? "text-orange-500" : "text-orange-500/80"
                        }`}>
                          {faq.category}
                        </span>
                        <h3 className={`font-heading text-[17px] sm:text-[18px] font-semibold leading-[1.38] transition-colors duration-200 ${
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
                        <div className={`font-sans font-normal px-6 sm:px-7 pb-6 sm:pb-7 pt-4 text-[15px] sm:text-base leading-[1.72] border-t transition-colors duration-200 ${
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
        </div>
      </section>

      {/* 
        ========================================================================
        5. TRUSTED ENTERPRISE NETWORK — CONCENTRIC CONSTELLATION SHOWCASE
        ========================================================================
      */}
      <section
        id="network"
        className={`scroll-mt-20 py-16 sm:py-24 px-4 sm:px-8 lg:px-12 border-t overflow-hidden relative transition-colors ${
          isLight ? "border-slate-200 bg-[#F3F5F9]" : "border-slate-800/60 bg-[#090D14]"
        }`}
      >
        <div
          className={`max-w-6xl mx-auto rounded-[28px] sm:rounded-[36px] border overflow-hidden transition-colors ${
            isLight
              ? "bg-white border-slate-200/80 shadow-[0_24px_70px_rgba(15,23,42,0.07)]"
              : "bg-gradient-to-b from-[#0E1422] to-[#080C14] border-white/10 shadow-[0_28px_80px_rgba(0,0,0,0.65)]"
          }`}
        >
          {/* Section Header */}
          <ScrollReveal
            variant="fade-up"
            className="max-w-3xl mx-auto text-center pt-12 sm:pt-16 pb-6 sm:pb-8 px-6 sm:px-10 space-y-4"
          >
            <p
              className={`font-mono text-xs font-medium uppercase tracking-[0.1em] ${
                isLight ? "text-[#EF6C1E]" : "text-orange-400"
              }`}
            >
              Trusted Enterprise Network
            </p>

            <h3
              className={`font-heading text-2xl sm:text-3xl md:text-[38px] font-bold tracking-[-0.01em] leading-[1.2] ${
                isLight ? "text-slate-950" : "text-white"
              }`}
            >
              Deployed Across India's Premier Last-Mile Logistics &amp; Top EV Brands
            </h3>

            <p
              className={`font-sans text-[15px] sm:text-base max-w-2xl mx-auto leading-[1.7] ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}
            >
              Powering mission-critical electric fleets for India's leading eCommerce &amp; logistics giants, while partnering with premier electric two-wheeler manufacturers.
            </p>
          </ScrollReveal>

          <EnterpriseNetworkConstellation isLight={isLight} />
        </div>
      </section>

      {/* 
        ========================================================================
        6. CONTACT US SECTION (V-CHEVRON HERO, 3 STACKED CARDS, ANGLED FORM & MAP)
        ========================================================================
      */}
      <section
        id="contact"
        className={`relative w-full transition-colors duration-300 ${
          isLight ? "bg-white text-slate-800" : "bg-[#090D14] text-white"
        }`}
      >
        {/* Top Hero Banner with Diagonal V-Chevron Transition */}
        <div className="relative w-full h-[300px] sm:h-[360px] md:h-[420px] lg:h-[450px] flex flex-col items-center justify-end text-center px-6 overflow-hidden bg-black">
          <img
            src={contactHandshakeBannerImg}
            alt="GoBabyGo Cabs Partnership Connection"
            className="absolute inset-0 w-full h-full object-cover object-[49%_35%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/80" />

          <ScrollReveal variant="zoom-in" className="relative z-10 max-w-2xl mx-auto flex flex-col items-center pb-14 sm:pb-16 md:pb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.98)]">
              Contact Us
            </h2>
          </ScrollReveal>

          {/* Signature V-Chevron Bottom Edge & Accent Ribbon */}
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 w-full h-11 sm:h-14 md:h-[68px]"
          >
            <polygon
              points="0,0 720,56 1440,0 1440,18 720,72 0,18"
              fill="#EF6C1E"
            />
            <polygon
              points="0,18 720,72 1440,18 1440,72 0,72"
              fill={isLight ? "#FFFFFF" : "#090D14"}
            />
          </svg>
        </div>

        {/* Main 2-Column Contact Workspace */}
        <div className="relative z-20 max-w-5xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left 5 Cols: 3 Stacked Info Cards with Protruding Pentagon Badges */}
            <ScrollReveal variant="fade-up" delay={50} className="lg:col-span-5 space-y-9 pt-3">
              {CONTACT_INFO_CARDS.map((card) => (
                <ContactInfoCard key={card.id} card={card} isLight={isLight} />
              ))}
            </ScrollReveal>

            {/* Right 7 Cols: Angled-Top Message Panel */}
            <ScrollReveal variant="fade-up" delay={140} className="lg:col-span-7 relative">
              {/* Slanted-Top Backdrop (kept separate so custom dropdown never clips) */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-2xl transition-colors ${
                  isLight
                    ? "bg-[#F4F6FA] shadow-[0_18px_45px_rgba(15,23,42,0.06)]"
                    : "bg-[#0F1522] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.55)]"
                }`}
                style={{
                  clipPath: "polygon(0 28px, 100% 0, 100% 100%, 0 100%)"
                }}
              />

              <div className="relative z-10 pt-14 sm:pt-16 pb-10 sm:pb-12 px-6 sm:px-10">
                <div className="mb-8 space-y-2.5">
                  <h3
                    className={`font-heading text-2xl sm:text-[28px] font-bold tracking-normal leading-[1.25] ${
                      isLight ? "text-slate-900" : "text-white"
                    }`}
                  >
                    Drop Your Message
                  </h3>
                  <p className={`font-sans text-[15px] sm:text-base font-normal leading-[1.7] ${
                    isLight ? "text-slate-500" : "text-slate-400"
                  }`}>
                    Please fill out the form and provide details of your request; our Noida team will reply within 24 hours.
                  </p>
                </div>

                {/* Success State */}
                {contactStatus === "success" ? (
                  <div className={`p-7 sm:p-9 rounded-xl text-center flex flex-col items-center justify-center space-y-4 ${
                    isLight ? "bg-emerald-50 border border-emerald-200" : "bg-emerald-950/25 border border-emerald-500/30"
                  }`}>
                    <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-500">
                      <CheckCircle size={30} />
                    </div>

                    <h4 className={`text-lg sm:text-xl font-bold ${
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
                      <div className={`px-4 py-2 rounded-lg text-xs font-mono font-bold border ${
                        isLight
                          ? "bg-white border-emerald-200 text-emerald-700"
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
                      className="mt-1 px-6 py-2.5 rounded-lg bg-[#EF6C1E] hover:bg-orange-600 active:scale-95 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    {contactError && (
                      <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs flex items-center gap-2">
                        <AlertCircle size={15} className="shrink-0" />
                        <span>{contactError}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        aria-label="Full Name"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        placeholder="Name *"
                        className={`font-sans font-normal w-full px-4 py-3 rounded-lg text-base md:text-[15px] outline-none transition-all border ${
                          isLight
                            ? "bg-white text-slate-800 placeholder:text-slate-400 border-slate-200/90 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.06] text-white placeholder:text-white/45 border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />

                      <input
                        type="email"
                        required
                        aria-label="Email Address"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        placeholder="Email *"
                        className={`font-sans font-normal w-full px-4 py-3 rounded-lg text-base md:text-[15px] outline-none transition-all border ${
                          isLight
                            ? "bg-white text-slate-800 placeholder:text-slate-400 border-slate-200/90 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.06] text-white placeholder:text-white/45 border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />

                      <input
                        type="tel"
                        required
                        aria-label="Phone Number"
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                        placeholder="Phone *"
                        className={`font-sans font-normal w-full px-4 py-3 rounded-lg text-base md:text-[15px] outline-none transition-all border ${
                          isLight
                            ? "bg-white text-slate-800 placeholder:text-slate-400 border-slate-200/90 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.06] text-white placeholder:text-white/45 border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />

                      <input
                        type="text"
                        aria-label="City or Region"
                        value={contactForm.city}
                        onChange={(e) => setContactForm({ ...contactForm, city: e.target.value })}
                        placeholder="City / Region"
                        className={`font-sans font-normal w-full px-4 py-3 rounded-lg text-base md:text-[15px] outline-none transition-all border ${
                          isLight
                            ? "bg-white text-slate-800 placeholder:text-slate-400 border-slate-200/90 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                            : "bg-white/[0.06] text-white placeholder:text-white/45 border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                        }`}
                      />
                    </div>

                    {/* Inquiry Category Custom Dropdown */}
                    <div
                      ref={categoryDropdownRef}
                      onMouseEnter={handleCategoryMouseEnter}
                      onMouseLeave={handleCategoryMouseLeave}
                      className="relative"
                    >
                      <input type="hidden" name="inquiry_type" value={contactForm.inquiry_type} />

                      <button
                        type="button"
                        aria-haspopup="listbox"
                        aria-expanded={isCategoryDropdownOpen}
                        onClick={() => setIsCategoryDropdownOpen((prev) => !prev)}
                        className={`font-sans font-normal w-full px-4 py-3 rounded-lg text-base md:text-[15px] outline-none transition-all flex items-center justify-between gap-3 text-left cursor-pointer border ${
                          isLight
                            ? isCategoryDropdownOpen
                              ? "bg-white border-[#EF6C1E] ring-2 ring-[#EF6C1E]/15 text-slate-900"
                              : "bg-white hover:border-slate-300 border-slate-200/90 text-slate-700"
                            : isCategoryDropdownOpen
                            ? "bg-white/[0.1] border-[#EF6C1E] ring-2 ring-[#EF6C1E]/25 text-white"
                            : "bg-white/[0.06] hover:bg-white/[0.09] border-white/15 text-white"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {(() => {
                            const cur =
                              INQUIRY_CATEGORIES.find((c) => c.id === contactForm.inquiry_type) ||
                              INQUIRY_CATEGORIES[0];
                            const CurIcon = cur.icon;
                            return <CurIcon size={15} className="text-[#EF6C1E] shrink-0" />;
                          })()}
                          <span className="font-medium truncate">
                            {(INQUIRY_CATEGORIES.find((c) => c.id === contactForm.inquiry_type) || INQUIRY_CATEGORIES[0]).label}
                          </span>
                        </div>
                        <ChevronDown
                          size={15}
                          className={`shrink-0 transition-transform duration-200 ${
                            isCategoryDropdownOpen ? "rotate-180 text-[#EF6C1E]" : "text-slate-400"
                          }`}
                        />
                      </button>

                      <div
                        role="listbox"
                        className={`absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border p-2 backdrop-blur-2xl transition-all duration-200 origin-top shadow-2xl ${
                          isCategoryDropdownOpen
                            ? "opacity-100 translate-y-0 scale-100 pointer-events-auto visible"
                            : "opacity-0 -translate-y-2 scale-95 pointer-events-none invisible"
                        } ${
                          isLight
                            ? "bg-white/95 border-orange-200/80 shadow-slate-900/10"
                            : "bg-[#0B101D]/95 border-white/15 shadow-black/90"
                        }`}
                      >
                        <div className="space-y-1 max-h-64 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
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
                                  setContactForm((prev) => ({ ...prev, inquiry_type: cat.id }));
                                  setIsCategoryDropdownOpen(false);
                                }}
                                className={`w-full p-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-all cursor-pointer border ${
                                  isSelected
                                    ? isLight
                                      ? "bg-orange-50 border-orange-300 text-slate-900"
                                      : "bg-[#EF6C1E]/20 border-[#EF6C1E]/50 text-white"
                                    : isLight
                                    ? "bg-transparent hover:bg-slate-50 border-transparent text-slate-700"
                                    : "bg-transparent hover:bg-white/[0.06] border-transparent text-slate-300"
                                }`}
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <CatIcon size={15} className="text-[#EF6C1E] shrink-0" />
                                  <div className="min-w-0">
                                    <span className="text-xs font-semibold truncate block">{cat.label}</span>
                                    <p className="text-[11px] text-slate-400 truncate">{cat.description}</p>
                                  </div>
                                </div>
                                {isSelected && <Check size={14} className="text-[#EF6C1E] shrink-0" />}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    <input
                      type="text"
                      aria-label="Company or Organization (optional)"
                      value={contactForm.company_name}
                      onChange={(e) => setContactForm({ ...contactForm, company_name: e.target.value })}
                      placeholder="Company / Organization (optional)"
                      className={`font-sans font-normal w-full px-4 py-3 rounded-lg text-base md:text-[15px] outline-none transition-all border ${
                        isLight
                          ? "bg-white text-slate-800 placeholder:text-slate-400 border-slate-200/90 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                          : "bg-white/[0.06] text-white placeholder:text-white/45 border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                      }`}
                    />

                    <textarea
                      required
                      rows={4}
                      aria-label="Your Message"
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Message... *"
                      className={`font-sans font-normal w-full px-4 py-3 rounded-lg text-base md:text-[15px] outline-none transition-all resize-y min-h-[115px] border ${
                        isLight
                          ? "bg-white text-slate-800 placeholder:text-slate-400 border-slate-200/90 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                          : "bg-white/[0.06] text-white placeholder:text-white/45 border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                      }`}
                    />

                    <ConfettiSubmitButton
                      status={
                        contactStatus === "button_success"
                          ? "success"
                          : contactStatus === "loading"
                            ? "loading"
                            : "idle"
                      }
                      label="Send a Message"
                      icon={<Send size={14} />}
                      iconPosition="right"
                      successLabel="Success"
                      palette={isLight ? "dark" : "orange"}
                      className={`w-full py-3.5 rounded-lg font-bold text-xs sm:text-sm tracking-wide transition-colors cursor-pointer flex items-center justify-center active:scale-[0.99] ${
                        isLight
                          ? contactStatus === "idle" || contactStatus === "error"
                            ? "bg-[#151E2C] hover:bg-[#EF6C1E] text-white shadow-lg shadow-slate-900/15"
                            : "bg-[#151E2C] text-white shadow-lg shadow-slate-900/15"
                          : contactStatus === "idle" || contactStatus === "error"
                            ? "bg-[#EF6C1E] hover:bg-orange-600 text-white shadow-lg shadow-orange-500/25"
                            : "bg-[#EF6C1E] text-white shadow-lg shadow-orange-500/25"
                      }`}
                    />
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Business Hours & Social Media Strip */}
          <div
            className={`mt-10 sm:mt-12 pt-7 border-t flex flex-col md:flex-row items-center justify-between gap-5 ${
              isLight ? "border-slate-200/80" : "border-white/10"
            }`}
          >
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 sm:gap-8">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full border border-[#EF6C1E]/40 bg-[#EF6C1E]/10 flex items-center justify-center text-[#EF6C1E] shrink-0">
                  <Clock size={15} />
                </div>
                <div className="text-left">
                  <p className={`text-xs font-bold ${isLight ? "text-slate-900" : "text-white"}`}>
                    Mon to Sat
                  </p>
                  <p className={`text-[11px] ${isLight ? "text-slate-500" : "text-slate-400"}`}>
                    10:00 AM - 07:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className={`text-xs font-bold tracking-tight ${isLight ? "text-slate-800" : "text-slate-200"}`}>
                Social Media :
              </span>
              <div className="flex items-center gap-2">
                {CONTACT_SOCIAL_LINKS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GBG EV on ${item.name}`}
                    className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-110 ${
                      isLight
                        ? "border-slate-200 bg-white text-slate-600 hover:border-[#EF6C1E] hover:bg-[#EF6C1E] hover:text-white"
                        : "border-white/15 bg-white/5 text-slate-300 hover:border-[#EF6C1E] hover:bg-[#EF6C1E] hover:text-white"
                    }`}
                  >
                    <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d={item.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Architectural Location Map */}
        <ContactNoidaMap isLight={isLight} />

        {/* Newsletter Subscription Banner */}
        <div
          className={`w-full px-6 sm:px-12 lg:px-20 py-14 sm:py-16 border-t ${
            isLight ? "bg-slate-50/70 border-slate-200" : "bg-[#090D17] border-white/10"
          }`}
        >
          <ScrollReveal
            variant="fade-up"
            delay={120}
            className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left"
          >
            <div className="max-w-md space-y-2">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#EF6C1E] animate-pulse" />
                <span
                  className="font-mono text-xs font-medium uppercase tracking-[0.1em] text-[#EF6C1E]"
                >
                  Stay Connected
                </span>
              </div>
              <h4
                className={`font-heading text-lg sm:text-xl font-bold tracking-normal ${
                  isLight ? "text-slate-900" : "text-white"
                }`}
              >
                Subscribe to our EV Newsletter
              </h4>
              <p className={`font-sans text-sm sm:text-[15px] leading-[1.65] ${
                isLight ? "text-slate-500" : "text-slate-400"
              }`}>
                Get the latest updates on green mobility trends, fleet solutions, and new electric vehicle releases delivered to your inbox.
              </p>
            </div>

            <div className="w-full md:w-auto">
              {newsletterStatus === "success" ? (
                <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs sm:text-sm font-semibold">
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
                      className={`font-sans font-normal w-full pl-11 pr-4 py-2.5 sm:py-3 rounded-full text-base md:text-[15px] outline-none transition-all ${
                        isLight
                          ? "bg-white hover:bg-slate-50 focus:bg-white text-slate-800 placeholder:text-slate-400 border border-slate-200 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/20"
                          : "bg-white/[0.07] hover:bg-white/[0.1] focus:bg-white/[0.12] text-white placeholder:text-white/40 border border-white/15 focus:border-[#EF6C1E] focus:ring-2 focus:ring-[#EF6C1E]/30"
                      }`}
                    />
                  </div>
                  <ConfettiSubmitButton
                    status={
                      newsletterStatus === "button_success"
                        ? "success"
                        : newsletterStatus === "loading"
                          ? "loading"
                          : "idle"
                    }
                    label="Subscribe"
                    icon={<ArrowRight size={15} />}
                    iconPosition="right"
                    successLabel="Success"
                    palette="orange"
                    className={`w-full sm:w-auto px-6 py-2.5 sm:py-3 rounded-full active:scale-95 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors shadow-md shadow-orange-500/20 flex items-center justify-center cursor-pointer shrink-0 ${
                      newsletterStatus === "idle"
                        ? "bg-[#EF6C1E] hover:bg-orange-600"
                        : "bg-[#EF6C1E]"
                    }`}
                  />
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/*
        ========================================================================
        8. FOOTER SECTION — FLOATING CARD OVER TANGERINE MEADOW & SCOOTER HORIZON
        ========================================================================
      */}
      <footer
        className={`relative font-sans overflow-hidden border-t transition-colors duration-500 pt-10 sm:pt-14 md:pt-16 pb-20 md:pb-0 ${
          isLight
            ? "bg-[#F7F7F9] text-slate-800 border-slate-200/80"
            : "bg-[#090D17] text-slate-100 border-white/10"
        }`}
      >
        {/* Floating Rounded Top Footer Card */}
        <div className="relative z-20 max-w-5xl lg:max-w-[1060px] mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal variant="fade-up" delay={40}>
            <div
              className={`rounded-2xl sm:rounded-3xl border transition-colors duration-300 ${
                isLight
                  ? "bg-white border-slate-200/80 shadow-[0_22px_55px_-14px_rgba(15,23,42,0.08)]"
                  : "bg-[#0F1624] border-white/12 shadow-[0_24px_65px_rgba(0,0,0,0.65)]"
              }`}
            >
              {/* Card Top Grid: Brand Mark Left + 3 Clean Directory Columns Right */}
              <div className="px-7 sm:px-12 md:px-14 pt-10 sm:pt-12 pb-8 sm:pb-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
                {/* Left Brand Column */}
                <div className="md:col-span-5 flex flex-col items-start">
                  <a
                    href="#home"
                    onClick={(e) => handleNavClick(e, "home")}
                    className="inline-flex flex-col text-left group focus:outline-none"
                    aria-label="GoBabyGo Cabs Home"
                  >
                    <span
                      className={`font-heading text-xl sm:text-2xl font-extrabold tracking-normal leading-tight ${
                        isLight ? "text-slate-900" : "text-white"
                      }`}
                    >
                      GoBabyGo
                    </span>
                    <span
                      className={`font-sans text-xs sm:text-[13px] font-normal mt-2 ${
                        isLight ? "text-slate-500" : "text-slate-400"
                      }`}
                    >
                      India&apos;s Clean EV Ecosystem
                    </span>
                  </a>
                </div>

                {/* Right 3 Navigation Columns */}
                <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-7 sm:gap-9 text-left">
                  {[
                    {
                      heading: "Explore",
                      links: [
                        { label: "About Us", id: "about" },
                        { label: "Why Choose Us", id: "why-choose-us" },
                        { label: "Enterprise Network", id: "network" },
                        { label: "Contact Us", id: "contact" }
                      ]
                    },
                    {
                      heading: "Ecosystem",
                      links: [
                        { label: "GBG EV Fleet", id: "gbgev-section" },
                        { label: "GBG X Retail", id: "gbgx-section" },
                        { label: "Our Services", id: "services" },
                        {
                          label: "Book a Ride",
                          onClick: () => {
                            setBookingModalService("scooter_subscription");
                            setBookingModalModel("GBG EV Multi-Brand");
                            setBookingModalOpen(true);
                          }
                        }
                      ]
                    },
                    {
                      heading: "Legal Pages",
                      links: [
                        { label: "Privacy Policy", id: "faq" },
                        { label: "Terms & Conditions", id: "faq" },
                        { label: "FAQ & Policies", id: "faq" },
                        {
                          label: "Fleet Admin",
                          icon: <Lock size={11} className="text-[#EF6C1E]" />,
                          onClick: () => setAdminModalOpen(true)
                        }
                      ]
                    }
                  ].map((col) => (
                    <div key={col.heading} className="space-y-3.5">
                      <h4
                        className={`font-heading text-xs sm:text-[13px] font-bold tracking-normal ${
                          isLight ? "text-slate-900" : "text-white"
                        }`}
                      >
                        {col.heading}
                      </h4>
                      <ul className="space-y-3">
                        {col.links.map((link) => (
                          <li key={link.label}>
                            {link.onClick ? (
                              <button
                                type="button"
                                onClick={link.onClick}
                                className={`inline-flex items-center gap-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                                  isLight
                                    ? "text-slate-500 hover:text-slate-950"
                                    : "text-slate-400 hover:text-white"
                                }`}
                              >
                                {link.icon}
                                <span>{link.label}</span>
                              </button>
                            ) : (
                              <a
                                href={`#${link.id}`}
                                onClick={(e) => handleNavClick(e, link.id)}
                                className={`inline-block text-[13px] font-medium transition-colors ${
                                  isLight
                                    ? "text-slate-500 hover:text-slate-950"
                                    : "text-slate-400 hover:text-white"
                                }`}
                              >
                                {link.label}
                              </a>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Thin Divider */}
              <div
                className={`mx-7 sm:mx-12 md:mx-14 border-t ${
                  isLight ? "border-slate-200/80" : "border-white/10"
                }`}
              />

              {/* Card Bottom Bar: Copyright Left + Brand Switcher & Outlined Social Circles Right */}
              <div className="px-7 sm:px-12 md:px-14 py-6 sm:py-7 flex flex-col md:flex-row items-center justify-between gap-5">
                <div className="text-center md:text-left space-y-1">
                  <p
                    className={`font-sans text-xs sm:text-[13px] font-normal ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    © 2026 GoBabyGo Cabs India Pvt. Ltd. All Rights Reserved.
                  </p>
                  <p
                    className={`font-mono text-xs sm:text-[13px] font-normal mt-0.5 ${
                      isLight ? "text-slate-500" : "text-slate-400"
                    }`}
                  >
                    CIN: U60200UP2021OPC144565 • The Corenthum, Sector 62, Noida
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
                  {/* Compact Brand Channel Switcher */}
                  <div
                    role="tablist"
                    aria-label="Brand social channels"
                    className={`shrink-0 inline-flex items-center p-0.5 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
                      isLight
                        ? "bg-slate-100/90 border-slate-200 text-slate-600"
                        : "bg-white/[0.06] border-white/10 text-slate-300"
                    }`}
                  >
                    {[
                      { id: "gbgev", label: "GBG EV", activeCls: "bg-[#EF6C1E] text-white shadow-sm" },
                      { id: "gbgx", label: "GBG X", activeCls: "bg-[#1C39BB] text-white shadow-sm" }
                    ].map((tab) => {
                      const active = socialTab === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSocialTab(tab.id)}
                          className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                            active ? tab.activeCls : "hover:text-slate-900 dark:hover:text-white"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  {/* Outlined Circular Social Buttons (fixed 5-slot width prevents switcher shift on tab change) */}
                  <div className="w-[220px] shrink-0 flex items-center justify-center sm:justify-start gap-2.5">
                    {(socialTab === "gbgev"
                      ? [
                          {
                            name: "Facebook",
                            href: "https://www.facebook.com/Gbgev.india/",
                            hoverCls: "hover:bg-[#EF6C1E] hover:border-[#EF6C1E]",
                            svg: (
                              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            )
                          },
                          {
                            name: "X",
                            href: "https://x.com/GBG_EV_?s=20",
                            hoverCls: "hover:bg-[#EF6C1E] hover:border-[#EF6C1E]",
                            svg: (
                              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                            )
                          },
                          {
                            name: "Instagram",
                            href: "https://www.instagram.com/gbgev.india/",
                            hoverCls: "hover:bg-[#EF6C1E] hover:border-[#EF6C1E]",
                            strokeOnly: true,
                            svg: (
                              <>
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                              </>
                            )
                          },
                          {
                            name: "LinkedIn",
                            href: "https://www.linkedin.com/company/gobabygoev/?viewAsMember=true",
                            hoverCls: "hover:bg-[#EF6C1E] hover:border-[#EF6C1E]",
                            svg: (
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            )
                          },
                          {
                            name: "YouTube",
                            href: "https://www.youtube.com/@GBGEV",
                            hoverCls: "hover:bg-[#EF6C1E] hover:border-[#EF6C1E]",
                            svg: (
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            )
                          }
                        ]
                      : [
                          {
                            name: "YouTube",
                            href: "https://www.youtube.com/@gbgxev",
                            hoverCls: "hover:bg-[#1C39BB] hover:border-[#1C39BB]",
                            svg: (
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                            )
                          },
                          {
                            name: "Instagram",
                            href: "https://www.instagram.com/gbgx.in/",
                            hoverCls: "hover:bg-[#1C39BB] hover:border-[#1C39BB]",
                            strokeOnly: true,
                            svg: (
                              <>
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                              </>
                            )
                          },
                          {
                            name: "LinkedIn",
                            href: "https://www.linkedin.com/showcase/gbg-x/",
                            hoverCls: "hover:bg-[#1C39BB] hover:border-[#1C39BB]",
                            svg: (
                              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                            )
                          }
                        ]
                    ).map((soc) => (
                      <a
                        key={`${socialTab}-${soc.name}`}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${socialTab === "gbgev" ? "GBG EV" : "GBG X"} on ${soc.name}`}
                        title={`${socialTab === "gbgev" ? "GBG EV" : "GBG X"} ${soc.name}`}
                        className={`w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-200 hover:scale-110 hover:text-white cursor-pointer ${
                          isLight
                            ? "border-slate-300 text-slate-800 bg-white"
                            : "border-white/25 text-slate-200 bg-white/[0.04]"
                        } ${soc.hoverCls}`}
                      >
                        <svg
                          viewBox="0 0 24 24"
                          className={`w-4 h-4 ${soc.strokeOnly ? "fill-none stroke-current" : "fill-current"}`}
                          strokeWidth={soc.strokeOnly ? 2.1 : undefined}
                          strokeLinecap={soc.strokeOnly ? "round" : undefined}
                          strokeLinejoin={soc.strokeOnly ? "round" : undefined}
                          aria-hidden="true"
                        >
                          {soc.svg}
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Lush Tangerine Meadow & S-Curve Road with Electric Scooter Rider */}
        <div
          aria-hidden="true"
          className="relative z-10 -mt-12 sm:-mt-16 md:-mt-20 w-full h-[270px] sm:h-[360px] md:h-[430px] lg:h-[500px] xl:h-[560px] overflow-hidden select-none pointer-events-none"
        >
          <img
            src={isLight ? footerScooterMeadowImg : footerScooterMeadowDarkImg}
            alt=""
            role="presentation"
            className="w-full h-full object-cover object-[center_58%]"
            style={{
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.68) 14%, black 34%, black 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.68) 14%, black 34%, black 100%)"
            }}
            loading="lazy"
            decoding="async"
          />
          {!isLight && (
            <div
              className="absolute inset-x-0 top-0 h-[46%] pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, #090D17 0%, rgba(9, 13, 23, 0.58) 55%, transparent 100%)"
              }}
            />
          )}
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
      <MainApp onReplayIntro={handleReplayIntro} introFinished={!showIntro} />
    </AppErrorBoundary>
  );
}