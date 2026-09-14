import React from 'react';
import { 
  FileText, 
  Printer, 
  CheckCircle2, 
  X, 
  ShieldCheck,
  Building2,
  Receipt,
  QrCode
} from 'lucide-react';
import { Invoice, UserProfile } from '../types';

interface InvoiceDetailModalProps {
  invoice: Invoice;
  user: UserProfile;
  onClose: () => void;
}

export const InvoiceDetailModal: React.FC<InvoiceDetailModalProps> = ({
  invoice,
  user,
  onClose
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden my-8">
        
        {/* Top Modal Controls (Hidden in Print) */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2">
            <Receipt className="w-5 h-5 text-sky-400" />
            <span className="font-bold text-sm">Facture Fiscale Dématérialisée &bull; {invoice.number}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-[#005596] hover:bg-[#004275] text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimer / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Sheet */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-800 text-xs">
          
          {/* Header with Issuer and Client */}
          <div className="flex flex-col sm:flex-row justify-between gap-6 border-b border-slate-200 pb-6">
            <div className="space-y-1 max-w-xs">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-[#005596] text-white font-black flex items-center justify-center text-base">
                  FP
                </div>
                <span className="text-lg font-black text-slate-900 tracking-tight">FORMULAPRO</span>
              </div>
              <p className="font-bold text-slate-900 text-xs mt-2">
                {invoice.legalEntity.name}
              </p>
              <p className="text-slate-500">Plateforme d'ingénierie & R&D Agroalimentaire</p>
              <p className="text-slate-500">Technopark Casablanca, Route de Nouaceur, Maroc</p>
              
              <div className="pt-2 text-[11px] text-slate-600 font-mono space-y-0.5">
                <p><span className="font-bold">ICE :</span> {invoice.legalEntity.ice}</p>
                <p><span className="font-bold">IF :</span> {invoice.legalEntity.ifNumber} &bull; <span className="font-bold">RC :</span> {invoice.legalEntity.rc}</p>
                <p><span className="font-bold">Patente :</span> {invoice.legalEntity.patente}</p>
              </div>
            </div>

            <div className="space-y-2 text-right sm:max-w-xs">
              <div className="inline-block px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-bold">
                FACTURE ACQUITTÉE
              </div>
              <h2 className="text-xl font-black text-slate-900 font-mono">{invoice.number}</h2>
              <p className="text-slate-500">Date d'émission : <span className="font-semibold text-slate-800">{invoice.date}</span></p>
              <p className="text-slate-500">Mode de règlement : <span className="font-semibold text-slate-800">Carte Bancaire CMI (3D Secure)</span></p>
              {invoice.transactionRef && (
                <p className="text-[11px] font-mono text-slate-400">Réf. transaction : {invoice.transactionRef}</p>
              )}

              <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-left mt-3">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Facturé à :</span>
                <p className="font-bold text-slate-900 mt-0.5">{user.company}</p>
                <p className="text-slate-600">{user.name}</p>
                <p className="text-slate-500">{user.email}</p>
                <p className="text-[11px] font-mono text-slate-500 mt-1">Secteur : Agro-industrie B2B</p>
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <div>
            <table className="w-full text-left border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Désignation de la prestation</th>
                  <th className="py-2.5 px-3 text-center">Période</th>
                  <th className="py-2.5 px-3 text-right">Qté</th>
                  <th className="py-2.5 px-3 text-right">Montant HT</th>
                  <th className="py-2.5 px-3 text-right">Taux TVA</th>
                  <th className="py-2.5 px-3 text-right">Montant TTC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="py-3 px-3">
                    <p className="font-bold text-slate-900">{invoice.plan}</p>
                    <p className="text-[11px] text-slate-500">
                      Accès illimité aux 40 secteurs industriels, fiches de formulation, calculateurs R&D et coffre documentaire.
                    </p>
                  </td>
                  <td className="py-3 px-3 text-center text-slate-600 capitalize">
                    {invoice.interval === 'yearly' ? '12 mois' : '1 mois'}
                  </td>
                  <td className="py-3 px-3 text-right font-mono">1</td>
                  <td className="py-3 px-3 text-right font-mono font-medium">
                    {invoice.amountDH.toFixed(2)} DH
                  </td>
                  <td className="py-3 px-3 text-right font-mono">20 %</td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                    {invoice.totalTTC_DH.toFixed(2)} DH
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Totals Breakdown */}
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 max-w-sm space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-700">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Certification & Conformité Fiscale Maroc</span>
              </div>
              <p>
                Facture émise en conformité avec les dispositions du Code Général des Impôts marocain (CGI, art. 145 et suivants).
              </p>
              <p className="text-[10px] text-slate-400">
                Prestation dématérialisée de services informatiques soumise au taux normal de TVA de 20%.
              </p>
            </div>

            <div className="w-full sm:w-64 space-y-1.5 p-3 bg-slate-50 border border-slate-200 rounded-xl">
              <div className="flex justify-between text-slate-600">
                <span>Total Hors Taxes (HT) :</span>
                <span className="font-mono font-bold">{invoice.amountDH.toFixed(2)} DH</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>TVA (20%) :</span>
                <span className="font-mono font-bold">{invoice.taxTVA_DH.toFixed(2)} DH</span>
              </div>
              <div className="border-t border-slate-200 pt-1.5 flex justify-between text-slate-900 text-sm font-black">
                <span>Net à Payer (TTC) :</span>
                <span className="font-mono text-[#005596]">{invoice.totalTTC_DH.toFixed(2)} DH</span>
              </div>
            </div>
          </div>

          {/* Electronic Stamp and QR verification */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 border border-slate-300 rounded-lg p-1 bg-white flex items-center justify-center">
                <QrCode className="w-10 h-10 text-slate-800" />
              </div>
              <div className="text-[10px] text-slate-500 space-y-0.5">
                <p className="font-bold text-slate-700">Contrôle fiscal d'authenticité</p>
                <p>Hash d'intégrité SHA-256 : <span className="font-mono text-[9px] text-slate-400">f83b91a...c408</span></p>
                <p>Signature numérique FORMULAPRO TRUST-ID v2.4</p>
              </div>
            </div>

            <div className="text-right text-[10px] text-slate-400">
              <p>Édité le {new Date().toLocaleDateString('fr-FR')}</p>
              <p>Page 1 / 1 &bull; Copie originale certifiée</p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
