// ==============================================================
// HOME SERVICE LANDING — INDY ROOFTOPS LLC
// Generado para: Franco — Go Surge Digital
// Cliente: Mitchel Dotson / Indy Rooftops LLC
// Rubro: Roofing
// Ubicación: Indianapolis, IN
// ==============================================================

import { useState } from 'react';
import {
  Phone,
  Mail,
  CheckCircle,
  AlertTriangle,
  Zap,
  Clock,
  ArrowRight,
  TrendingUp,
  Shield,
  Star,
  MapPin,
  ChevronDown,
} from 'lucide-react';

// ╔══════════════════════════════════════════════════════════════╗
// ║                     CONFIG DEL CLIENTE                      ║
// ║          PRECISION RESTORATION OF TEXAS — SPRING             ║
// ╚══════════════════════════════════════════════════════════════╝

const CLIENT_CONFIG = {
  // ── DATOS BÁSICOS ──────────────────────────────────────────────
  businessName: 'Precision Restoration of Texas',
  tagline: 'Spring’s 5.0★ Leaders in Emergency Restoration',
  location: 'Spring, TX — Serving Greater Houston & The Woodlands',
  phone: '281-318-7711', // Teléfono principal de Precision
  email: 'office@pro-texas.com',
  ownerName: 'Lucas',

  // ── BRANDING ───────────────────────────────────────────────────
  logoUrl:
    'https://pro-texas.com/wp-content/uploads/2020/06/cropped-Precision-Logo-Primary-RGB-3-color-black-e1738627015425.png.webp',
  primaryColor: '#003366', // Azul Deep Navy Precision
  primaryColorDark: '#002244',
  accentColor: '#FF3300', // Rojo "Urgencia / Precisión"

  // ── HERO SECTION ───────────────────────────────────────────────
  heroImage:
    'https://lh3.googleusercontent.com/p/AF1QipMsVzIgsVBjuQgASgOhRw8pxH7ga82cuF9yJAwv=s1360-w1360-h1020-rw',
  heroHeadline: 'Proven Excellence. Rapid Houston Response.',
  heroSubheadline:
    'With a perfect 5.0 rating and 203+ verified reviews, we are Spring’s most trusted restoration team. Family-owned, local, and on-site 24/7.',
  heroBadge: '⭐ Perfect 5.0 Rating — 203 Verified Reviews',

  // ── AUDIT SECTION ──────────────────────────────────────────────
  auditTitle: 'Your Perfect Reputation is Buried.',
  auditSubtitle:
    'You have 203 reviews, but your agency-built site is leaking leads.',
  auditItems: [
    {
      severity: 'critical',
      title: 'Standard Agency Friction',
      detail:
        'Your current site is built like a corporate brochure, not an emergency dispatch engine. In Spring, a homeowner with a flood needs a phone number, not a "Services" menu. You are paying for clicks that never call.',
      icon: 'zap',
    },
    {
      severity: 'critical',
      title: 'Invisible Authority (203 Reviews Hidden)',
      detail:
        '203 five-star reviews is your #1 trust asset. In your current site, this is just a small detail. We weaponized this "Perfect" reputation to crush the competition in the first 2 seconds.',
      icon: 'shield',
    },
    {
      severity: 'warning',
      title: 'Mobile Response Gap',
      detail:
        "Emergency searches in the Houston area happen on mobile. If your site doesn't offer 1-tap dialing immediately, homeowners call the next person on the list. We eliminated that friction.",
      icon: 'alert',
    },
  ],

  // ── SOLUCIÓN ───────────────────────────────────────────────────
  solutionTitle: 'The Precision Performance Funnel',
  solutionSubtitle:
    'Built to turn your impeccable reputation into booked phone calls.',
  solutionItems: [
    {
      title: 'Reputation Weaponization',
      description:
        'We lead with your 203 perfect reviews and family-owned status. This instantly positions Lucas as the most reliable pro in North Houston.',
      stat: '203',
      statLabel: 'perfect reviews',
    },
    {
      title: 'High-Speed Dispatch UX',
      description:
        'A zero-friction environment specifically for Google Ads. No navigation, no distractions—just a direct path to (281) 318-7711.',
      stat: '24/7',
      statLabel: 'dispatch',
    },
    {
      title: 'Direct Claim Authority',
      description:
        'Highlighting direct insurance billing and local ownership to remove financial stress for the homeowner from the very first click.',
      stat: 'Local',
      statLabel: 'experts',
    },
  ],

  // ── TRUST / SOCIAL PROOF ───────────────────────────────────────
  stats: [
    { value: '5.0★', label: 'Google Rating' },
    { value: '203+', label: 'Verified Reviews' },
    { value: 'Family', label: 'Owned & Operated' },
    { value: '24/7', label: 'Rapid Response' },
  ],
  certifications: [
    'IICRC Certified Restoration Specialists',
    'Fully Licensed and Insured in Texas',
    'Direct Billing to All Insurance Carriers',
    'Family-Owned & Community Trusted',
  ],

  // ── CTA FINAL ──────────────────────────────────────────────────
  ctaHeadline: 'Lucas, Stop Losing Spring Leads to Agency Friction.',
  ctaBody:
    "You have a perfect reputation. It's time your digital presence worked as hard as your team. Let's show you how a high-performance funnel can maximize your ROI and stop the ad spend leak today.",
  ctaButtonText: 'View My Performance Audit',
  ctaSecondaryText: 'Or call for dispatch:',

  // ── FAQ ────────────────────────────────────────────────────────
  faqItems: [
    {
      q: 'Do you offer 24/7 emergency water damage response in Spring?',
      a: 'Yes. We are locally based in Spring and available 24/7. Our team typically arrives on-site within 60 minutes or less of your emergency call.',
    },
    {
      q: 'Is Precision Restoration fully licensed and insured?',
      a: 'Absolutely. We are fully licensed, insured, and IICRC certified to handle any residential or commercial restoration project in Texas.',
    },
    {
      q: 'Do you work directly with my insurance company?',
      a: 'Yes! We specialize in insurance claim management, working directly with your adjuster and billing your carrier to minimize your stress.',
    },
  ],
};

// ╔══════════════════════════════════════════════════════════════╗
// ║              FIN CONFIG — NO TOCAR ABAJO                    ║
// ╚══════════════════════════════════════════════════════════════╝

// Helpers
const hex = (color, alpha = 1) => {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const severityConfig = {
  critical: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
    badgeText: 'Critical',
    iconColor: 'text-red-500',
  },
  warning: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    badgeText: 'Needs Fix',
    iconColor: 'text-amber-500',
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
    badgeText: 'Improvement',
    iconColor: 'text-blue-500',
  },
};

const AuditIcon = ({ icon, className }) => {
  const props = { size: 22, className };
  if (icon === 'alert') return <AlertTriangle {...props} />;
  if (icon === 'zap') return <Zap {...props} />;
  if (icon === 'map') return <MapPin {...props} />;
  if (icon === 'shield') return <Shield {...props} />;
  return <AlertTriangle {...props} />;
};

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 text-base">{q}</span>
        <ChevronDown
          size={20}
          className={`text-gray-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-6 pb-4 border-t border-gray-100 bg-gray-50/50">
          <p className="text-gray-600 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const c = CLIENT_CONFIG;
  const primary = c.primaryColor;
  const accent = c.accentColor;

  return (
    <div
      className="min-h-screen bg-white font-sans text-gray-900"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* ─── STICKY HEADER ────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {c.logoUrl ? (
              <img
                src={c.logoUrl}
                alt={c.businessName}
                className="h-14 w-auto object-contain"
              />
            ) : (
              <span className="font-bold text-lg" style={{ color: primary }}>
                {c.businessName}
              </span>
            )}
          </div>
          <a
            href={`tel:${c.phone}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all text-white"
            style={{ backgroundColor: primary }}
          >
            <Phone size={16} />
            {c.phone}
          </a>
        </div>
      </header>

      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url(${c.heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 backdrop-blur-sm"
              style={{ backgroundColor: hex(primary, 0.2), color: '#fff' }}
            >
              <Zap size={13} />
              {c.heroBadge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {c.heroHeadline}
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-xl leading-relaxed">
              {c.heroSubheadline}
            </p>
            <a
              href={`tel:${c.phone}`}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-base transition-transform hover:scale-[1.02] text-white" // <--- CAMBIADO A text-white
              style={{ backgroundColor: primary }} // Mantené el color primary (el azul)
            >
              <Phone size={20} />
              Call Now — Free Inspection
            </a>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {c.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold" style={{ color: primary }}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AUDIT SECTION ────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ backgroundColor: hex(primary, 0.1), color: primary }}
            >
              <AlertTriangle size={13} />
              AUDIT FINDINGS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {c.auditTitle}
            </h2>
            <p className="text-gray-500 text-lg">{c.auditSubtitle}</p>
          </div>

          <div className="space-y-4">
            {c.auditItems.map((item) => {
              const s = severityConfig[item.severity];
              return (
                <div
                  key={item.title}
                  className={`${s.bg} ${s.border} border rounded-2xl p-6`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`mt-0.5 flex-shrink-0 ${s.iconColor}`}>
                      <AuditIcon icon={item.icon} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 text-base">
                          {item.title}
                        </h3>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.badge}`}
                        >
                          {s.badgeText}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Callout */}
          <div
            className="mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{
              backgroundColor: hex(primary, 0.07),
              border: `1px solid ${hex(primary, 0.2)}`,
            }}
          >
            <div>
              <p className="font-semibold text-gray-900">
                These aren't opinions — these are measurable leaks in your
                roofing funnel.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                We can fix all of the above. Want us to show you exactly how?
              </p>
            </div>
            <a
              href={`tel:${c.phone}`}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: primary }}
            >
              Talk to Us
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── SOLUTION SECTION ─────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ backgroundColor: hex(primary, 0.1), color: primary }}
            >
              <CheckCircle size={13} />
              THE SOLUTION
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {c.solutionTitle}
            </h2>
            <p className="text-gray-500 text-lg">{c.solutionSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {c.solutionItems.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: hex(primary, 0.1) }}
                >
                  <TrendingUp size={22} style={{ color: primary }} />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span
                    className="text-3xl font-bold"
                    style={{ color: primary }}
                  >
                    {item.stat}
                  </span>
                  <span className="text-sm text-gray-400">
                    {item.statLabel}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {c.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-600"
              >
                <CheckCircle size={14} style={{ color: primary }} />
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Common Questions
            </h2>
            <p className="text-gray-500">
              Everything {c.ownerName} gets asked before every roofing job.
            </p>
          </div>
          <div className="space-y-3">
            {c.faqItems.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: primary }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 mb-6">
            <Clock size={14} className="text-white/80" />
            <span className="text-white/90 text-xs font-medium">
              Free audit — no obligation
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {c.ctaHeadline}
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            {c.ctaBody}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:francocervino.media@gmail.com?subject=Free Audit Request - Indy Rooftops"
              className="flex items-center gap-3 px-8 py-4 bg-white rounded-xl font-bold text-base transition-transform hover:scale-[1.02] shadow-lg"
              style={{ color: primary }}
            >
              <Mail size={20} />
              {c.ctaButtonText}
            </a>
          </div>

          <p className="text-white/60 text-sm mt-6">
            Questions?{' '}
            <a
              href="mailto:francocervino.media@gmail.com"
              className="text-white underline underline-offset-2 font-semibold"
            >
              Contact Our Support Team
            </a>
          </p>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="bg-gray-900 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-white font-semibold text-sm">{c.businessName}</p>
            <p className="text-gray-400 text-xs mt-1">{c.location}</p>
          </div>
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <a
              href={`tel:${c.phone}`}
              className="flex items-center gap-1.5 hover:text-gray-200"
            >
              <Phone size={13} /> {c.phone}
            </a>
            <span>·</span>
            <a href={`mailto:${c.email}`} className="hover:text-gray-200">
              {c.email}
            </a>
          </div>
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} {c.businessName}
          </p>
        </div>
      </footer>
    </div>
  );
}
