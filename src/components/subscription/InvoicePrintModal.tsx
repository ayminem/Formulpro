import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  FileText, 
  Building2, 
  CreditCard,
  CheckCircle2
} from 'lucide-react';
import { BillingInvoice } from '../../types/subscription';

interface InvoicePrintModalProps {
  invoice: BillingInvoice;
  onClose: () => void;
}

export const InvoicePrintModal: React.FC<InvoicePrintModalProps> = ({
  invoice,
  onClose
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 print:p-0 print:bg-white">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 print:max-h-none print:shadow-none print:border-none">
        
        {/* Top bar (Hidden in print) */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-slate-200 flex items-center justify-between print:hidden">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#0066cc] flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Facture Officielle & Reçu Fiscal</h3>
              <p className="text-[11px] text-slate-500 font-mono">{invoice.number} &bull; Certifié conforme</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Imprimer / PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 rounded-xl hover:bg-slate-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Invoice Document */}
        <div className="p-8 sm:p-12 space-y-8 text-slate-800 font-sans text-xs">
          
          {/* Header & Logo */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 border-b border-slate-200 pb-8">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-[#0066cc] text-white flex items-center justify-center font-black text-sm">
                  FP
                </div>
                <div>
                  <h1 className="text-lg font-black tracking-tight text-slate-900">FORMULAPRO®</h1>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">Plateforme Agroalimentaire B2B</p>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 leading-relaxed font-mono">
                <p><strong>{invoice.legalEntity.name}</strong></p>
                <p>{invoice.legalEntity.address}</p>
                <p>ICE : {invoice.legalEntity.ice} &bull; IF : {invoice.legalEntity.ifNumber}</p>
                <p>RC : {invoice.legalEntity.rc} &bull; Patente : {invoice.legalEntity.patente}</p>
              </div>
            </div>

            <div className="sm:text-right space-y-1">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs uppercase tracking-wider">
                FACTURE PAYÉE
              </span>
              <p className="text-xl font-mono font-black text-slate-900">{invoice.number}</p>
              <p className="text-slate-500">Date d'émission : <strong>{invoice.invoiceDate}</strong></p>
              <p className="text-slate-500">Réf. transaction : <span className="font-mono text-[10px] font-bold">{invoice.transactionRef}</span></p>
            </div>
          </div>

          {/* Client Details Box */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-50 p-5 rounded-2xl border border-slate-200">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Facturé à :</span>
              <p className="font-bold text-slate-900 text-sm">{invoice.customerCompany || invoice.customerName}</p>
              <p className="text-slate-600">{invoice.customerName}</p>
              <p className="text-slate-500 font-mono">{invoice.customerEmail}</p>
            </div>

            <div className="space-y-1 sm:text-right">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Mode de règlement :</span>
              <p className="font-bold text-slate-800">{invoice.paymentMethodType} (**** {invoice.paymentMethodLast4 || '4242'})</p>
              <p className="text-slate-500">Payé le : {invoice.paidAt || invoice.invoiceDate}</p>
              <p className="text-slate-500">Devise : <strong className="font-mono">{invoice.currency}</strong></p>
            </div>
          </div>

          {/* Invoice Line Items */}
          <div className="space-y-4">
            <table className="w-full text-left">
              <thead className="border-b-2 border-slate-200 text-slate-500 uppercase text-[10px] font-bold">
                <tr>
                  <th className="py-3 px-2">Désignation</th>
                  <th className="py-3 px-2 text-center">Période</th>
                  <th className="py-3 px-2 text-right">Prix Unitaire HT</th>
                  <th className="py-3 px-2 text-right">TVA</th>
                  <th className="py-3 px-2 text-right">Total HT</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                <tr>
                  <td className="py-4 px-2">
                    <p className="font-bold text-slate-900">{invoice.planName}</p>
                    <p className="text-[11px] text-slate-500">
                      Accès illimité aux formulations agroalimentaires, calculateurs industriels et fiches techniques certifiées.
                    </p>
                  </td>
                  <td className="py-4 px-2 text-center font-medium capitalize">
                    {invoice.interval === 'monthly' ? '1 Mois' : '12 Mois'}
                  </td>
                  <td className="py-4 px-2 text-right font-mono">
                    {invoice.amountHT.toFixed(2).replace('.', ',')} {invoice.currency === 'EUR' ? '€' : 'DH'}
                  </td>
                  <td className="py-4 px-2 text-right font-mono">
                    {(invoice.taxRate * 100).toFixed(0)}%
                  </td>
                  <td className="py-4 px-2 text-right font-mono font-bold">
                    {invoice.amountHT.toFixed(2).replace('.', ',')} {invoice.currency === 'EUR' ? '€' : 'DH'}
                  </td>
                </tr>
              </tbody>
            </table>

            {/* Totals Calculation Box */}
            <div className="flex justify-end pt-4">
              <div className="w-full sm:w-72 space-y-2 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Total Hors Taxes (HT) :</span>
                  <span className="font-mono font-bold">
                    {invoice.amountHT.toFixed(2).replace('.', ',')} {invoice.currency === 'EUR' ? '€' : 'DH'}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>TVA ({invoice.taxRate * 100}%) :</span>
                  <span className="font-mono font-bold">
                    {invoice.taxAmount.toFixed(2).replace('.', ',')} {invoice.currency === 'EUR' ? '€' : 'DH'}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-slate-900 border-t-2 border-slate-900 pt-2">
                  <span>Total TTC :</span>
                  <span className="text-[#0066cc] font-mono">
                    {invoice.amountTTC.toFixed(2).replace('.', ',')} {invoice.currency === 'EUR' ? '€' : 'DH'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Legal mentions & Stamp */}
          <div className="pt-8 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
            <div className="space-y-1 text-center sm:text-left">
              <p className="font-bold text-slate-600">FORMULAPRO® Technologies SARL AU</p>
              <p>Facture générée électroniquement & certifiée 3D Secure. Valeur juridique probante.</p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span className="font-bold text-[10px] uppercase font-mono">Signature Numérique Validée</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
