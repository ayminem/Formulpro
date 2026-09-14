import { TechnicalGuide } from '../types';

export const INITIAL_GUIDES: TechnicalGuide[] = [
  {
    id: 'guide-01',
    title: 'Hydrocolloïdes & Texturants : Matrice de compatibilité et synergies',
    category: 'Formulation',
    level: 'Professionnel',
    readTimeMinutes: 14,
    summary: 'Guide technique sur le choix des gélifiants et épaississants (Xanthane, Pectines HM/LM, Carraghénanes Kappa/Iota, Gomme de Caroube) selon le pH, le degré Brix et la teneur en calcium.',
    requiredPlan: 'essential',
    updatedAt: '2026-03-05',
    chapters: [
      {
        title: '1. Mécanismes moléculaires et comportement rhéologique',
        content: 'Les hydrocolloïdes modifient les propriétés d\'écoulement de la phase aqueuse par encombrement stérique ou par formation d\'un réseau tridimensionnel piégeant l\'eau libre. La gomme de xanthane confère un comportement hautement pseudoplastique (amincissant au cisaillement), idéal pour la pompabilité industrielle et la suspension de particules.',
        keyPoints: [
          'La viscosité sous haut cisaillement chute pour faciliter le passage dans les buses et pompes.',
          'À faible cisaillement (repos en bouteille), la viscosité remonte instantanément pour empêcher la sédimentation.'
        ]
      },
      {
        title: '2. Synergies binaires majeures en industrie',
        content: 'Le couplage Xanthane + Gomme de Caroube (LBG) génère un gel élastique thermoréversible même à des concentrations totales très faibles (< 0.5%), alors qu\'aucune de ces deux gommes ne gélifie seule à température ambiante.',
        commonMistakes: [
          'Introduire la caroube à froid : la caroube nécessite un chauffage à au moins 80°C pour développer sa solubilisation complète.',
          'Sous-doser le sucre lors de la dispersion à sec, provoquant des "yeux de poisson" (grumeaux insolubles).'
        ]
      },
      {
        title: '3. Influence du pH et des cations bivalents (Ca2+)',
        content: 'Pour les milieux acides (pH < 3.8 comme les sauces et confitures), seules les pectines HM et le xanthane conservent une stabilité optimale. En milieu laitier riche en calcium, les carraghénanes iota et kappa réagissent directement avec les caséines K-laitières.',
        keyPoints: [
          'Pectine HM : requiert pH 2.8 - 3.4 et Brix > 58% pour gélifier.',
          'Pectine LM : gélifie en présence d\'ions calcium indépendamment du sucre.'
        ]
      }
    ],
    checklist: [
      'Vérifier le pH de la formule avant sélection de l\'hydrocolloïde',
      'Calculer la concentration en solides solubles (°Brix)',
      'Prémélanger la poudre avec 3 à 5 fois son poids en sucre ou disperser dans l\'huile',
      'Contrôler la température minimale d\'hydratation sur la fiche technique',
      'Mesurer la viscosité finale après 24h de repos'
    ]
  },
  {
    id: 'guide-02',
    title: 'Industrialisation : Du banc d\'essai laboratoire à la ligne pilote',
    category: 'Industrialisation',
    level: 'Professionnel',
    readTimeMinutes: 18,
    summary: 'Méthodologie rigoureuse de passage à l\'échelle (Scale-up) : calcul des gradients de cisaillement, transfert thermique en cuves industrielles et formulation robuste.',
    requiredPlan: 'pro',
    updatedAt: '2026-02-20',
    chapters: [
      {
        title: '1. Les pièges classiques du passage de 1 kg à 1 tonne',
        content: 'Une formulation parfaite dans un bécher de laboratoire de 800 g peut échouer complètement en cuve industrielle de 2 000 L. Le rapport surface d\'échange / volume diminue considérablement, allongeant le temps de montée en température et exposant les arômes à une dégradation thermique plus longue.',
        keyPoints: [
          'Le cisaillement d\'un agitateur de laboratoire Ultra-Turrax ne se transpose pas linéairement à une cuve industrielle.',
          'Attention à l\'inertie thermique : le refroidissement prend 5 à 10 fois plus de temps en cuve industrielle sans échangeur tubulaire externe.'
        ]
      },
      {
        title: '2. Planification des essais pilotes et Design of Experiments (DoE)',
        content: 'Au lieu de tester les ingrédients un à un, appliquer une matrice factorielle orthogonale pour évaluer simultanément les interactions entre la vitesse de cisaillement, le temps d\'émulsification et la concentration en stabilisants.'
      }
    ],
    checklist: [
      'Valider la disponibilité des matières premières en sacs industriels (grades techniques)',
      'Tester la pompabilité du produit sur une pompe à vis ou péristaltique',
      'Évaluer la formation de mousse sous pompage',
      'Effectuer un test d\'effort thermique simulant le maintien en cuve tampon',
      'Établir un protocole de nettoyage NEP/CIP adapté'
    ]
  },
  {
    id: 'guide-03',
    title: 'Plan HACCP et Sécurité des aliments : Détermination des CCP',
    category: 'HACCP & Hygiène',
    level: 'Intermédiaire',
    readTimeMinutes: 12,
    summary: 'Guide opérationnel basé sur l\'arbre de décision Codex Alimentarius pour identifier les Points Critiques pour la Maîtrise (CCP) et définir les limites de tolérance.',
    requiredPlan: 'free',
    updatedAt: '2026-01-28',
    chapters: [
      {
        title: '1. Les 7 principes du HACCP appliqués aux lignes de production',
        content: 'L\'analyse des dangers (biologiques, chimiques, physiques et allergènes) doit couvrir chaque étape du diagramme de fabrication, de la réception des palettes au stockage des produits finis.'
      },
      {
        title: '2. Barèmes de pasteurisation et calcul de valeur pasteurisatrice (VP)',
        content: 'Pour les produits acides (pH < 4.2), la cible principale est la destruction des levures et moisissures sporulées. Pour les produits neutres (pH > 4.5), la stérilisation commerciale vise l\'inactivation de Clostridium botulinum avec F0 ≥ 3 minutes.'
      }
    ],
    checklist: [
      'Diagramme de flux validé sur le terrain par l\'équipe pluridisciplinaire',
      'Thermomètres et sondes étalonnés avec certificats raccordés',
      'Registres de surveillance des CCP enregistrés et cosignés par le chef de quart',
      'Procédure de non-conformité et d\'isolement de lot définie'
    ]
  }
];

export const INITIAL_TECHNICAL_SHEETS = [
  {
    id: 'sheet-01',
    code: 'FT-ADD-415',
    name: 'Gomme de Xanthane (E415) - Grade 200 Mesh',
    category: 'Hydrocolloïdes / Épaississants',
    function: 'Épaississant pseudoplastique, stabilisant d\'émulsions et d\'émulsions en suspension',
    origin: 'Fermentation aérobie de glucides par Xanthomonas campestris',
    casOrInsNumber: 'INS 415 / CAS 11138-66-2',
    standardDosage: '0.1% à 0.5% selon l\'application',
    regulatoryStatus: 'Autorisé sans limite quantitative stricte (Quantum Satis) selon le Codex et le Maroc',
    solubility: 'Soluble à froid et à chaud dans l\'eau, insoluble dans les lipides purs',
    phStability: 'Stabilité exceptionnelle entre pH 2.0 et pH 11.0',
    applications: ['Mayonnaises et sauces émulsionnées', 'Ketchups et vinaigrettes', 'Boulangerie sans gluten', 'Boissons aux fruits avec pulpe'],
    handlingPrecautions: 'Poudre très fine et volatile. Disperser sous forte turbulence ou pré-mélanger avec le sucre ou l\'huile pour éviter la formation de grumeaux gélatineux.'
  },
  {
    id: 'sheet-02',
    code: 'FT-ADD-440',
    name: 'Pectine Haut Méthoxyle (HM) Gélification Rapide (E440i)',
    category: 'Gélifiants / Pectines',
    function: 'Gélifiant thermoréversible en milieu acide et sucré',
    origin: 'Extraction aqueuse de marcs de pommes et écorces d\'agrumes',
    casOrInsNumber: 'INS 440i / CAS 9000-69-5',
    standardDosage: '0.3% à 0.8% dans le produit fini',
    regulatoryStatus: 'Additif Quantum Satis',
    solubility: 'Soluble dans l\'eau chaude (> 80°C)',
    phStability: 'Nécessite pH 2.8 à 3.4 et solides solubles (Brix) > 58% pour gélifier',
    applications: ['Confitures et marmelades traditionnelles', 'Glaçages de pâtisserie', 'Fourrages de confiserie'],
    handlingPrecautions: 'Température critique de versement 85°C. Acidifier au dernier moment pour éviter la prise en gel prématurée dans les tuyauteries.'
  },
  {
    id: 'sheet-03',
    code: 'FT-ADD-481',
    name: 'Stéaroyl-2-lactylate de sodium (SSL - E481)',
    category: 'Émulsifiants / Améliorants',
    function: 'Complexation de l\'amylose, renforcement du réseau glutineux et rétention de moelleux',
    origin: 'Synthèse d\'acides stéariques et lactiques neutralisés au sodium',
    casOrInsNumber: 'INS 481 / CAS 25383-99-7',
    standardDosage: '0.3% à 0.5% calculé sur le poids de farine',
    regulatoryStatus: 'Dose maximale réglementaire : 5 g/kg en boulangerie industrielle',
    solubility: 'Dispersible dans l\'eau tiède, soluble dans les graisses chaudes',
    phStability: 'Actif aux pH habituels de panification (pH 5.0 - 6.5)',
    applications: ['Pains de mie longue conservation', 'Buns burgers', 'Brioches industrielles', 'Pâtes levées surgelées'],
    handlingPrecautions: 'Conserver à l\'abri de l\'humidité et à température < 25°C pour éviter le mottage de la poudre.'
  }
];
