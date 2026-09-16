import React from 'react';
<<<<<<< HEAD
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  FlaskConical,
  Crown,
  Star,
  Play,
  TrendingUp,
  Layers,
  Award,
  CreditCard,
} from 'lucide-react';
=======
import { ArrowRight, Sparkles, ShieldCheck, CheckCircle2, FlaskConical } from 'lucide-react';
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
import { NavigationTab } from '../../types';

interface LandingFinalCTAProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const LandingFinalCTA: React.FC<LandingFinalCTAProps> = ({
  onEnterApp,
<<<<<<< HEAD
  onScrollToSection,
}) => {
  return (
    <section className="relative py-20 sm:py-24 bg-[#FBF9F4] overflow-hidden">

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ═══ Dark hero band with background photo ════ */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-[#0B1220] px-6 sm:px-10 lg:px-14 py-14 sm:py-16 lg:py-20">

          {/* ── Background photograph ─────────────── */}
          <img
            src="https://images.unsplash.com/photo-1582719471384-894fbb16e074?auto=format&fit=crop&w=1800&q=80"
            alt="Laboratoire agroalimentaire — analyse et contrôle qualité"
            className="absolute inset-0 w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />

          {/* Cinematic overlays — keep text legible over the photo */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#0B1220]/95 via-[#0B1220]/85 to-[#0B1220]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0B1220] via-transparent to-transparent" />

          {/* Colored radial warmth — layered over the photo */}
          <div className="pointer-events-none absolute -top-40 -right-24 w-[600px] h-[600px] rounded-full bg-[#7C3AED] opacity-25 blur-[120px] mix-blend-screen" />
          <div className="pointer-events-none absolute -bottom-40 -left-24 w-[550px] h-[550px] rounded-full bg-[#DB2777] opacity-20 blur-[120px] mix-blend-screen" />

          {/* Faint grid */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
              maskImage:
                'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 85%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 85%)',
            }}
          />

          {/* Faint dot grid at bottom */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-40 opacity-[0.08]"
            style={{
              backgroundImage:
                'radial-gradient(circle, #FFFFFF 1px, transparent 1.2px)',
              backgroundSize: '22px 22px',
              maskImage:
                'linear-gradient(to top, black 0%, transparent 100%)',
              WebkitMaskImage:
                'linear-gradient(to top, black 0%, transparent 100%)',
            }}
          />

          {/* ═══ Content grid ══════════════════════ */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

            {/* ─── Left column ─────────────── */}
            <div className="lg:col-span-7">

              {/* Eyebrow pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15 mb-7">
                <span className="relative flex w-1.5 h-1.5">
                  <span className="absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-75" />
                  <span className="relative w-1.5 h-1.5 rounded-full bg-amber-400" />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                  Prêt à industrialiser vos formulations ?
                </span>
              </div>

              {/* Headline */}
              <h2 className="text-[36px] sm:text-[48px] lg:text-[56px] font-black text-white leading-[1.05] tracking-[-0.03em]">
                Développez vos produits{' '}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-[#60A5FA] via-[#22D3EE] to-[#A78BFA] bg-clip-text text-transparent">
                    avec méthode
                  </span>
                  <svg
                    className="absolute -bottom-2 left-0 w-full h-3 z-0"
                    viewBox="0 0 300 12"
                    preserveAspectRatio="none"
                    fill="none"
                  >
                    <path
                      d="M2 8C60 3 140 2 298 6"
                      stroke="#FB7185"
                      strokeWidth="4"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                </span>
                <span className="text-white/40">.</span>
              </h2>

              {/* Subhead */}
              <p className="mt-6 text-[15px] sm:text-[16.5px] text-white/75 leading-relaxed max-w-xl">
                Accédez dès maintenant aux 40 filières de transformation, plus de{' '}
                <strong className="text-white font-semibold">800 formulations</strong>{' '}
                standardisées, aux barèmes HACCP et aux calculateurs de lots pour accélérer
                vos lancements sur le marché.
              </p>

              {/* CTA row */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => onEnterApp('dashboard')}
                  className="group relative inline-flex items-center gap-2.5 h-13 pl-6 pr-2 py-3.5 rounded-full bg-white text-[#0F172A] text-[14.5px] font-black shadow-[0_15px_40px_-10px_rgba(255,255,255,0.35)] hover:shadow-[0_20px_50px_-10px_rgba(255,255,255,0.5)] transition-all active:scale-[0.98] overflow-hidden"
                >
                  <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-black/[0.06] to-transparent" />
                  <span className="relative z-10 whitespace-nowrap">
                    Découvrir FORMULAPRO®
                  </span>
                  <span className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full bg-[#4338CA] text-white group-hover:translate-x-0.5 transition-all">
                    <ArrowRight className="w-4 h-4" strokeWidth={2.75} />
                  </span>
                </button>

                <button
                  onClick={() => onScrollToSection('pricing-section')}
                  className="group inline-flex items-center gap-2.5 h-13 py-3.5 text-[14.5px] font-semibold text-white"
                >
                  <span className="flex items-center justify-center w-11 h-11 rounded-full bg-white/[0.1] backdrop-blur-md border border-white/20 group-hover:bg-white/[0.15] group-hover:border-white/30 transition-all">
                    <Play
                      className="w-3.5 h-3.5 text-white fill-white ml-0.5"
                      strokeWidth={2.5}
                    />
                  </span>
                  <span className="group-hover:text-white/90 transition-colors">
                    Voir les abonnements
                  </span>
                </button>
              </div>

              {/* Trust badges row */}
              <div className="mt-10 pt-7 border-t border-white/15 flex flex-wrap items-center gap-x-6 gap-y-3">
                {[
                  { icon: CheckCircle2, label: 'Accès immédiat', color: '#34D399' },
                  { icon: ShieldCheck, label: 'NM & Codex', color: '#22D3EE' },
                  { icon: FlaskConical, label: '800+ formules', color: '#FBBF24' },
                  { icon: CreditCard, label: 'Sans carte bancaire', color: '#A78BFA' },
                ].map(({ icon: I, label, color }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-2 text-[12.5px] font-semibold text-white/80"
                  >
                    <I className="w-3.5 h-3.5" strokeWidth={2.5} style={{ color }} />
                    {label}
                  </span>
                ))}
              </div>

            </div>

            {/* ─── Right column: dual-card composition ─── */}
            <div className="lg:col-span-5 relative">

              {/* Main card */}
              <div className="relative rounded-3xl bg-white/[0.06] backdrop-blur-xl border border-white/15 p-5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">

                {/* Card header */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7C3AED] to-[#DB2777] flex items-center justify-center shadow-[0_4px_14px_-4px_rgba(124,58,237,0.6)]">
                      <FlaskConical className="w-4 h-4 text-white" strokeWidth={2.5} />
                    </span>
                    <div>
                      <div className="text-[12px] font-black text-white leading-none">
                        Atelier actif
                      </div>
                      <div className="text-[10px] font-mono text-white/55 mt-0.5">
                        workspace·01
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-[10px] font-bold">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inset-0 rounded-full bg-emerald-400 animate-ping opacity-75" />
                      <span className="relative w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    </span>
                    En ligne
                  </span>
                </div>

                {/* Recipe rows */}
                <div className="pt-4 space-y-2.5">
                  {[
                    { code: 'FOR-SAU-002', name: 'Mayonnaise 70 %', pct: '100,0 %', color: '#DB2777' },
                    { code: 'FOR-LAI-002', name: 'Yaourt nature', pct: '100,0 %', color: '#3B82F6' },
                    { code: 'FOR-BOI-014', name: 'Jus d\'orange', pct: '99,8 %', color: '#F59E0B' },
                  ].map((r) => (
                    <div
                      key={r.code}
                      className="rounded-xl bg-white/[0.04] border border-white/[0.08] px-3 py-2.5 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                          style={{
                            background: `${r.color}25`,
                            color: r.color,
                          }}
                        >
                          <FlaskConical className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[11.5px] font-bold text-white leading-tight truncate">
                            {r.name}
                          </div>
                          <div className="text-[9.5px] font-mono text-white/50">
                            {r.code}
                          </div>
                        </div>
                      </div>
                      <span className="text-[11.5px] font-mono font-black text-white tabular-nums shrink-0">
                        {r.pct}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Mini stat row */}
                <div className="mt-4 pt-4 border-t border-white/10 grid grid-cols-3 gap-3">
                  {[
                    { k: 'Formules', v: '824' },
                    { k: 'Secteurs', v: '40' },
                    { k: 'Guides', v: '120+' },
                  ].map((s) => (
                    <div key={s.k}>
                      <div className="text-[9.5px] font-bold uppercase tracking-wider text-white/50">
                        {s.k}
                      </div>
                      <div className="text-[16px] font-black font-mono text-white leading-none mt-1 tabular-nums">
                        {s.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rating card — top-right */}
              <div className="absolute -top-5 -right-4 sm:-right-6 hidden sm:flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.55)] border border-white/20">
                <div className="flex items-center gap-0.5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 text-amber-500 fill-amber-500"
                      strokeWidth={2}
                    />
                  ))}
                </div>
                <div className="h-6 w-px bg-slate-200" />
                <div className="text-[11px] font-black text-[#0F172A] tabular-nums">
                  4,9
                  <span className="text-[10px] font-semibold text-slate-400 ml-0.5">
                    / 5
                  </span>
                </div>
              </div>

              {/* Compliance card — bottom-left */}
              <div className="absolute -bottom-4 -left-4 sm:-left-6 hidden sm:flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.55)] border border-white/20">
                <span className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                  <Award className="w-4 h-4 text-emerald-600" strokeWidth={2.5} />
                </span>
                <div className="leading-tight">
                  <div className="text-[10.5px] font-black text-[#0F172A]">
                    Conforme
                  </div>
                  <div className="text-[9.5px] font-mono text-slate-500">
                    NM · ONSSA
                  </div>
                </div>
              </div>

              {/* Gold badge — bottom-right */}
              <div className="absolute bottom-8 -right-3 sm:-right-5 hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-gradient-to-br from-[#FBBF24] to-[#F59E0B] shadow-[0_15px_40px_-10px_rgba(245,158,11,0.65)]">
                <Sparkles className="w-3.5 h-3.5 text-[#0F172A] fill-[#0F172A]" strokeWidth={2.5} />
                <span className="text-[11px] font-black text-[#0F172A] tracking-tight whitespace-nowrap">
                  +800 formules
                </span>
              </div>

            </div>

          </div>

        </div>

        {/* ═══ Value reminder strip ════════════════ */}
        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {[
            {
              icon: TrendingUp,
              accent: '#0D9488',
              accentSoft: '#CCFBF1',
              title: 'R&D divisée par 3',
              desc: 'Partez d\'une base éprouvée au lieu de repartir de zéro.',
            },
            {
              icon: Layers,
              accent: '#4338CA',
              accentSoft: '#EEF2FF',
              title: '40 filières couvertes',
              desc: 'Du produit laitier à la nutrition spécialisée.',
            },
            {
              icon: ShieldCheck,
              accent: '#D97706',
              accentSoft: '#FEF3C7',
              title: 'Conformité vérifiée',
              desc: 'NM, ONSSA, Codex Alimentarius, ISO 22000.',
            },
          ].map(({ icon: Icon, accent, accentSoft, title, desc }) => (
            <div
              key={title}
              className="group rounded-3xl bg-white border border-slate-200/70 p-5 flex items-start gap-4 transition-all duration-300 hover:-translate-y-1 shadow-[0_2px_12px_-6px_rgba(15,23,42,0.08)]"
            >
              <span
                className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                style={{ background: accentSoft, color: accent }}
              >
                <Icon className="w-5 h-5" strokeWidth={2.5} />
              </span>
              <div>
                <div className="text-[14px] font-black text-[#0F172A] leading-tight">
                  {title}
                </div>
                <p className="mt-1 text-[12px] text-slate-500 leading-relaxed">
                  {desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ═══ Trusted by ribbon ═══════════════════ */}
        <div className="mt-8 sm:mt-10 px-6 sm:px-10 py-6 rounded-3xl bg-white border border-slate-200/70 shadow-[0_4px_20px_-12px_rgba(15,23,42,0.1)]">
          <div className="flex flex-col md:flex-row items-center md:justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400 mb-1">
                Déjà utilisé par
              </div>
              <div className="text-[14px] font-black text-[#0F172A]">
                2 400+ professionnels de l'agroalimentaire
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 opacity-60">
              {[
                { name: 'AGROVITA', weight: 'font-black' },
                { name: 'LABORA', weight: 'font-bold' },
                { name: 'NutriFood', weight: 'font-semibold italic' },
                { name: 'IAA Maroc', weight: 'font-bold' },
                { name: 'DELICE', weight: 'font-black tracking-widest' },
              ].map((brand) => (
                <span
                  key={brand.name}
                  className={`text-[15px] text-slate-500 hover:text-slate-800 transition-colors cursor-default ${brand.weight}`}
                >
                  {brand.name}
                </span>
              ))}
            </div>
          </div>
=======
  onScrollToSection
}) => {
  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-[#f8fafc] to-white relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Banner Card */}
        <div className="bg-gradient-to-br from-[#0a2540] to-[#041427] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          
          {/* Subtle glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-6 max-w-3xl mx-auto">
            
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
              <span>Prêt à industrialiser vos formulations ?</span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
              Développez vos produits avec une plateforme pensée pour les professionnels.
            </h2>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Accédez dès maintenant aux 40 filières de transformation, plus de 800 formulations standardisées, barèmes HACCP et calculateurs de lots pour accélérer vos lancements sur le marché.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => onEnterApp('dashboard')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0066cc] hover:bg-[#0052a3] text-white text-sm font-bold rounded-xl shadow-lg transition-all"
              >
                <span>Découvrir FORMULAPRO®</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onScrollToSection('pricing-section')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/20 text-sm font-bold rounded-xl backdrop-blur-sm transition-all"
              >
                <span>Voir les abonnements</span>
              </button>
            </div>

            {/* Badges */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-5 sm:gap-8 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Accès immédiat sans installation</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-400" />
                <span>Normes NM & Codex Alimentarius</span>
              </div>
              <div className="flex items-center gap-2">
                <FlaskConical className="w-4 h-4 text-amber-400" />
                <span>+800 Formules reproductibles</span>
              </div>
            </div>

          </div>

>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
        </div>

      </div>
    </section>
  );
<<<<<<< HEAD
};
=======
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
