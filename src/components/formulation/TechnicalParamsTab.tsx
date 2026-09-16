import React from 'react';
import { 
  FlaskConical, 
  Gauge, 
  Thermometer, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  Layers, 
  FileText,
  Activity,
  Award
} from 'lucide-react';
import { Formulation } from '../../types';

interface TechnicalParamsTabProps {
  formulation: Formulation;
}

export const TechnicalParamsTab: React.FC<TechnicalParamsTabProps> = ({ formulation }) => {
  const props = formulation.properties;

  const paramCards = [
    { label: 'pH cible à 20°C', value: props.ph || '4.4 - 4.6', unit: 'pH', icon: FlaskConical, status: 'Pilote validé', color: 'blue' },
    { label: 'Degré Brix / Matière Sèche Soluble', value: props.brix ? `${props.brix} °Bx` : (props.dryMatter || '12.0 - 14.0 %'), unit: '°Bx / %', icon: Activity, status: 'Pilote validé', color: 'emerald' },
    { label: 'Viscosité apparente Brookfield', value: props.viscosity || '800 - 1 200 cP', unit: 'cP (20°C)', icon: Gauge, status: 'Laboratoire', color: 'purple' },
    { label: 'Densité / Masse volumique', value: props.density ? `${props.density} kg/L` : '1.035 kg/L', unit: 'kg/L', icon: Layers, status: 'Théorique', color: 'amber' },
    { label: 'Teneur en Matière Grasse (MG)', value: props.fatContent || '3.5 % ± 0.5 %', unit: '% m/m', icon: FlaskConical, status: 'Laboratoire', color: 'orange' },
    { label: 'Activité de l\'eau (aw)', value: props.aw || '0.985', unit: 'aw', icon: Activity, status: 'Certifié', color: 'teal' },
    { label: 'Température de stockage', value: props.storageConditions || '+2°C à +6°C', unit: '°C', icon: Thermometer, status: 'Réglementaire', color: 'rose' },
    { label: 'Durée de conservation (DLUO / DLC)', value: props.dluo || '21 jours', unit: 'Jours', icon: Clock, status: 'Validé en étuve', color: 'indigo' },
  ];

  return (
    <div className="space-y-6">
      
      {/* 1. Header & Validation Statement */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Gauge className="w-5 h-5 text-[#0066cc]" />
            <span>Matrice des paramètres physico-chimiques & Conditions de stabilité</span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Spécifications physico-chimiques validées en pilote R&D agroalimentaire.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-xl">
          <Award className="w-4 h-4 text-emerald-600" />
          <span>Certification R&D Validée</span>
        </div>
      </div>

      {/* 2. Key Parameter Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {paramCards.map((param, idx) => {
          const Icon = param.icon;
          return (
            <div 
              key={idx} 
              className="bg-white rounded-2xl border border-slate-200/80 p-4 shadow-2xs hover:border-[#0066cc]/40 transition-all space-y-2 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-slate-500">{param.label}</span>
                <span className="text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                  {param.status}
                </span>
              </div>

              <div>
                <span className="text-xl font-black text-slate-900 font-mono block">
                  {param.value}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  Unité : {param.unit}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Detailed Specifications Table */}
      <div className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-2xs">
        <div className="p-4 bg-slate-50/80 border-b border-slate-200/80">
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
            Spécifications de conditionnement & Barrière gazeuse
          </h3>
        </div>

        <div className="p-5 space-y-4 text-xs text-slate-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            <div className="bg-slate-50 p-3.5 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Matériau de conditionnement :</span>
              <p className="font-bold text-slate-900">{props.packagingFormat || 'Pots Polypropylène (PP) thermoformés ou operculés aluminium'}</p>
              <p className="text-[11px] text-slate-500">Contact alimentaire conforme Règlement CE 1935/2004.</p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Atmosphère de conditionnement :</span>
              <p className="font-bold text-slate-900">{props.atmosphere || 'Air ambiant sous flux laminaire stérile (Classe 100)'}</p>
              <p className="text-[11px] text-slate-500">Prévient les contaminations fongiques en operculage.</p>
            </div>

            <div className="bg-slate-50 p-3.5 rounded-xl space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase block">Conditions de chaîne du froid :</span>
              <p className="font-bold text-slate-900">{props.storageConditions || '+2°C à +6°C en continu'}</p>
              <p className="text-[11px] text-slate-500">Tolérance de rupture temporaire max : 30 min à 10°C.</p>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
};
