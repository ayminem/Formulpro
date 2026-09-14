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
import { NavigationTab } from '../../types';

interface LandingFooterProps {
  onEnterApp: (tab?: NavigationTab) => void;
  onScrollToSection: (sectionId: string) => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onEnterApp,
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
