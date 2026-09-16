import { ContentItem, PublishingAuditEntry } from '../types/publishing';

export const INITIAL_PUBLISHING_ITEMS: ContentItem[] = [
  // 1. FORMULATION (PUBLISHED)
  {
    id: 'pub-form-01',
    code: 'FP-SAU-001',
    type: 'formulation',
    title: 'Mayonnaise industrielle stable 70% MG (Procédé sous vide continu)',
    subtitle: 'Émulsion H/E haute résistance à la synérèse et stabilité 12 mois',
    sectorId: 'sec-1',
    sectorName: 'Sauces & condiments',
    category: 'Sauces émulsionnées froides',
    subcategory: 'Mayonnaises & sauces blanches',
    shortDescription: 'Émulsion huile-dans-eau hautement stable à 70% de matière grasse développée pour lignes de production sous vide continu avec cisaillement élevé.',
    fullDescription: 'Cette formulation industrielle de mayonnaise à 70% de matière grasse garantit une consistance Bostwick de 4.5 cm/30s et une absence totale de déphasage sur 12 mois. Le réseau d\'hydrocolloïdes (xanthane 200 mesh) et l\'émulsification contrôlée sous vide (-0.85 bar) limitent l\'oxydation des acides gras insaturés.',
    coverImageUrl: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    accessLevel: 'essential',
    version: '1.2.0',
    maturity: 'industrial_validated',
    author: {
      id: 'auth-01',
      name: 'Dr. Karim Benjelloun',
      email: 'k.benjelloun@agro-maroc.ma',
      role: 'Directeur R&D Formulation'
    },
    reviewer: {
      id: 'rev-01',
      name: 'Pr. M. Alami',
      title: 'Expert Validation Procédés Agroalimentaires',
      registrationNumber: 'EXP-AGRO-2024-88',
      institution: 'Institut Agronomique & Vétérinaire'
    },
    publisher: {
      name: 'Admin FORMULAPRO®',
      date: '2026-02-18'
    },
    createdAt: '2026-01-10T09:00:00Z',
    updatedAt: '2026-02-18T14:30:00Z',
    submittedAt: '2026-02-12T11:00:00Z',
    reviewedAt: '2026-02-16T16:00:00Z',
    publishedAt: '2026-02-18T14:30:00Z',
    formulationData: {
      targetYieldBaseKg: 1000,
      properties: {
        brix: '14.2° Bx',
        ph: '3.85 ± 0.15',
        viscosity: '42 000 cP (Brookfield Helipath, T-E)',
        density: '0.945 kg/L',
        dryMatter: '74.5%',
        dluo: '12 mois',
        storageTemp: '15 - 25°C'
      },
      ingredients: [
        { id: 'i-1', name: 'Huile de tournesol raffinée alimentaire', percentage: 70.0, functionalRole: 'Phase dispersée lipidique, onctuosité', costPerKgDH: 14.50 },
        { id: 'i-2', name: 'Eau adoucie et déminéralisée', percentage: 17.15, functionalRole: 'Phase continue aqueuse', costPerKgDH: 0.05 },
        { id: 'i-3', name: 'Jaune d\'œuf pasteurisé liquide salé 8%', percentage: 5.50, functionalRole: 'Émulsifiant principal (Lécithines)', costPerKgDH: 32.00, allergen: true },
        { id: 'i-4', name: 'Vinaigre d\'alcool blanc 10°', percentage: 3.20, functionalRole: 'Acidifiant antimicrobien pH < 4.0', costPerKgDH: 4.80 },
        { id: 'i-5', name: 'Sucre cristallisé raffiné', percentage: 1.80, functionalRole: 'Équilibre gustatif et abaissement aw', costPerKgDH: 7.20 },
        { id: 'i-6', name: 'Sel fin raffiné NaCl', percentage: 1.10, functionalRole: 'Sapidité et synergie émulsifiante', costPerKgDH: 1.80 },
        { id: 'i-7', name: 'Moutarde de Dijon concentrée', percentage: 0.80, functionalRole: 'Arôme et co-émulsifiant', costPerKgDH: 16.00, allergen: true },
        { id: 'i-8', name: 'Gomme de xanthane 200 mesh E415', percentage: 0.25, functionalRole: 'Stabilisant anti-synérèse', costPerKgDH: 68.00 },
        { id: 'i-9', name: 'Jus de citron concentré 45° Bx', percentage: 0.15, functionalRole: 'Note d\'acidité noble', costPerKgDH: 28.00 },
        { id: 'i-10', name: 'EDTA calcium disodique E385', percentage: 0.05, functionalRole: 'Antioxydant séquestrant des métaux', costPerKgDH: 120.00 }
      ],
      processSteps: [
        { stepNumber: 1, title: 'Hydratation aqueuse et xanthane', duration: '10 min', temperature: '18-22°C', instructions: 'Mélange sous vide partiel -0.3 bar.' },
        { stepNumber: 2, title: 'Incorporation jaune d\'œuf et condiments', duration: '5 min', temperature: '18-20°C', instructions: 'Homogénéisation douce pour libérer les lécithines.' },
        { stepNumber: 3, title: 'Émulsification continue sous vide poussé', duration: '15 min', temperature: '20-24°C', instructions: 'Cisaillement rotor-stator à 3 200 tr/min sous -0.85 bar.', ccpHaccpWarning: 'CCP 1 : Débit d\'injection huile et température < 25°C' }
      ],
      packaging: {
        type: 'Flacon souple polypropylène multicouche barrière EVOH',
        atmosphere: 'Sous azote N2 résiduel O2 < 1.5%',
        shelfLife: '12 mois',
        storageConditions: 'Température ambiante sèche (15-25°C)'
      },
      regulatoryNotes: 'Conforme Codex Stan 168-1989 & Norme NM 08.0.015.',
      allergens: ['Œufs et produits à base d\'œufs', 'Moutarde et dérivés']
    },
    reviewComments: [
      {
        id: 'c-1',
        authorId: 'rev-01',
        authorName: 'Pr. M. Alami',
        authorRole: 'Expert Reviewer',
        createdAt: '2026-02-15T10:15:00Z',
        comment: 'Validation des calculs de phase continue et ratio HLB. Les points critiques HACCP sont correctement spécifiés pour les lignes industrielles en continu.',
        type: 'approval',
        resolved: true
      }
    ],
    revisions: [
      { version: '1.0.0', createdAt: '2026-01-10T09:00:00Z', author: 'Dr. Karim Benjelloun', summary: 'Création initiale du projet de formule.', status: 'draft' },
      { version: '1.1.0', createdAt: '2026-02-12T11:00:00Z', author: 'Dr. Karim Benjelloun', summary: 'Ajustement du taux de xanthane et ajout de l\'EDTA E385.', status: 'in_review' },
      { version: '1.2.0', createdAt: '2026-02-18T14:30:00Z', author: 'Admin FORMULAPRO®', summary: 'Publication officielle après avis favorable d\'expertise.', status: 'published' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: true,
      documentsAttached: true
    },
    completionScore: 100,
    attachedFiles: [
      { id: 'f-1', name: 'FT_Mayonnaise_70MG_FR_v1.2.pdf', fileType: 'PDF', sizeFormatted: '1.4 MB', category: 'Fiche Technique', uploadedAt: '2026-02-18' },
      { id: 'f-2', name: 'Certificat_Validation_IAV_Alami.pdf', fileType: 'PDF', sizeFormatted: '840 KB', category: 'Certificat', uploadedAt: '2026-02-16' }
    ],
    seo: {
      slug: 'mayonnaise-industrielle-stable-70-mg',
      metaTitle: 'Formulation Industrielle Mayonnaise 70% MG | FORMULAPRO',
      metaDescription: 'Procédé complet de fabrication de mayonnaise industrielle à 70% de matière grasse sous vide continu avec stabilité 12 mois.'
    },
    tags: ['Mayonnaise', 'Émulsion', 'Sauce froide', 'HACCP', 'Procédé sous vide'],
    viewCount: 1420,
    downloadCount: 385,
    saveCount: 198
  },

  // 2. FORMULATION (IN REVIEW)
  {
    id: 'pub-form-02',
    code: 'FP-LAI-004',
    type: 'formulation',
    title: 'Yaourt brassé aux fruits sans additifs de synthèse (Clean Label)',
    subtitle: 'Texture onctueuse par texturation naturelle enzymatique et ferments spécifiques',
    sectorId: 'sec-2',
    sectorName: 'Produits laitiers & fromagerie',
    category: 'Laits fermentés & yaourts',
    subcategory: 'Yaourts brassés Clean Label',
    shortDescription: 'Formulation laitière Clean Label exempte d\'amidons modifiés et de gélatine porcine, utilisant une souche productrice d\'EPS (Exopolysaccharides).',
    fullDescription: 'Ce yaourt brassé Clean Label répond à la demande croissante de naturalité des consommateurs tout en conservant une viscosité de 3 200 cP et une fermeté stable sur 28 jours à 4°C. La préparation de fruits est stabilisée à la pectine native de pomme.',
    coverImageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    status: 'in_review',
    accessLevel: 'pro',
    version: '1.0.0',
    maturity: 'pilot_tested',
    author: {
      id: 'auth-02',
      name: 'Sofia Mansouri',
      email: 's.mansouri@dairy-tech.ma',
      role: 'Ingénieur R&D Produits Frais'
    },
    reviewer: {
      id: 'rev-02',
      name: 'Dr. Yassine El Amrani',
      title: 'Auditeur Microbiologique Laitier',
      institution: 'Laboratoire National de Contrôle'
    },
    createdAt: '2026-03-01T10:00:00Z',
    updatedAt: '2026-03-10T11:20:00Z',
    submittedAt: '2026-03-10T11:20:00Z',
    formulationData: {
      targetYieldBaseKg: 1000,
      properties: {
        brix: '16.5° Bx',
        ph: '4.25 ± 0.05',
        viscosity: '3 200 cP (Brookfield)',
        density: '1.065 kg/L',
        dryMatter: '22.0%',
        dluo: '28 jours à 4°C',
        storageTemp: '+2°C à +6°C'
      },
      ingredients: [
        { id: 'i-1', name: 'Lait entier standardisé 3.6% MG', percentage: 76.0, functionalRole: 'Matrice laitière principale', costPerKgDH: 5.20, allergen: true },
        { id: 'i-2', name: 'Préparation de fraises fraîches 50% fruit', percentage: 12.0, functionalRole: 'Garniture aromatique fruitée', costPerKgDH: 22.00 },
        { id: 'i-3', name: 'Poudre de lait écrémé spray 96% ES', percentage: 6.50, functionalRole: 'Enrichissement extrait sec et fermeté', costPerKgDH: 36.00, allergen: true },
        { id: 'i-4', name: 'Sucre de canne blanc cristallisé', percentage: 5.48, functionalRole: 'Pouvoir sucrant et équilibre d\'acidité', costPerKgDH: 7.50 },
        { id: 'i-5', name: 'Ferments lactiques lyophilisés (EPS+)', percentage: 0.02, functionalRole: 'Fermentation et biosynthèse texturante', costPerKgDH: 850.00 }
      ],
      processSteps: [
        { stepNumber: 1, title: 'Standardisation et pasteurisation poussée', duration: '5 min', temperature: '92°C', instructions: 'Dénaturation des protéines sériques à 92°C pendant 5 min pour optimiser la rétention d\'eau.', ccpHaccpWarning: 'CCP : Respect strict du couple temps-température (92°C / 5 min)' },
        { stepNumber: 2, title: 'Homogénéisation haute pression', duration: 'Continu', temperature: '65°C', instructions: 'Pression 180 bars au 1er étage, 40 bars au 2ème étage.' },
        { stepNumber: 3, title: 'Ensemencement et incubation', duration: '6 à 7h', temperature: '42°C', instructions: 'Incubation jusqu\'au point isoélectrique pH 4.55.' }
      ],
      packaging: {
        type: 'Pot thermoformé PLA biosourcé avec opercule aluminium étanche',
        shelfLife: '28 jours à +4°C',
        storageConditions: 'Chaîne du froid ininterrompue 2-6°C'
      },
      regulatoryNotes: 'Norme NM 08.0.030 Produits laitiers fermentés.',
      allergens: ['Lait et produits laitiers (lactose inclus)']
    },
    reviewComments: [
      {
        id: 'c-2',
        authorId: 'rev-02',
        authorName: 'Dr. Yassine El Amrani',
        authorRole: 'Expert Reviewer',
        createdAt: '2026-03-12T08:45:00Z',
        comment: 'Examen des courbes d\'acidification en cours. Veuillez préciser la tolérance de pH final avant décaillage mécanique.',
        type: 'observation',
        resolved: false
      }
    ],
    revisions: [
      { version: '1.0.0', createdAt: '2026-03-01T10:00:00Z', author: 'Sofia Mansouri', summary: 'Soumission initiale pour revue scientifique.', status: 'in_review' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: false,
      documentsAttached: true
    },
    completionScore: 92,
    attachedFiles: [
      { id: 'f-3', name: 'Courbes_Acidification_Essais_Pilote.pdf', fileType: 'PDF', sizeFormatted: '2.1 MB', category: 'Protocole', uploadedAt: '2026-03-10' }
    ],
    seo: {
      slug: 'yaourt-brasse-clean-label-fruits',
      metaTitle: 'Yaourt Brassé Clean Label | FORMULAPRO',
      metaDescription: 'Procédé de texturation naturelle sans additifs de synthèse pour yaourts brassés aux fruits.'
    },
    tags: ['Produits laitiers', 'Clean Label', 'Yaourt brassé', 'Ferments', 'Sans additif'],
    viewCount: 410,
    downloadCount: 88,
    saveCount: 45
  },

  // 3. MANUFACTURING GUIDE (PUBLISHED)
  {
    id: 'pub-guide-01',
    code: 'FP-GUI-001',
    type: 'guide',
    title: 'Guide d\'optimisation du barème de pasteurisation et calcul de la valeur pasteurisatrice (VP)',
    subtitle: 'Méthodologie opérationnelle de calcul du barème thermique pour boissons et sauces acides',
    sectorId: 'sec-3',
    sectorName: 'Boissons & jus',
    category: 'Génie des procédés & Thermisation',
    subcategory: 'Traitement thermique',
    shortDescription: 'Calcul mathématique pas à pas de la valeur pasteurisatrice (VP / F0) et optimisation des échangeurs tubulaires et à plaques.',
    fullDescription: 'Ce guide de génie industriel fournit les équations de cinétique d\'inactivation bactérienne (valeurs D et z) pour dimensionner un traitement thermique efficace sans altérer les qualités organoleptiques et vitaminiques des jus de fruits et sauces agroalimentaires.',
    coverImageUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    accessLevel: 'essential',
    version: '2.0.0',
    maturity: 'industrial_validated',
    author: {
      id: 'auth-03',
      name: 'Ing. Rachid Tazi',
      email: 'r.tazi@food-process.ma',
      role: 'Consultant Senior Génie des Procédés'
    },
    reviewer: {
      id: 'rev-01',
      name: 'Pr. M. Alami',
      title: 'Expert Procédés Industriels',
      institution: 'IAV Hassan II'
    },
    publisher: {
      name: 'Admin FORMULAPRO®',
      date: '2026-01-25'
    },
    createdAt: '2025-12-05T08:00:00Z',
    updatedAt: '2026-01-25T16:00:00Z',
    submittedAt: '2026-01-18T10:00:00Z',
    reviewedAt: '2026-01-22T14:00:00Z',
    publishedAt: '2026-01-25T16:00:00Z',
    guideData: {
      level: 'Professionnel',
      readTimeMinutes: 25,
      introduction: 'La détermination rigoureuse de la valeur pasteurisatrice (VP) est le garant de la sécurité sanitaire et de la stabilité microbiologique des denrées alimentaires.',
      requiredMaterials: ['Sondes thermocouples étalonnées', 'Enregistreur de température autonome', 'Bioréacteur ou échangeur pilote'],
      equipment: ['Échangeur de chaleur tubulaire ou à plaques', 'Chambre de chambrage calorifugée', 'Vanne de dérivation de sécurité'],
      steps: [
        { stepNumber: 1, title: 'Identification du microorganisme de référence', content: 'Pour les produits acides (pH < 4.5), le microorganisme cible est généralement Alicyclobacillus acidoterrestris ou les levures thermorésistantes (Zygosaccharomyces bailii).' },
        { stepNumber: 2, title: 'Intégration numérique de l\'équation de Bigelow', content: 'VP = ∫ 10^((T(t) - Tref) / z) dt avec Tref = 80°C (pour les jus) et z = 10°C.' },
        { stepNumber: 3, title: 'Validation sur site par challenge test', content: 'Mesure de la charge en spore avant et après chambrage pour valider l\'abattement log 5D.' }
      ],
      ccpChecks: ['Température de fin de chambrage mesurée en continu', 'Débit volumique de la pompe de gavage'],
      commonErrors: ['Oubli de la phase de refroidissement dans l\'intégration de la VP', 'Sonde thermique encrassée par dépôt d\'encrassement (fouling)'],
      troubleshooting: [
        { problem: 'Chute de pression brutale dans l\'échangeur', solution: 'Vérifier la formation d\'un bouchon thermique ou une désémulsification prématurée.' }
      ],
      safetyNotes: 'Ne jamais raccourcir le temps de chambrage sans requalification complète par thermométrie multivoies.'
    },
    reviewComments: [],
    revisions: [
      { version: '1.0.0', createdAt: '2025-12-05T08:00:00Z', author: 'Ing. Rachid Tazi', summary: 'Version de travail interne.', status: 'draft' },
      { version: '2.0.0', createdAt: '2026-01-25T16:00:00Z', author: 'Admin FORMULAPRO®', summary: 'Publication avec abaques de calcul actualisées.', status: 'published' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: true,
      documentsAttached: true
    },
    completionScore: 100,
    attachedFiles: [
      { id: 'f-4', name: 'Abaque_Calcul_VP_Pasteurisation.xlsx', fileType: 'XLSX', sizeFormatted: '450 KB', category: 'Fiche Technique', uploadedAt: '2026-01-25' }
    ],
    seo: {
      slug: 'calcul-valeur-pasteurisatrice-vp-jus-sauces',
      metaTitle: 'Calcul de la Valeur Pasteurisatrice (VP) | FORMULAPRO Guide',
      metaDescription: 'Guide d\'ingénierie agroalimentaire pour calculer la valeur pasteurisatrice VP et optimiser vos barèmes thermiques industriels.'
    },
    tags: ['Pasteurisation', 'Barème thermique', 'Valeur pasteurisatrice', 'Génie industriel', 'Alicyclobacillus'],
    viewCount: 2310,
    downloadCount: 712,
    saveCount: 340
  },

  // 4. INDUSTRIAL PROCEDURE (PUBLISHED)
  {
    id: 'pub-proc-01',
    code: 'FP-PRC-CIP-01',
    type: 'procedure',
    title: 'Procédure Opérationnelle NEP / CIP automatisée 5 phases (Circuit jus & sauces)',
    subtitle: 'Standard de nettoyage et désinfection en place pour cuves inox et tuyauteries de process',
    sectorId: 'sec-1',
    sectorName: 'Sauces & condiments',
    category: 'Hygiène, Sanitations & NEP',
    subcategory: 'Nettoyage en place',
    shortDescription: 'Procédure opérationnelle standardisée décrivant le cycle 5 phases (Prélavage, Soude 1.5%, Rinçage, Acide 1.0%, Désinfection finale).',
    fullDescription: 'Cette procédure industrielle garantit l\'élimination totale des dépôts lipidiques et protidiques sur surfaces en contact alimentaire (inox 316L). Elle intègre les critères TACT de Sinner (Temps, Action mécanique, Chimie, Température) et les critères de validation microbiologique par ATPmétrie.',
    coverImageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    accessLevel: 'essential',
    version: '1.4.0',
    maturity: 'industrial_validated',
    author: {
      id: 'auth-04',
      name: 'Nadia Cherkaoui',
      email: 'n.cherkaoui@hygiene-agro.ma',
      role: 'Responsable Hygiène & Qualité'
    },
    reviewer: {
      id: 'rev-03',
      name: 'Dr. Amina Berrada',
      title: 'Auditrice Certifiée IFS / BRCGS',
      institution: 'Cabinet Qualité Agro-Audit'
    },
    publisher: {
      name: 'Admin FORMULAPRO®',
      date: '2026-02-05'
    },
    createdAt: '2026-01-05T09:00:00Z',
    updatedAt: '2026-02-05T10:00:00Z',
    submittedAt: '2026-01-28T14:00:00Z',
    reviewedAt: '2026-02-02T11:00:00Z',
    publishedAt: '2026-02-05T10:00:00Z',
    procedureData: {
      procedureType: 'Nettoyage & Désinfection (NEP/CIP)',
      scope: 'Toutes les cuves de préparation, homogénéisateurs et lignes d\'embouteillage de l\'atelier sauces et jus.',
      responsibilities: [
        'Opérateur CIP : Exécution et surveillance des concentrations',
        'Responsable Qualité : Écouvillonnages de surface et libération de ligne',
        'Chef d\'atelier : Respect du planning de sanitation'
      ],
      frequency: 'Après chaque fin de campagne de production ou changement d\'allergène',
      steps: [
        { order: 1, action: 'Pré-rinçage à l\'eau tiède (45°C) pour éliminer les résidus grossiers', operator: 'Opérateur CIP', criticalLimits: 'Turbidité de retour < 50 NTU' },
        { order: 2, action: 'Lessivage alcalin par circulation de Soude caustique NaOH 1.5% à 75°C pendant 20 min', operator: 'Automate NEP', criticalLimits: 'Concentration 1.4 - 1.6%, Température > 72°C' },
        { order: 3, action: 'Rinçage intermédiaire à l\'eau adoucie jusqu\'à pH neutre', operator: 'Automate NEP', criticalLimits: 'pH de retour = pH eau réseau ± 0.3' },
        { order: 4, action: 'Détartrage acide par Acide nitrique/phosphorique 1.0% à 60°C pendant 15 min', operator: 'Automate NEP', criticalLimits: 'Concentration 0.9 - 1.2%' },
        { order: 5, action: 'Désinfection finale à l\'Acide peracétique (APA) 0.2% à froid (15-20°C) suivi de rinçage terminal', operator: 'Opérateur CIP', criticalLimits: 'Absence de résidu oxydant au papier buvard' }
      ],
      recordsRequired: ['Enregistreur graphique conductivité/température', 'Fiche de contrôle ATPmétrie libératoire', 'Relevé de consommation des détergents']
    },
    reviewComments: [],
    revisions: [
      { version: '1.4.0', createdAt: '2026-02-05T10:00:00Z', author: 'Nadia Cherkaoui', summary: 'Mise en conformité avec les exigences IFS Food v8.', status: 'published' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: true,
      documentsAttached: true
    },
    completionScore: 100,
    attachedFiles: [
      { id: 'f-5', name: 'SOP_CIP_Automatique_v1.4.pdf', fileType: 'PDF', sizeFormatted: '1.1 MB', category: 'Protocole', uploadedAt: '2026-02-05' }
    ],
    seo: {
      slug: 'procedure-nep-cip-nettoyage-agroalimentaire',
      metaTitle: 'Procédure NEP / CIP Automatisée en Agroalimentaire | FORMULAPRO',
      metaDescription: 'Procédure complète de nettoyage en place NEP 5 phases pour cuves inox et tuyauteries de fabrication alimentaire.'
    },
    tags: ['NEP', 'CIP', 'Nettoyage', 'Désinfection', 'Inox 316L', 'IFS Food'],
    viewCount: 1890,
    downloadCount: 520,
    saveCount: 280
  },

  // 5. PRODUCT & RAW MATERIAL (PUBLISHED)
  {
    id: 'pub-prod-01',
    code: 'FP-MAT-XAN-200',
    type: 'product_ingredient',
    title: 'Gomme de Xanthane 200 Mesh (E415) Qualité Alimentaire Haute Pureté',
    subtitle: 'Hydrocolloïde texturant et stabilisant pour sauces, émulsions et boissons',
    sectorId: 'sec-1',
    sectorName: 'Sauces & condiments',
    category: 'Ingrédients & Additifs',
    subcategory: 'Hydrocolloïdes & Texturants',
    shortDescription: 'Gomme de xanthane issue de la fermentation aérobie de Xanthomonas campestris, granulométrie ultra-fine 200 mesh pour dispersion rapide sans grumeaux.',
    fullDescription: 'La gomme de xanthane 200 mesh est le texturant de référence pour conférer un comportement rhéologique pseudoplastique réversible sous cisaillement. Elle conserve ses propriétés stabilisantes de pH 2.0 à 12.0 et en présence de fortes teneurs en sel (NaCl jusqu\'à 15%).',
    coverImageUrl: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    accessLevel: 'free',
    version: '1.1.0',
    maturity: 'industrial_validated',
    author: {
      id: 'auth-01',
      name: 'Dr. Karim Benjelloun',
      email: 'k.benjelloun@agro-maroc.ma',
      role: 'Directeur R&D'
    },
    reviewer: {
      id: 'rev-01',
      name: 'Pr. M. Alami',
      title: 'Expert Additifs',
      institution: 'Commission Mixte Codex'
    },
    publisher: {
      name: 'Admin FORMULAPRO®',
      date: '2026-01-15'
    },
    createdAt: '2026-01-08T10:00:00Z',
    updatedAt: '2026-01-15T12:00:00Z',
    publishedAt: '2026-01-15T12:00:00Z',
    productData: {
      casOrInsNumber: 'CAS 11138-66-2 / INS 415',
      function: 'Stabilisant, épaississant, agent de suspension et anti-synérèse',
      origin: 'Fermentation biotechnologique de glucides par Xanthomonas campestris',
      standardDosage: '0.05% à 0.45% selon la viscosité cible',
      solubility: 'Soluble à froid et à chaud dans l\'eau, insoluble dans les lipides',
      applications: ['Sauces émulsionnées (Mayonnaise, Ketchup)', 'Boissons lactées et jus pulpeux', 'Pâtisserie sans gluten'],
      supplier: 'Jungbunzlauer / CP Kelco certifié ISO 22000'
    },
    reviewComments: [],
    revisions: [
      { version: '1.1.0', createdAt: '2026-01-15T12:00:00Z', author: 'Dr. Karim Benjelloun', summary: 'Spécification technique complète.', status: 'published' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: true,
      documentsAttached: true
    },
    completionScore: 100,
    attachedFiles: [
      { id: 'f-6', name: 'TDS_Gomme_Xanthane_200Mesh.pdf', fileType: 'PDF', sizeFormatted: '620 KB', category: 'Fiche Technique', uploadedAt: '2026-01-15' }
    ],
    seo: {
      slug: 'gomme-xanthane-200-mesh-e415-agroalimentaire',
      metaTitle: 'Gomme de Xanthane 200 Mesh E415 | FORMULAPRO Spécifications',
      metaDescription: 'Spécifications techniques, fiches de sécurité et usages de la gomme de xanthane 200 mesh en industrie agroalimentaire.'
    },
    tags: ['Xanthane', 'E415', 'Hydrocolloïde', 'Texturant', 'Pseudoplastique'],
    viewCount: 3120,
    downloadCount: 940,
    saveCount: 510
  },

  // 6. TECHNICAL SHEET (PUBLISHED)
  {
    id: 'pub-tech-01',
    code: 'FP-FT-CIT-330',
    type: 'technical_sheet',
    title: 'Fiche Technique & Spécifications : Acide Citrique Anhydre (E330)',
    subtitle: 'Acidifiant, chélateur et régulateur de pH de référence',
    sectorId: 'sec-3',
    sectorName: 'Boissons & jus',
    category: 'Fiches techniques & spécifications',
    subcategory: 'Acidifiants organiques',
    shortDescription: 'Spécification officielle, teneurs en métaux lourds (Pb < 0.5 mg/kg), solubilité aqueuse et pureté min 99.5% pour usage alimentaire.',
    fullDescription: 'L\'acide citrique anhydre (C6H8O7) est l\'acidifiant le plus utilisé en technologie alimentaire pour ajuster le pH, prévenir le brunissement enzymatique et renforcer l\'efficacité des conservateurs.',
    coverImageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    accessLevel: 'free',
    version: '1.0.0',
    maturity: 'industrial_validated',
    author: {
      id: 'auth-01',
      name: 'Dr. Karim Benjelloun',
      email: 'k.benjelloun@agro-maroc.ma',
      role: 'Directeur R&D'
    },
    publisher: {
      name: 'Admin FORMULAPRO®',
      date: '2026-01-20'
    },
    createdAt: '2026-01-18T09:00:00Z',
    updatedAt: '2026-01-20T10:00:00Z',
    publishedAt: '2026-01-20T10:00:00Z',
    productData: {
      casOrInsNumber: 'CAS 77-92-9 / INS 330',
      function: 'Acidifiant, régulateur d\'acidité, antioxydant synergiste et chélateur',
      origin: 'Fermentation aérobie d\'Aspergillus niger sur substrat glucosé',
      standardDosage: '0.1% à 0.8% selon l\'acidité requise',
      solubility: 'Très soluble dans l\'eau (592 g/L à 20°C)',
      applications: ['Boissons rafraîchissantes sans alcool', 'Confitures et gelées', 'Conserves végétales']
    },
    reviewComments: [],
    revisions: [
      { version: '1.0.0', createdAt: '2026-01-20T10:00:00Z', author: 'Dr. Karim Benjelloun', summary: 'Fiche initiale publiée.', status: 'published' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: true,
      documentsAttached: true
    },
    completionScore: 100,
    attachedFiles: [
      { id: 'f-7', name: 'FT_Acide_Citrique_Anhydre_E330.pdf', fileType: 'PDF', sizeFormatted: '580 KB', category: 'Fiche Technique', uploadedAt: '2026-01-20' }
    ],
    seo: {
      slug: 'acide-citrique-anhydre-e330-fiche-technique',
      metaTitle: 'Acide Citrique E330 Fiche Technique | FORMULAPRO',
      metaDescription: 'Spécifications analytiques complètes et usages de l\'acide citrique anhydre E330 en agroalimentaire.'
    },
    tags: ['Acide citrique', 'E330', 'Acidifiant', 'Spécifications', 'Codex'],
    viewCount: 1650,
    downloadCount: 430,
    saveCount: 190
  },

  // 7. REGULATORY RESOURCE (PUBLISHED)
  {
    id: 'pub-reg-01',
    code: 'FP-REG-NM-08',
    type: 'regulatory_resource',
    title: 'Norme Marocaine NM 08.0.002 : Critères Microbiologiques des Denrées Alimentaires',
    subtitle: 'Réglementation ONSSA obligatoire pour la mise sur le marché et l\'agrément sanitaire',
    sectorId: 'sec-4',
    sectorName: 'Viandes, volailles & charcuterie',
    category: 'Réglementation & Normes',
    subcategory: 'Sécurité sanitaire & ONSSA',
    shortDescription: 'Texte d\'application officiel fixant les limites microbiologiques impératives (Salmonella, Listeria monocytogenes, E. coli, Staphylocoques entérotoxiques).',
    fullDescription: 'La présente norme marocaine s\'applique à l\'ensemble des établissements industriels de transformation alimentaire opérant sur le territoire national ou exportant vers le Maroc. Elle spécifie les plans d\'échantillonnage à 2 et 3 classes (n, c, m, M) et les seuils de non-conformité analytique.',
    coverImageUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80',
    status: 'published',
    accessLevel: 'free',
    version: '2.1.0',
    maturity: 'industrial_validated',
    author: {
      id: 'auth-05',
      name: 'Me. Tariq Bennis',
      email: 't.bennis@droit-agro.ma',
      role: 'Juriste Droit Alimentaire & Réglementation'
    },
    reviewer: {
      id: 'rev-03',
      name: 'Dr. Amina Berrada',
      title: 'Auditrice Sanitaire',
      institution: 'Commission Normalisation IMANOR'
    },
    publisher: {
      name: 'Admin FORMULAPRO®',
      date: '2026-02-01'
    },
    createdAt: '2026-01-20T10:00:00Z',
    updatedAt: '2026-02-01T15:00:00Z',
    publishedAt: '2026-02-01T15:00:00Z',
    regulatoryData: {
      standardReference: 'NM 08.0.002 (Édition en vigueur)',
      jurisdiction: 'Maroc (ONSSA/IMANOR)',
      legalScope: 'Critères microbiologiques de sécurité et d\'hygiène des procédés applicables aux produits carnés, laitiers, plats cuisinés et conserves.',
      mandatoryRequirements: [
        'Salmonella spp. : Absence dans 25g (n=5, c=0)',
        'Listeria monocytogenes : Absence dans 25g pour denrées prêtes à l\'emploi soutenant la croissance avant mise sur marché',
        'Escherichia coli bêta-glucuronidase positive : m=100 ufc/g, M=1 000 ufc/g'
      ],
      officialSourceUrl: 'http://www.onssa.gov.ma/reglementation'
    },
    reviewComments: [],
    revisions: [
      { version: '2.1.0', createdAt: '2026-02-01T15:00:00Z', author: 'Me. Tariq Bennis', summary: 'Mise à jour suite à la circulaire ONSSA de décembre.', status: 'published' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: true,
      documentsAttached: true
    },
    completionScore: 100,
    attachedFiles: [
      { id: 'f-8', name: 'NM_08_0_002_Texte_Officiel.pdf', fileType: 'PDF', sizeFormatted: '2.4 MB', category: 'Protocole', uploadedAt: '2026-02-01' }
    ],
    seo: {
      slug: 'norme-nm-08-0-002-criteres-microbiologiques-onssa',
      metaTitle: 'Norme NM 08.0.002 Critères Microbiologiques | FORMULAPRO',
      metaDescription: 'Tableau officiel des critères microbiologiques ONSSA applicables aux denrées alimentaires au Maroc.'
    },
    tags: ['ONSSA', 'NM 08.0.002', 'Microbiologie', 'Salmonella', 'Listeria', 'Sécurité alimentaire'],
    viewCount: 4210,
    downloadCount: 1450,
    saveCount: 820
  },

  // 8. SCHEDULED FORMULATION (SCHEDULED)
  {
    id: 'pub-form-03',
    code: 'FP-JUS-008',
    type: 'formulation',
    title: 'Nectar de mangue pasteurisé 35% purée enrichi en vitamine C',
    subtitle: 'Boisson fruitée à viscosité équilibrée et préservation des arômes volatils',
    sectorId: 'sec-3',
    sectorName: 'Boissons & jus',
    category: 'Nectars & Jus de fruits',
    subcategory: 'Nectars tropicaux',
    shortDescription: 'Formulation optimisée de nectar de mangue avec ratio sucre/acide équilibré (14° Bx, pH 3.70) et stabilisation colloïdale par CMC sodique.',
    fullDescription: 'Ce nectar industriel utilise une purée aseptique de mangue Alphonso dosée à 35% en poids, additionnée de gomme de carboxyméthylcellulose (CMC E466) pour éliminer le sédiment pulpeux. Le barème thermique continu en échangeur tubulaire assure la destruction des levures sans conférer de goût cuit.',
    coverImageUrl: 'https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=800&q=80',
    status: 'scheduled',
    accessLevel: 'essential',
    version: '1.0.0',
    maturity: 'industrial_validated',
    author: {
      id: 'auth-03',
      name: 'Ing. Rachid Tazi',
      email: 'r.tazi@food-process.ma',
      role: 'Consultant Procédés'
    },
    reviewer: {
      id: 'rev-01',
      name: 'Pr. M. Alami',
      title: 'Expert Validation',
      institution: 'IAV Hassan II'
    },
    publisher: {
      name: 'Équipe Publication FORMULAPRO®',
      date: '2026-03-12'
    },
    createdAt: '2026-02-20T10:00:00Z',
    updatedAt: '2026-03-12T14:00:00Z',
    submittedAt: '2026-03-05T09:00:00Z',
    reviewedAt: '2026-03-10T11:00:00Z',
    scheduledFor: '2026-04-01T08:00:00Z', // Scheduled publication date
    formulationData: {
      targetYieldBaseKg: 1000,
      properties: {
        brix: '14.0 ± 0.5° Bx',
        ph: '3.70 ± 0.10',
        viscosity: '180 cP',
        density: '1.055 kg/L',
        dluo: '12 mois',
        storageTemp: 'Ambiant sec'
      },
      ingredients: [
        { id: 'i-1', name: 'Purée de mangue aseptique 16° Bx (35%)', percentage: 35.0, functionalRole: 'Base fruit et goût', costPerKgDH: 18.00 },
        { id: 'i-2', name: 'Eau déminéralisée et adoucie', percentage: 56.45, functionalRole: 'Milieu de dilution', costPerKgDH: 0.05 },
        { id: 'i-3', name: 'Sirop de sucre simple 65° Bx', percentage: 8.20, functionalRole: 'Ajustement du Brix', costPerKgDH: 8.50 },
        { id: 'i-4', name: 'Acide citrique anhydre E330', percentage: 0.18, functionalRole: 'Ajustement du pH < 3.8', costPerKgDH: 14.00 },
        { id: 'i-5', name: 'Carboxyméthylcellulose sodique E466', percentage: 0.12, functionalRole: 'Stabilisation de la pulpe en suspension', costPerKgDH: 52.00 },
        { id: 'i-6', name: 'Acide L-ascorbique (Vitamine C E300)', percentage: 0.05, functionalRole: 'Antioxydant et allégation nutritionnelle', costPerKgDH: 85.00 }
      ],
      processSteps: [
        { stepNumber: 1, title: 'Décongélation et pré-mélange', duration: '15 min', temperature: '20°C', instructions: 'Mélanger la purée de mangue avec l\'eau adoucie.' },
        { stepNumber: 2, title: 'Pasteurisation flash tubulaire', duration: '30 sec', temperature: '95°C', instructions: 'Barème flash pour préserver les vitamines et arômes volatils.', ccpHaccpWarning: 'CCP : Température minimum 94.5°C' },
        { stepNumber: 3, title: 'Remplissage aseptique à chaud', duration: 'Continu', temperature: '88°C', instructions: 'Remplissage en bouteille verre avec capsulage sous vapeur.' }
      ],
      packaging: {
        type: 'Bouteille en verre blanc 1000 mL avec capsule Twist-Off à pastille de sécurité',
        shelfLife: '12 mois',
        storageConditions: 'Température ambiante'
      },
      regulatoryNotes: 'Codex Stan 247-2005 Nectars de fruits.',
      allergens: []
    },
    reviewComments: [
      {
        id: 'c-3',
        authorId: 'rev-01',
        authorName: 'Pr. M. Alami',
        authorRole: 'Expert Reviewer',
        createdAt: '2026-03-10T11:00:00Z',
        comment: 'Formulation validée pour mise en ligne. Publication programmée pour la campagne d\'été.',
        type: 'approval',
        resolved: true
      }
    ],
    revisions: [
      { version: '1.0.0', createdAt: '2026-03-12T14:00:00Z', author: 'Ing. Rachid Tazi', summary: 'Approuvé pour publication programmée.', status: 'scheduled' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: true,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: true,
      documentsAttached: true
    },
    completionScore: 100,
    attachedFiles: [
      { id: 'f-9', name: 'FT_Nectar_Mangue_v1.0.pdf', fileType: 'PDF', sizeFormatted: '1.2 MB', category: 'Fiche Technique', uploadedAt: '2026-03-12' }
    ],
    seo: {
      slug: 'nectar-mangue-pasteurise-35-puree',
      metaTitle: 'Nectar de Mangue Industriel 35% | FORMULAPRO',
      metaDescription: 'Procédé et recette industrielle de nectar de mangue avec barème thermique tubulaire flash.'
    },
    tags: ['Nectar', 'Mangue', 'Jus de fruits', 'Boissons', 'Vitamine C', 'Pasteurisation'],
    viewCount: 0,
    downloadCount: 0,
    saveCount: 0
  },

  // 9. DRAFT CONTENT (DRAFT)
  {
    id: 'pub-form-04',
    code: 'FP-PAN-003',
    type: 'formulation',
    title: 'Pain de mie brioché ultra-moelleux longue conservation (Sans huile de palme)',
    subtitle: 'Formulation boulangère industrielle avec complexe enzymatique anti-rassissement',
    sectorId: 'sec-5',
    sectorName: 'Boulangerie & viennoiserie',
    category: 'Pains spéciaux & mie',
    subcategory: 'Pains de mie',
    shortDescription: 'Formulation de pain de mie enrichi en beurre et levain liquide actif, garantissant une texture moelleuse sur 45 jours.',
    fullDescription: 'Projet de R&D visant à remplacer l\'huile de palme par de l\'huile de colza haute stabilité et du beurre pasteurisé, avec optimisation de l\'amylase maltogène pour freiner la rétrogradation de l\'amidon.',
    coverImageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    status: 'draft',
    accessLevel: 'pro',
    version: '0.9.0',
    maturity: 'theoretical',
    author: {
      id: 'auth-06',
      name: 'Mehdi Benali',
      email: 'm.benali@bakery-innov.ma',
      role: 'Formulateur Boulangerie Industrielle'
    },
    createdAt: '2026-03-12T14:30:00Z',
    updatedAt: '2026-03-14T09:15:00Z',
    formulationData: {
      targetYieldBaseKg: 100,
      properties: {
        ph: '5.20 ± 0.15',
        dluo: '45 jours',
        storageTemp: 'Ambiant sec'
      },
      ingredients: [
        { id: 'i-1', name: 'Farine de blé panifiable T55 W > 240', percentage: 56.5, functionalRole: 'Structure protéique gluten', costPerKgDH: 4.80, allergen: true },
        { id: 'i-2', name: 'Eau adoucie tempérée', percentage: 29.0, functionalRole: 'Hydratation de la pâte', costPerKgDH: 0.05 },
        { id: 'i-3', name: 'Sucre semoule fin', percentage: 5.5, functionalRole: 'Moelleux et caramélisation croûte', costPerKgDH: 7.20 },
        { id: 'i-4', name: 'Beurre laitier 82% MG', percentage: 4.0, functionalRole: 'Arôme noble et friabilité', costPerKgDH: 65.00, allergen: true },
        { id: 'i-5', name: 'Huile de colza désodorisée', percentage: 2.5, functionalRole: 'Phase lipidique liquide', costPerKgDH: 16.50 },
        { id: 'i-6', name: 'Levure fraîche pressée Saccharomyces cerevisiae', percentage: 2.0, functionalRole: 'Pousse et production de gaz', costPerKgDH: 12.00 },
        { id: 'i-7', name: 'Sel fin raffiné', percentage: 1.1, functionalRole: 'Saveur et tenue du réseau', costPerKgDH: 1.80 },
        { id: 'i-8', name: 'Complexe enzymatique amylase maltogène', percentage: 0.05, functionalRole: 'Anti-rassissement longue durée', costPerKgDH: 240.00 }
      ],
      processSteps: [
        { stepNumber: 1, title: 'Pétrissage spirale 2 vitesses', duration: '3 min lente + 8 min rapide', temperature: 'Pâte à 25-26°C', instructions: 'Développer un réseau de gluten soyeux et étirable.' }
      ],
      packaging: {
        type: 'Sachet polyéthylène thermo-scellé avec clip plastique réutilisable',
        shelfLife: '45 jours',
        storageConditions: 'Ambiant sec'
      },
      regulatoryNotes: 'Réglementation sur les additifs autorisés en panification.',
      allergens: ['Gluten (blé)', 'Lait et produits à base de lait']
    },
    reviewComments: [],
    revisions: [
      { version: '0.9.0', createdAt: '2026-03-12T14:30:00Z', author: 'Mehdi Benali', summary: 'Brouillon initial en cours de saisie des étapes thermiques.', status: 'draft' }
    ],
    qualityChecklist: {
      dataComplete: false,
      calculationsVerified: true,
      safetyHaccpChecked: false,
      regulationsReferenced: false,
      expertApproved: false,
      documentsAttached: false
    },
    completionScore: 65,
    attachedFiles: [],
    seo: {
      slug: 'pain-de-mie-brioche-ultra-moelleux-sans-palme',
      metaTitle: 'Pain de Mie Brioché Longue Conservation | FORMULAPRO',
      metaDescription: 'Formulation boulangère sans huile de palme avec complexe enzymatique anti-rassissement.'
    },
    tags: ['Boulangerie', 'Pain de mie', 'Brioche', 'Sans huile de palme', 'Anti-rassissement'],
    viewCount: 0,
    downloadCount: 0,
    saveCount: 0
  },

  // 10. CHANGES REQUESTED (CHANGES REQUESTED)
  {
    id: 'pub-form-05',
    code: 'FP-BOI-012',
    type: 'formulation',
    title: 'Boisson isotonique pour sportifs goût agrumes (Sodium & Magnésium)',
    subtitle: 'Formulation osmolalité contrôlée 290 mOsm/kg pour hydratation rapide',
    sectorId: 'sec-3',
    sectorName: 'Boissons & jus',
    category: 'Boissons fonctionnelles',
    subcategory: 'Boissons pour sportifs',
    shortDescription: 'Boisson d\'effort isotonique formulée selon les recommandations EFSA avec ratio glucides glucose/fructose 2:1.',
    fullDescription: 'Cette formulation fournit 60 g/L de glucides à assimilation rapide (maltodextrine DE 19 et fructose) avec rééquilibrage électrolytique (chlorure de sodium, citrate de potassium et lactate de magnésium).',
    coverImageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    status: 'changes_requested',
    accessLevel: 'pro',
    version: '1.0.1',
    maturity: 'pilot_tested',
    author: {
      id: 'auth-03',
      name: 'Ing. Rachid Tazi',
      email: 'r.tazi@food-process.ma',
      role: 'Consultant R&D'
    },
    reviewer: {
      id: 'rev-01',
      name: 'Pr. M. Alami',
      title: 'Expert Validation',
      institution: 'IAV Hassan II'
    },
    createdAt: '2026-02-14T11:00:00Z',
    updatedAt: '2026-03-08T17:00:00Z',
    submittedAt: '2026-03-01T10:00:00Z',
    reviewedAt: '2026-03-08T17:00:00Z',
    formulationData: {
      targetYieldBaseKg: 1000,
      properties: {
        brix: '6.5° Bx',
        ph: '3.60 ± 0.10',
        dluo: '18 mois',
        storageTemp: 'Ambiant sec'
      },
      ingredients: [
        { id: 'i-1', name: 'Eau déminéralisée alimentaire', percentage: 93.35, functionalRole: 'Hydratation', costPerKgDH: 0.05 },
        { id: 'i-2', name: 'Maltodextrine DE 19', percentage: 4.0, functionalRole: 'Glucides à faible osmolarité', costPerKgDH: 14.00 },
        { id: 'i-3', name: 'Fructose cristallisé pur', percentage: 2.0, functionalRole: 'Transporteur GLUT5 intestinal', costPerKgDH: 22.00 },
        { id: 'i-4', name: 'Chlorure de sodium fin', percentage: 0.15, functionalRole: 'Électrolyte sodium 600 mg/L', costPerKgDH: 1.80 },
        { id: 'i-5', name: 'Acide citrique anhydre', percentage: 0.25, functionalRole: 'Acidification et sapidité', costPerKgDH: 14.00 },
        { id: 'i-6', name: 'Citrate tripotassique', percentage: 0.12, functionalRole: 'Apport en potassium', costPerKgDH: 28.00 },
        { id: 'i-7', name: 'Lactate de magnésium', percentage: 0.08, functionalRole: 'Anti-crampes musculaires', costPerKgDH: 48.00 },
        { id: 'i-8', name: 'Arôme naturel pamplemousse-citron', percentage: 0.05, functionalRole: 'Arôme frais', costPerKgDH: 180.00 }
      ],
      processSteps: [
        { stepNumber: 1, title: 'Dissolution et contrôle de l\'osmolarité', duration: '20 min', temperature: '20°C', instructions: 'Vérification de l\'osmolalité au cryoscope (cible 280-300 mOsm/kg).' }
      ],
      packaging: {
        type: 'Bouteille PET ergonomique 500 mL avec bouchon sport hermétique',
        shelfLife: '18 mois',
        storageConditions: 'Ambiant sec'
      },
      regulatoryNotes: 'Règlement CE 1924/2006 sur les allégations relatives aux solutions pour sportifs.',
      allergens: []
    },
    reviewComments: [
      {
        id: 'c-4',
        authorId: 'rev-01',
        authorName: 'Pr. M. Alami',
        authorRole: 'Expert Reviewer',
        createdAt: '2026-03-08T17:00:00Z',
        comment: 'Corrections requises : Le calcul de l\'osmolalité théorique donne 312 mOsm/kg, ce qui dépasse la limite haute isotonique (300 mOsm/kg). Veuillez réduire légèrement la maltodextrine à 3.8% ou ajuster le sel.',
        type: 'correction',
        resolved: false
      }
    ],
    revisions: [
      { version: '1.0.0', createdAt: '2026-02-14T11:00:00Z', author: 'Ing. Rachid Tazi', summary: 'Soumission originale.', status: 'in_review' },
      { version: '1.0.1', createdAt: '2026-03-08T17:00:00Z', author: 'Pr. M. Alami', summary: 'Avis émis : corrections demandées sur l\'osmolarité.', status: 'changes_requested' }
    ],
    qualityChecklist: {
      dataComplete: true,
      calculationsVerified: false,
      safetyHaccpChecked: true,
      regulationsReferenced: true,
      expertApproved: false,
      documentsAttached: true
    },
    completionScore: 84,
    attachedFiles: [
      { id: 'f-10', name: 'Rapport_Osmolarite_Cryoscopie.pdf', fileType: 'PDF', sizeFormatted: '790 KB', category: 'Protocole', uploadedAt: '2026-03-01' }
    ],
    seo: {
      slug: 'boisson-isotonique-sport-sodium-magnesium',
      metaTitle: 'Boisson Isotonique Sport | FORMULAPRO',
      metaDescription: 'Formulation de boisson d\'effort isotonique à 290 mOsm/kg selon les normes EFSA.'
    },
    tags: ['Boisson sport', 'Isotonique', 'Osmolarité', 'Électrolytes', 'Réglementation'],
    viewCount: 890,
    downloadCount: 160,
    saveCount: 110
  }
];

export const INITIAL_AUDIT_ENTRIES: PublishingAuditEntry[] = [
  {
    id: 'aud-01',
    timestamp: '2026-03-14T08:15:22Z',
    action: 'CREATE',
    contentId: 'pub-form-04',
    contentCode: 'FP-PAN-003',
    contentTitle: 'Pain de mie brioché ultra-moelleux longue conservation',
    contentType: 'formulation',
    userName: 'Mehdi Benali',
    userRole: 'Formulateur Boulangerie',
    details: 'Création du brouillon de formulation avec 8 ingrédients et matrice sans huile de palme.'
  },
  {
    id: 'aud-02',
    timestamp: '2026-03-12T14:00:10Z',
    action: 'SCHEDULE',
    contentId: 'pub-form-03',
    contentCode: 'FP-JUS-008',
    contentTitle: 'Nectar de mangue pasteurisé 35% purée',
    contentType: 'formulation',
    userName: 'Équipe Publication',
    userRole: 'Publisher',
    details: 'Programmation de la publication officielle pour le 01/04/2026 à 08:00 UTC.'
  },
  {
    id: 'aud-03',
    timestamp: '2026-03-08T17:00:45Z',
    action: 'REVIEW_COMMENT',
    contentId: 'pub-form-05',
    contentCode: 'FP-BOI-012',
    contentTitle: 'Boisson isotonique pour sportifs goût agrumes',
    contentType: 'formulation',
    userName: 'Pr. M. Alami',
    userRole: 'Expert Reviewer',
    details: 'Demande de modifications : recalcul de l\'osmolalité théorique (> 300 mOsm/kg).'
  },
  {
    id: 'aud-04',
    timestamp: '2026-02-18T14:30:00Z',
    action: 'PUBLISH',
    contentId: 'pub-form-01',
    contentCode: 'FP-SAU-001',
    contentTitle: 'Mayonnaise industrielle stable 70% MG',
    contentType: 'formulation',
    userName: 'Admin FORMULAPRO®',
    userRole: 'Administrator',
    details: 'Publication de la version 1.2.0 certifiée et déblocage au niveau d\'accès Essentiel.'
  },
  {
    id: 'aud-05',
    timestamp: '2026-02-05T10:00:00Z',
    action: 'PUBLISH',
    contentId: 'pub-proc-01',
    contentCode: 'FP-PRC-CIP-01',
    contentTitle: 'Procédure Opérationnelle NEP / CIP automatisée 5 phases',
    contentType: 'procedure',
    userName: 'Admin FORMULAPRO®',
    userRole: 'Administrator',
    details: 'Publication de la procédure standardisée conforme IFS Food v8.'
  }
];
