import React from 'react';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  FlaskConical, 
  FileCheck, 
  Award, 
  Lock,
  Layers,
  HelpCircle
} from 'lucide-react';
import { Formulation } from '../../types';

interface QualitySecurityTabProps {
  formulation: Formulation;
}

export const QualitySecurityTab: React.FC<QualitySecurityTabProps> = ({ formulation }) => {
  const criteria = formulation.qualityCriteria || [
    { parameter: 'Flore totale aérobie mésophile', method: 'ISO 4833-1', targetValue: '< 1 000 UFC/g', toleranceMin: '0', toleranceMax: '5 000 UFC/g', frequency: 'Par lot', category: 'microbiological' },
    { parameter: 'Coliformes totaux à 30°C', method: 'ISO 4832', targetValue: '< 10 UFC/g', toleranceMin: '0', toleranceMax: '10 UFC/g', frequency: 'Par lot', category: 'microbiological' },
    { parameter: 'Escherichia coli', method: 'ISO 16649-2', targetValue: 'Absence / 1g', toleranceMin: 'Absence', toleranceMax: 'Absence', frequency: 'Par lot', category: 'microbiological' },
    { parameter: 'Listeria monocytogenes', method: 'ISO 11290-1', targetValue: 'Absence / 25g', toleranceMin: 'Absence', toleranceMax: 'Absence', frequency: 'Par lot', category: 'microbiological' },
    { parameter: 'Salmonella spp.', method: 'ISO 6579-1', targetValue: 'Absence / 25g', toleranceMin: 'Absence', toleranceMax: 'Absence', frequency: 'Par lot', category: 'microbiological' },
    { parameter: 'Levures et Moisissures', method: 'ISO 21527-1', targetValue: '< 10 UFC/g', toleranceMin: '0', toleranceMax: '50 UFC/g', frequency: 'Par lot', category: 'microbiological' },
    { parameter: 'pH à 20°C', method: 'pH-métrie étalonnée', targetValue: '4.45', toleranceMin: '4.40', toleranceMax: '4.60', frequency: 'En cuve et après conditionnement', category: 'physicochemical' },
    { parameter: 'Extrait Sec Total (EST)', method: 'Dessiccation à l\'étuve 105°C', targetValue: '13.0 %', toleranceMin: '12.0 %', toleranceMax: '14.0 %', frequency: 'Début et fin de lot', category: 'physicochemical' },
    { parameter: 'Texture et synérèse', method: 'Évaluation visuelle et rhéologique', targetValue: 'Gel ferme sans synérèse visible', toleranceMin: 'Conforme', toleranceMax: 'Conforme', frequency: 'J+1 après fabrication', category: 'organoleptic' }
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header with ONSSA & Codex compliance */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <span>Plan de contrôle qualité, sécurité sanitaire (HACCP) & Normes</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Critères de libération de lot, barèmes de pasteurisation et conformité ONSSA / Codex Alimentarius.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-xl text-xs font-bold text-emerald-800">
          <FileCheck className="w-4 h-4 text-emerald-600" />
          <span>Norme NM 08.4.015 / Codex CXS 243-2003</span>
        </div>
      </div>

      {/* 2. Quality Control Matrix Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
        <div className="p-4 bg-slate-50/80 border-b border-slate-200/80 flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Critères de libération de lot & Spécifications de conformité
          </h3>
          <span className="text-[11px] text-slate-500 font-medium">
            {criteria.length} paramètres contrôlés
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 text-slate-500 font-bold uppercase tracking-wider text-[10px] border-b border-slate-200">
              <tr>
                <th className="py-3 px-4">Paramètre Contrôlé</th>
                <th className="py-3 px-4">Méthode d'Analyse / Norme</th>
                <th className="py-3 px-4 text-center">Catégorie</th>
                <th className="py-3 px-4 text-right">Valeur Cible</th>
                <th className="py-3 px-4 text-right">Plage Tolérée</th>
                <th className="py-3 px-4">Fréquence de Contrôle</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {criteria.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-900">
                    {item.parameter}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500 text-[11px]">
                    {item.method}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      item.category === 'microbiological' 
                        ? 'bg-rose-50 text-rose-700 border border-rose-200' 
                        : item.category === 'physicochemical' 
                        ? 'bg-blue-50 text-[#0066cc] border border-blue-200' 
                        : 'bg-amber-50 text-amber-700 border border-amber-200'
                    }`}>
                      {item.category === 'microbiological' ? 'Microbiologie' : item.category === 'physicochemical' ? 'Physico-chimie' : 'Organoleptique'}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-[#0066cc]">
                    {item.targetValue}
                  </td>
                  <td className="py-3 px-4 text-right font-mono text-slate-600">
                    {item.toleranceMin === item.toleranceMax ? item.toleranceMin : `${item.toleranceMin} - ${item.toleranceMax}`}
                  </td>
                  <td className="py-3 px-4 text-slate-600">
                    {item.frequency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. HACCP Matrix Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* HACCP Points Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Matrice HACCP & Points Critiques (CCP)</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">CCP 1 : Traitement thermique (Pasteurisation)</span>
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">85°C / 15 min</span>
              </div>
              <p className="text-slate-600 text-[11px]">
                <strong>Danger :</strong> Survie des pathogènes non sporulés (Salmonella, Listeria).
              </p>
              <p className="text-slate-600 text-[11px]">
                <strong>Action corrective :</strong> Dérivation automatique du flux si T° &lt; 85°C.
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">CCP 2 : Refroidissement et arrêt d'acidification</span>
                <span className="text-[10px] font-bold text-[#0066cc] bg-blue-50 px-2 py-0.5 rounded">4°C rapide</span>
              </div>
              <p className="text-slate-600 text-[11px]">
                <strong>Danger :</strong> Sur-acidification (pH &lt; 4.20) ou développement bactérien opportuniste.
              </p>
              <p className="text-slate-600 text-[11px]">
                <strong>Action corrective :</strong> Refroidissement en échangeur à plaques à contre-courant.
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900">CCP 3 : Détection de corps étrangers et operculage hermétique</span>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">0 défaut</span>
              </div>
              <p className="text-slate-600 text-[11px]">
                <strong>Danger :</strong> Contamination physique ou fuite d'étanchéité sous opercule.
              </p>
              <p className="text-slate-600 text-[11px]">
                <strong>Action corrective :</strong> Test d'étanchéité par dépression dans cloche à vide.
              </p>
            </div>
          </div>
        </div>

        {/* Regulatory & Scientific Committee Card */}
        <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
            <Award className="w-4 h-4 text-[#0066cc]" />
            <span>Agrément Sanitaire & Cadre Réglementaire</span>
          </h3>

          <div className="space-y-3 text-xs text-slate-700">
            <div className="bg-blue-50/60 p-3 rounded-xl border border-blue-100 space-y-1">
              <span className="text-[10px] font-bold text-blue-900 uppercase block">Réglementation Marocaine (Loi 28-07 & ONSSA) :</span>
              <p className="text-slate-700 leading-relaxed text-[11px]">
                Conforme aux exigences d'agrément sanitaire vétérinaire et agroalimentaire. Traçabilité amont/aval obligatoire.
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
              <span className="text-[10px] font-bold text-slate-500 uppercase block">Codex Alimentarius International :</span>
              <p className="text-slate-700 leading-relaxed text-[11px]">
                Norme générale pour les laits fermentés (CXS 243-2003). Minimum 10⁷ UFC/g de ferments vivants (L. bulgaricus + S. thermophilus) à la DLUO.
              </p>
            </div>

            <div className="bg-amber-50/60 p-3 rounded-xl border border-amber-100 space-y-1">
              <span className="text-[10px] font-bold text-amber-900 uppercase block">Déclaration des Allergènes (Règlement INCO / NM 08.0.000) :</span>
              <p className="text-amber-950 font-bold text-[11px]">
                Contient : LAIT et dérivés laitiers (incluant le lactose).
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
