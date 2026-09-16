import React, { useState } from 'react';
import { 
  HelpCircle, 
  Send, 
  CheckCircle2, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  AlertCircle, 
  Sparkles,
  Phone,
  Mail
} from 'lucide-react';
import { Sector, Formulation, UserProfile } from '../types';

interface SupportViewProps {
  sectors: Sector[];
  formulations: Formulation[];
  user: UserProfile;
  initialFormulation?: Formulation | null;
}

export const SupportView: React.FC<SupportViewProps> = ({
  sectors,
  formulations,
  user,
  initialFormulation
}) => {
  const [ticketSubject, setTicketSubject] = useState(
    initialFormulation ? `Demande de clarification sur la formule ${initialFormulation.code}` : ''
  );
  const [ticketType, setTicketType] = useState<string>('clarification');
  const [ticketSector, setTicketSector] = useState<string>(initialFormulation ? initialFormulation.sectorName : sectors[0]?.name || '');
  const [ticketUrgency, setTicketUrgency] = useState<string>('normal');
  const [ticketMessage, setTicketMessage] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  // FAQ state
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Comment sont validées les formulations publiées sur FORMULAPRO ?',
      a: 'Chaque formulation suit un protocole rigoureux en 4 étapes : rédaction par un ingénieur R&D agroalimentaire, revue par un expert senior ou enseignant-chercheur, test à l\'échelle pilote ou laboratoire avec mesures physico-chimiques (Brix, pH, viscosité), puis vérification de conformité réglementaire (Normes marocaines NM et Codex Alimentarius).'
    },
    {
      q: 'Puis-je adapter une formulation à mes matières premières locales ?',
      a: 'Absolument. Nos fiches indiquent les plages de tolérance pour chaque ingrédient. Vous pouvez utiliser notre Calculateur de lot et la Balance de matière pour réajuster la phase continue ou le texturant selon le pouvoir gélifiant de votre matière première locale.'
    },
    {
      q: 'Quelle est la différence entre les forfaits Essentiel et Professionnel ?',
      a: 'Le forfait Essentiel permet d\'accéder aux formulations basiques et aux guides d\'introduction. Le forfait Professionnel débloque l\'intégralité des 40 secteurs industriels (+800 formules), les calculateurs avancés de coût de revient unitaire, les bordereaux de pesée imprimables et le téléchargement PDF sans restriction.'
    },
    {
      q: 'Peut-on commander une formulation sur mesure pour notre usine ?',
      a: 'Oui, notre équipe d\'experts formuleurs et consultants en génie des procédés réalise des missions d\'accompagnement sur mesure, du développement en laboratoire jusqu\'au premier démarrage de ligne industrielle (sur devis).'
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketMessage.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Header */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#005596] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
            <HelpCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
              Support Technique & Assistance Formulation
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Assistance dédiée aux professionnels : clarification technique, demande sur mesure et diagnostic qualité.
            </p>
          </div>
        </div>

        <div className="text-xs text-slate-500 flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <Mail className="w-4 h-4 text-[#0095d9]" />
            <span className="font-semibold text-slate-700">support@formulapro.ma</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Phone className="w-4 h-4 text-[#0095d9]" />
            <span className="font-semibold text-slate-700">+212 5 22 00 11 22</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Ticket form */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          {submitted ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-lg font-black text-slate-900">Votre demande a été transmise à notre comité d'experts !</h3>
                <p className="text-xs text-slate-500 mt-1.5 max-w-md mx-auto">
                  Ticket #FP-TCK-{Math.floor(1000 + Math.random() * 9000)} enregistré pour l'entreprise <strong className="text-slate-800">{user.company}</strong>. Un expert agroalimentaire vous répondra sous 24 à 48 heures ouvrées.
                </p>
              </div>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setTicketMessage('');
                }}
                className="px-5 py-2 text-xs font-bold text-white bg-[#005596] hover:bg-[#004275] rounded-xl transition-colors"
              >
                Envoyer une autre demande
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">
                  Formulaire de contact & Clarification technique
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Posez vos questions à notre équipe scientifique ou signalez une remarque sur une fiche produit.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Type de demande :</label>
                  <select
                    value={ticketType}
                    onChange={(e) => setTicketType(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="clarification">Clarification sur une formulation</option>
                    <option value="custom">Demande de formulation sur mesure (Devis)</option>
                    <option value="troubleshooting">Résolution d'un défaut en atelier</option>
                    <option value="billing">Question commerciale ou abonnement</option>
                    <option value="report">Signalement d'une correction de fiche</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Niveau d'urgence :</label>
                  <select
                    value={ticketUrgency}
                    onChange={(e) => setTicketUrgency(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    <option value="low">Faible - Information générale</option>
                    <option value="normal">Normale - Projet R&D en cours</option>
                    <option value="high">Élevée - Essai atelier ou lancement proche</option>
                    <option value="critical">Critique - Blocage de lot de production</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Secteur concerné :</label>
                  <select
                    value={ticketSector}
                    onChange={(e) => setTicketSector(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                  >
                    {sectors.map(s => (
                      <option key={s.id} value={s.name}>{s.number}. {s.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Objet / Titre de la demande :</label>
                  <input
                    type="text"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="Ex: Température critique d'émulsion..."
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
                    required
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block font-bold text-slate-700 mb-1">Description détaillée de votre question ou problème atelier :</label>
                <textarea
                  value={ticketMessage}
                  onChange={(e) => setTicketMessage(e.target.value)}
                  rows={5}
                  placeholder="Décrivez précisément votre équipement (type de cuve, homogénéisateur), les matières premières utilisées, les paramètres thermiques observés et le résultat obtenu..."
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0095d9]"
                  required
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#005596] hover:bg-[#004075] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md shadow-blue-500/20 transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmettre ma demande aux experts</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right 1 Col: FAQ Interactive */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-[#0095d9]" />
            <span>Foire Aux Questions (FAQ)</span>
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="border border-slate-200 rounded-xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-3 text-left text-xs font-bold text-slate-800 bg-slate-50/70 hover:bg-slate-100 flex items-center justify-between gap-2"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-4 h-4 shrink-0 text-slate-400" /> : <ChevronDown className="w-4 h-4 shrink-0 text-slate-400" />}
                  </button>
                  {isOpen && (
                    <div className="p-3 bg-white text-xs text-slate-600 leading-relaxed border-t border-slate-100">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-1">
            <span className="font-bold block">Horaires de permanence support :</span>
            <p>Du Lundi au Vendredi, de 08h30 à 18h00 (GMT+1 Casablanca).</p>
          </div>
        </div>

      </div>

    </div>
  );
};
