<<<<<<< HEAD

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Linkedin, Mail, MapPin, Send, Youtube } from 'lucide-react';
import logo from '../../Public/logo.png';
=======
import React from 'react';
import { 
  FlaskConical, 
  Linkedin, 
  Youtube, 
  Twitter, 
  Globe, 
  ChevronDown,
  ArrowRight
} from 'lucide-react';
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
import { NavigationTab } from '../../types';

interface LandingFooterProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onEnterApp,
<<<<<<< HEAD
  onScrollToSection,
}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const scrollTo = (id: string) => {
    onScrollToSection(id);
  };

  const enterApp = (tab?: NavigationTab) => {
    onEnterApp(tab);
  };

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    // Connect to your newsletter backend here.
    setSubmitted(true);
  };

  const columns = [
    {
      title: 'Plateforme',
      links: [
        ['Accueil', () => scrollTo('hero-section')],
        ['Secteurs agroalimentaires', () => scrollTo('sectors-section')],
        ['Formulations', () => scrollTo('formulations-section')],
        ['Guides & Procédés', () => scrollTo('guides-section')],
        ['Outils & Calculateurs', () => scrollTo('tools-section')],
        ['Abonnements', () => scrollTo('pricing-section')],
      ],
    },
    {
      title: 'Entreprise',
      links: [
        ['À propos', () => scrollTo('why-us-section')],
        ['Comment ça marche', () => scrollTo('how-it-works-section')],
        ['Contact', () => enterApp('support')],
        ['Aide & Support', () => enterApp('support')],
        ['Foire aux questions', () => scrollTo('faq-section')],
      ],
    },
    {
      title: 'Légal',
      links: [
        ['Conditions générales', () => enterApp('support')],
        ['Politique de confidentialité', () => enterApp('support')],
        ['Politique d’abonnement', () => enterApp('support')],
        ['Mentions légales', () => enterApp('support')],
        ['Cookies', () => enterApp('support')],
      ],
    },
    {
      title: 'Mon compte',
      links: [
        ['Se connecter', () => enterApp('dashboard')],
        ['Créer un compte', () => enterApp('dashboard')],
        ['Mon abonnement', () => enterApp('subscription')],
        ['Mon espace R&D', () => enterApp('dashboard')],
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#071226] text-[#b5c5e5]">

      {/* Newsletter */}

      <section className="relative border-b border-white/[0.12] bg-[#0b172d]">
        <div className="mx-auto max-w-[1380px] px-8 lg:px-12">
          <div className="flex min-h-[190px] flex-col justify-center gap-8 py-9 lg:flex-row lg:items-center lg:justify-between">

            <div className="flex items-center gap-8">
              <Mail className="h-12 w-12 shrink-0 stroke-[1.5] text-[#9272ff]" />

              <div className="hidden h-[66px] w-px bg-[#506080] sm:block" />

              <div>
                <h2 className="text-[25px] font-bold tracking-tight text-white">
                  Restez informé
                </h2>

                <p className="mt-2 max-w-[500px] text-[15px] leading-7 text-[#c0cde8]">
                  Recevez nos dernières actualités, nouvelles formulations
                  <br className="hidden sm:block" />
                  et mises à jour de la plateforme.
                </p>
              </div>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="flex h-[54px] w-full max-w-[485px] overflow-hidden rounded-[9px] border border-[#506080] bg-transparent"
            >
              <div className="flex min-w-0 flex-1 items-center gap-4 px-5">
                <Mail className="h-5 w-5 shrink-0 text-[#b5c5e5]" />

                <label htmlFor="footer-email" className="sr-only">
                  Votre adresse e-mail
                </label>

                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setSubmitted(false);
                  }}
                  placeholder="Votre adresse e-mail"
                  className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#a4b3d0]"
                />
              </div>

              <button
                type="submit"
                className="flex shrink-0 items-center gap-3 bg-gradient-to-r from-[#7654ed] to-[#9272ff] px-6 text-sm font-bold text-white transition hover:brightness-110"
              >
                <ArrowRight className="h-6 w-6" />
                <span className="hidden sm:inline">S’abonner</span>
              </button>
            </form>

          </div>
        </div>

        {/* Violet abstract brand accent */}

        <div className="pointer-events-none absolute -right-16 -top-24 hidden h-[215px] w-[245px] overflow-hidden lg:block">
          <div className="absolute -right-12 -top-12 h-[245px] w-[190px] rotate-[25deg] rounded-[100%_0_100%_0] bg-gradient-to-br from-[#5d43c5] to-[#30216d]" />
          <div className="absolute -right-10 top-[50px] h-[110px] w-[210px] rotate-[-25deg] rounded-[100%_0_100%_0] border-[8px] border-[#0b172d]" />
        </div>
      </section>

      {/* Newsletter confirmation */}

      {submitted && (
        <div className="border-b border-white/[0.08] bg-[#0b172d]">
          <div className="mx-auto flex max-w-[1380px] items-center gap-2 px-8 py-3 text-sm text-[#b7a4ff] lg:px-12">
            <CheckCircle2 className="h-4 w-4" />
            <span>
              Merci ! Connectez le formulaire à votre service newsletter
              pour finaliser l’inscription.
            </span>
          </div>
        </div>
      )}

      {/* Main footer */}

      <div className="mx-auto max-w-[1380px] px-8 lg:px-12">
        <div className="grid gap-12 border-b border-white/[0.12] py-[70px] md:grid-cols-2 lg:grid-cols-[1.55fr_repeat(4,1fr)] lg:gap-12">

          {/* Brand */}

          <div className="min-w-0 lg:pr-8">

            <button
              type="button"
              onClick={() => scrollTo('hero-section')}
              className="block text-left transition-opacity hover:opacity-80"
              aria-label="Retour à l’accueil"
            >
              <img
                src={logo}
                alt="FORMULAPRO® — Des idées aux produits de demain"
                className="h-auto w-[320px] max-w-full object-contain object-left"
              />
            </button>

            <p className="mt-7 max-w-[355px] text-[15px] leading-[1.75] text-[#b5c5e5]">
              FORMULAPRO® est la plateforme de référence
              pour les professionnels de l’industrie
              agroalimentaire. Formulations, guides, procédés
              et outils pour vous accompagner à chaque étape
              de votre développement.
            </p>

            {/* Social links */}

            <div className="mt-8 flex items-center gap-4">

              <a
                href="#linkedin"
                aria-label="LinkedIn"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#52627f] text-white transition hover:border-[#9272ff] hover:bg-[#9272ff]/10"
              >
                <Linkedin className="h-[19px] w-[19px]" />
              </a>

              <a
                href="#youtube"
                aria-label="YouTube"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#52627f] text-white transition hover:border-[#9272ff] hover:bg-[#9272ff]/10"
              >
                <Youtube className="h-[19px] w-[19px]" />
              </a>

              <a
                href="#x"
                aria-label="X"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#52627f] text-white transition hover:border-[#9272ff] hover:bg-[#9272ff]/10"
              >
                <span className="text-[19px] font-medium">𝕏</span>
              </a>

              <a
                href="#instagram"
                aria-label="Instagram"
                className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#52627f] text-white transition hover:border-[#9272ff] hover:bg-[#9272ff]/10"
              >
                <Instagram className="h-[19px] w-[19px]" />
              </a>

            </div>

            

            

          </div>

          {/* Navigation columns */}

          {columns.map((column) => (
            <nav key={column.title} className="min-w-0">

              <h3 className="text-[18px] font-bold tracking-tight text-white">
                {column.title}
              </h3>

              <div className="mb-8 mt-4 h-[4px] w-[33px] rounded-full bg-gradient-to-r from-[#9272ff] to-[#6b4bdf]" />

              <ul className="space-y-[17px]">
                {column.links.map(([label, action]) => (
                  <li key={label as string}>
                    <button
                      type="button"
                      onClick={action as () => void}
                      className="text-left text-[15px] leading-6 text-[#b5c5e5] transition hover:text-white"
                    >
                      {label as string}
                    </button>
                  </li>
                ))}
              </ul>

            </nav>
          ))}

        </div>

        {/* Bottom bar */}

        <div className="flex flex-col gap-5 py-7 text-[13px] text-[#a9b9d8] sm:flex-row sm:items-center sm:justify-between">

          <p>
            © {new Date().getFullYear()} FORMULAPRO®. Tous droits réservés.
          </p> <a href="mailto:emissaouiaymane@gmail.com" className={`font-heading font-bold mb-6 flex items-center gap-2`}><span className="w-1 h-4 bg-gradient-to-r from-[#9272ff] to-[#6b4bdf] rounded-full"></span>Created By <strong>Aymane Missaoui</strong></a>
                    

          <nav className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <button
              type="button"
              onClick={() => enterApp('support')}
              className="transition hover:text-white"
            >
              Confidentialité
            </button>

            <span className="text-[#52627f]">|</span>

            <button
              type="button"
              onClick={() => enterApp('support')}
              className="transition hover:text-white"
            >
              CGU
            </button>

            <span className="text-[#52627f]">|</span>

            <button
              type="button"
              onClick={() => enterApp('support')}
              className="transition hover:text-white"
            >
              Mentions légales
            </button>

            <span className="text-[#52627f]">|</span>

            <button
              type="button"
              onClick={() => enterApp('support')}
              className="transition hover:text-white"
            >
              Cookies
            </button>
          </nav>

        </div>
      </div>

    </footer>
  );
};
=======
  onScrollToSection
}) => {
  return (
    <footer className="bg-[#041427] text-slate-300 pt-14 sm:pt-16 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid matching mockup */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 pb-12 border-b border-slate-800/80">
          
          {/* Brand Column (Span 2) */}
          <div className="col-span-2 space-y-4">
            <div 
              onClick={() => onScrollToSection('hero-section')}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#005596] to-[#0095d9] p-0.5 flex items-center justify-center">
                <div className="w-full h-full bg-[#041427] rounded-[10px] flex items-center justify-center">
                  <FlaskConical className="w-5 h-5 text-[#0095d9]" />
                </div>
              </div>
              <div>
                <div className="flex items-baseline">
                  <span className="text-lg font-black tracking-tight text-white">FORMULA</span>
                  <span className="text-lg font-black tracking-tight text-[#0095d9]">PRO</span>
                  <span className="text-[10px] text-[#0095d9] font-bold ml-0.5">®</span>
                </div>
                <span className="text-[9.5px] text-slate-400 font-medium block -mt-1 tracking-tight">
                  Solutions & Formulations Alimentaires
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              La plateforme SaaS de référence pour formuler, développer et produire les produits agroalimentaires avec précision, sécurité et rentabilité.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={() => onEnterApp('dashboard')}
                className="px-4 py-2 bg-[#0066cc] hover:bg-[#0052a3] text-white text-xs font-bold rounded-xl shadow-md transition-colors"
              >
                Accéder à l'application
              </button>
            </div>
          </div>

          {/* Column 1: Plateforme */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Plateforme
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onScrollToSection('hero-section')} className="hover:text-white transition-colors">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('sectors-section')} className="hover:text-white transition-colors">
                  Secteurs
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('formulations-section')} className="hover:text-white transition-colors">
                  Formulations
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('guides-section')} className="hover:text-white transition-colors">
                  Guides & Procédés
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('tools-section')} className="hover:text-white transition-colors">
                  Outils
                </button>
              </li>
              <li>
                <button onClick={() => onScrollToSection('pricing-section')} className="hover:text-white transition-colors">
                  Abonnements
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Entreprise */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Entreprise
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onScrollToSection('why-us-section')} className="hover:text-white transition-colors">
                  À propos
                </button>
              </li>
              <li>
                <button onClick={() => onEnterApp('support')} className="hover:text-white transition-colors">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={() => onEnterApp('support')} className="hover:text-white transition-colors">
                  Aide & Support
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Légal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Légal
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#terms" onClick={(e) => { e.preventDefault(); onEnterApp('support'); }} className="hover:text-white transition-colors">
                  Conditions générales
                </a>
              </li>
              <li>
                <a href="#privacy" onClick={(e) => { e.preventDefault(); onEnterApp('support'); }} className="hover:text-white transition-colors">
                  Politique de confidentialité
                </a>
              </li>
              <li>
                <a href="#subscription-policy" onClick={(e) => { e.preventDefault(); onEnterApp('support'); }} className="hover:text-white transition-colors">
                  Politique d'abonnement
                </a>
              </li>
              <li>
                <a href="#legal-mentions" onClick={(e) => { e.preventDefault(); onEnterApp('support'); }} className="hover:text-white transition-colors">
                  Mentions légales
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Mon compte */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              Mon compte
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onEnterApp('dashboard')} className="hover:text-white transition-colors">
                  Connexion
                </button>
              </li>
              <li>
                <button onClick={() => onEnterApp('dashboard')} className="hover:text-white transition-colors">
                  Créer un compte
                </button>
              </li>
              <li>
                <button onClick={() => onEnterApp('subscription')} className="hover:text-white transition-colors">
                  Mon abonnement
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar matching mockup */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © 2026 FORMULAPRO®. Tous droits réservés.
          </p>

          <div className="flex items-center gap-6">
            {/* Social icons */}
            <div className="flex items-center gap-4 text-slate-400">
              <a href="#linkedin" className="hover:text-white transition-colors" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#youtube" className="hover:text-white transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#twitter" className="hover:text-white transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>

            {/* Language Selector */}
            <div className="flex items-center gap-1.5 text-xs text-slate-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-lg">
              <Globe className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold">FR</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
>>>>>>> e1ac84e5132e45d99b53d17bdd16018240f21f03
