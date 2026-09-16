import React from 'react';
import {
  ShieldCheck,
  Award,
  FlaskConical,
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Lock,
  Globe,
  Scale,
  Microscope,
  Beaker,
  Stamp,
  BadgeCheck,
  ClipboardCheck,
} from 'lucide-react';

export const LandingTrustQuality: React.FC = () => {
  const standards = [
    {
      id: 'nm-onssa',
      icon: ShieldCheck,
      title: 'Normes Marocaines & ONSSA',
      short: 'Normes NM',
      description:
        'Formulations et dosages d\'additifs rigoureusement alignés sur les textes réglementaires marocains et arrêtés d\'étiquetage.',
      accent: '#0D9488',
      accentSoft: '#CCFBF1',
      accentGlow: 'rgba(13,148,136,0.35)',
      badge: 'Conformité nationale',
      ref: 'NM 08.0.002 · NM 08.5.090',
    },
    {
      id: 'codex',
      icon: Globe,
      title: 'Codex Alimentarius (FAO/OMS)',
      short: 'Codex',
      description:
        'Spécifications de pureté, limites maximales de résidus (LMR) et bonnes pratiques de sécurité sanitaire à l\'échelle internationale.',
      accent: '#2563EB',
      accentSoft: '#DBEAFE',
      accentGlow: 'rgba(37,99,235,0.35)',
      badge: 'Standard mondial',
      ref: 'CAC/GL · CXS 192-1995',
    },
    {
      id: 'haccp',
      icon: ClipboardCheck,
      title: 'HACCP & ISO 22000',
      short: 'HACCP',
      description:
        'Points critiques (CCP) identifiés à chaque étape clé — acidification, barème thermique, filtration, détection de métaux.',
      accent: '#D97706',
      accentSoft: '#FEF3C7',
      accentGlow: 'rgba(217,119,6,0.35)',
      badge: 'Sécurité sanitaire',
      ref: 'ISO 22000:2018 · Codex CXC 1-1969',
    },
    {
      id: 'pilot',
      icon: FlaskConical,
      title: 'Validation pilote & rhéologique',
      short: 'Validation',
      description:
        'Paramètres physico-chimiques réalistes (°Brix, pH actif, viscosité, extrait sec) testés sur des matrices reproductibles en laboratoire.',
      accent: '#7C3AED',
      accentSoft: '#EDE9FE',
      accentGlow: 'rgba(124,58,237,0.35)',
      badge: 'Reproductibilité',
      ref: 'Lots pilotes 20-500 kg',
    },
  ];

  const verification = [
    { step: '01', label: 'Rédaction & sourcing', by: 'Ingénieurs R&D' },
    { step: '02', label: 'Audit technique', by: 'Comité scientifique' },
    { step: '03', label: 'Essai pilote', by: 'Labo partenaire' },
    { step: '04', label: 'Contrôle conformité', by: 'Qualité & réglementaire' },
    { step: '05', label: 'Publication & veille', by: 'Mises à jour continues' },
  ];

  return (
    <section
      id="trust-section"
      className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden"
    >
      {/* ═══ Ambient backgrounds ══════════════════ */}
      <div
        className="pointer-events-none absolute -top-24 right-1/4 w-[600px] h-[500px] opacity-25 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(13,148,136,0.35) 0%, transparent 65%)',
        }}
      />
      <div
        className="pointer-events-none absolute bottom-0 -left-32 w-[550px] h-[500px] opacity-20 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.4) 0%, transparent 65%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══ Section header ══════════════════════ */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] mb-6">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" strokeWidth={2.5} />
            <span className="text-[11.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
              Sécurité & rigueur scientifique
            </span>
          </div>

          <h2 className="text-[34px] sm:text-[44px] lg:text-[48px] font-black text-[#0F172A] leading-[1.08] tracking-[-0.03em]">
            Une conformité réglementaire{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-[#0D9488] via-[#2563EB] to-[#7C3AED] bg-clip-text text-transparent">
                irréprochable
              </span>
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-3 z-0"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                fill="none"
              >
                <path
                  d="M2 8C60 3 140 2 298 6"
                  stroke="#FB7185"
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.5"
                />
              </svg>
            </span>
            <span className="text-slate-300">.</span>
          </h2>

          <p className="mt-5 text-[15px] sm:text-[16.5px] leading-relaxed text-slate-600 max-w-2xl mx-auto">
            La sécurité du consommateur et la conformité légale sont au cœur de chaque
            formulation hébergée sur FORMULAPRO®.
          </p>
        </div>

        {/* ═══ 4 Standards cards ═══════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {standards.map((std) => {
            const Icon = std.icon;
            return (
              <div
                key={std.id}
                className="group relative flex flex-col rounded-[2rem] bg-white border border-slate-200/70 p-5 transition-all duration-400 hover:-translate-y-1.5 overflow-hidden shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)] hover:shadow-[0_24px_50px_-20px_var(--glow)]"
                style={{
                  // @ts-expect-error CSS custom prop
                  '--glow': std.accentGlow,
                }}
              >
                {/* Colored top rim */}
                <div
                  className="absolute top-0 left-0 right-0 h-1 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(90deg, ${std.accent}00, ${std.accent}, ${std.accent}00)`,
                    opacity: 0.7,
                  }}
                />

                {/* Corner glow blob */}
                <div
                  className="pointer-events-none absolute -top-16 -right-16 w-40 h-40 rounded-full opacity-0 group-hover:opacity-100 blur-[60px] transition-opacity duration-500"
                  style={{ background: std.accent }}
                />

                {/* Header: icon + badge */}
                <div className="relative flex items-start justify-between mb-5">
                  {/* Icon chip with seal ring */}
                  <div className="relative">
                    <div
                      className="relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 shadow-[0_6px_20px_-8px_var(--glow)]"
                      style={{ background: std.accentSoft, color: std.accent }}
                    >
                      <Icon className="w-6 h-6" strokeWidth={2.5} />
                    </div>
                    {/* tiny seal dot */}
                    <span
                      className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full ring-2 ring-white"
                      style={{ background: std.accent }}
                    >
                      <BadgeCheck className="w-3 h-3 text-white" strokeWidth={3} />
                    </span>
                  </div>

                  {/* Badge */}
                  <span
                    className="inline-flex items-center px-2.5 py-1 rounded-full text-[9.5px] font-black uppercase tracking-[0.1em]"
                    style={{ background: std.accentSoft, color: std.accent }}
                  >
                    {std.badge}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="relative text-[15.5px] font-black text-[#0F172A] leading-snug tracking-tight mb-2"
                >
                  {std.title}
                </h3>

                {/* Description */}
                <p className="relative text-[12.5px] text-slate-600 leading-relaxed flex-1">
                  {std.description}
                </p>

                {/* Ref strip */}
                <div className="relative mt-4 pt-3 border-t border-slate-100">
                  <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-1">
                    Référentiel
                  </div>
                  <div
                    className="text-[11px] font-mono font-bold"
                    style={{ color: std.accent }}
                  >
                    {std.ref}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        

        {/* ═══ Certification wall ════════════════════ */}
        <div className="rounded-[2rem] bg-white border border-slate-200/70 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.1)] px-6 sm:px-10 py-8 mb-8">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 mb-3">
                <Award className="w-3.5 h-3.5 text-[#D97706]" strokeWidth={2.5} />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.12em] text-slate-600">
                  Référentiels maîtrisés
                </span>
              </div>
              <h3 className="text-[18px] sm:text-[20px] font-black text-[#0F172A] leading-tight tracking-tight">
                Alignement continu sur les normes en vigueur.
              </h3>
            </div>

            {/* Logo-style chips */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { label: 'NM', color: '#0D9488' },
                { label: 'ONSSA', color: '#2563EB' },
                { label: 'Codex', color: '#7C3AED' },
                { label: 'ISO 22000', color: '#D97706' },
                { label: 'HACCP', color: '#DB2777' },
                { label: 'E-number', color: '#059669' },
              ].map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-black tracking-tight transition-all hover:scale-105"
                  style={{
                    background: `${b.color}10`,
                    borderColor: `${b.color}30`,
                    color: b.color,
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: b.color }}
                  />
                  {b.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ Responsible industry note ════════════ */}
        <div className="rounded-[2rem] bg-gradient-to-br from-[#FBF9F4] to-white border border-slate-200/70 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-5">
            <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 shadow-[0_2px_10px_-4px_rgba(15,23,42,0.08)] flex items-center justify-center shrink-0">
              <AlertCircle className="w-5 h-5 text-[#4338CA]" strokeWidth={2.5} />
            </div>

            <div className="flex-1">
              <div className="inline-flex items-center gap-2 mb-2">
                <Scale className="w-3.5 h-3.5 text-[#4338CA]" strokeWidth={2.5} />
                <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-600">
                  Engagement qualité industrielle
                </span>
              </div>

              <h4 className="text-[16px] sm:text-[17px] font-black text-[#0F172A] leading-tight mb-2">
                Des données fiables, pensées pour la transposition industrielle.
              </h4>

              <p className="text-[13px] text-slate-600 leading-relaxed max-w-3xl">
                Les recettes et procédés de FORMULAPRO® constituent des bases techniques
                éprouvées. La transposition industrielle est facilitée par nos bilans
                massiques, barèmes thermiques et contrôles CCP intégrés — cependant,
                l'adaptation à votre cahier des charges, votre matériel et vos contraintes
                locales reste sous votre responsabilité.
              </p>

              {/* Footer chips */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-full">
                  <Beaker className="w-3 h-3" strokeWidth={2.75} />
                  Essais pilotes documentés
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200/70 px-2.5 py-1 rounded-full">
                  <Lock className="w-3 h-3" strokeWidth={2.75} />
                  Conformité réglementaire vérifiée
                </span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-amber-700 bg-amber-50 border border-amber-200/70 px-2.5 py-1 rounded-full">
                  <Sparkles className="w-3 h-3" strokeWidth={2.75} />
                  Veille normative continue
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
