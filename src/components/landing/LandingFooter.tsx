
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Instagram, Linkedin, Mail, MapPin, Send, Youtube } from 'lucide-react';
import logo from '../../Public/logo.png';
import { NavigationTab } from '../../types';

interface LandingFooterProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onEnterApp,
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
