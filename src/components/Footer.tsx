import React from 'react';
import { Linkedin, Youtube, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200/90 py-6 px-4 sm:px-6 lg:px-8 mt-auto select-none">
      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
        
        {/* Left: Logo & Subtitle */}
        <div className="flex items-center gap-2.5">
          <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#00b4d8] to-[#0077b6] flex items-center justify-center shadow-xs shrink-0">
            <svg className="w-3.5 h-3.5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M10 2v7.31M14 2v7.31M8.5 2h7M14 9.3a6.5 6.5 0 1 1-4 0" />
            </svg>
          </div>
          <div>
            <div className="flex items-center">
              <span className="font-black text-slate-900 tracking-tight">FORMULA</span>
              <span className="font-black text-[#00b4d8] tracking-tight">PRO</span>
              <span className="text-[9px] text-[#00b4d8] font-bold ml-0.5">®</span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium -mt-0.5">
              Solutions & Formulations Alimentaires
            </p>
          </div>
        </div>

        {/* Center: Legal & Company Links */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-slate-600 font-medium">
          <a href="#about" className="hover:text-[#0066cc] transition-colors">À propos</a>
          <a href="#terms" className="hover:text-[#0066cc] transition-colors">Conditions d'utilisation</a>
          <a href="#privacy" className="hover:text-[#0066cc] transition-colors">Politique de confidentialité</a>
          <a href="#contact" className="hover:text-[#0066cc] transition-colors">Contact</a>
        </div>

        {/* Right: Social Icons & Copyright */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-slate-600">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="p-1 rounded hover:text-[#0066cc] transition-colors" aria-label="LinkedIn">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-1 rounded hover:text-red-600 transition-colors" aria-label="YouTube">
              <Youtube className="w-4 h-4" />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-1 rounded hover:text-sky-500 transition-colors" aria-label="Twitter">
              <Twitter className="w-4 h-4" />
            </a>
          </div>

          <span className="text-[11px] text-slate-400">
            &copy; 2026 FORMULAPRO®. Tous droits réservés.
          </span>
        </div>

      </div>
    </footer>
  );
};
