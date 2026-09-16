import { Formulation } from '../types';

export const INITIAL_FORMULATIONS: Formulation[] = [
  {
    id: 'form-lait-yaourt-nature',
    code: 'FP-LAI-002',
    title: 'Yaourt nature',
    sectorId: 'sec-2',
    sectorName: 'Produits laitiers',
    category: 'Produit laitier',
    subcategory: 'Yaourt brassé',
    description: 'Formulation de yaourt nature onctueux, élaborée à partir de lait pasteurisé et de ferments lactiques sélectionnés. Cette recette offre une texture crémeuse, une bonne stabilité et un profil aromatique neutre, idéale pour de multiples applications (nature, aux fruits, desserts...).',
    objective: 'Obtenir une texture crémeuse, lisse et homogène avec un gel ferme sans synérèse d\'eau pendant 21 jours à +4°C, un pH stabilisé entre 4.4 et 4.6 et une saveur lactique fraîche.',
    targetYieldBaseKg: 1080,
    imageUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=800&q=80',
    properties: {
      ph: '4,4 – 4,6',
      viscosity: '800 – 1 200 cP',
      dryMatter: '12 – 14 %',
      fatContent: '3,5 % ± 0,5 %',
      density: '1.036 kg/L',
      dluo: '21 jours (2 - 6°C)',
      storageTemp: '2 - 6°C (Chaîne du froid stricte)'
    },
    ingredients: [
      { 
        id: 'ing-yn-1', 
        name: 'Lait entier pasteurisé', 
        code: 'MP-LAI-001',
        percentage: 92.50, 
        quantityKg: 1000.00,
        unit: 'kg',
        functionalRole: 'Base lactée fluide, matière grasse native et protéines', 
        minRange: 90.0, 
        maxRange: 94.0, 
        costPerKgDH: 4.80,
        isAllergen: true,
        allergenName: 'Lait'
      },
      { 
        id: 'ing-yn-2', 
        name: 'Ferments lactiques (S. thermophilus / L. bulgaricus)', 
        code: 'FER-LAI-012',
        percentage: 2.31, 
        quantityKg: 25.00,
        unit: 'kg',
        functionalRole: 'Souches thermophiles d\'acidification et développement d\'arômes', 
        minRange: 2.0, 
        maxRange: 2.8, 
        costPerKgDH: 180.00 
      },
      { 
        id: 'ing-yn-3', 
        name: 'Lait en poudre', 
        code: 'MP-LAI-004',
        percentage: 1.85, 
        quantityKg: 20.00,
        unit: 'kg',
        functionalRole: 'Enrichissement de l\'extrait sec dégraissé (ESD) et fermeté du gel', 
        minRange: 1.5, 
        maxRange: 2.5, 
        costPerKgDH: 28.00,
        isAllergen: true,
        allergenName: 'Lait'
      },
      { 
        id: 'ing-yn-4', 
        name: 'Sucre', 
        code: 'MP-SUC-001',
        percentage: 2.78, 
        quantityKg: 30.00,
        unit: 'kg',
        functionalRole: 'Adoucissement de l\'acidité perçue et profil sensoriel rond', 
        minRange: 2.0, 
        maxRange: 3.5, 
        costPerKgDH: 7.20 
      },
      { 
        id: 'ing-yn-5', 
        name: 'Arôme naturel (facultatif)', 
        code: 'ARO-NAT-008',
        percentage: 0.46, 
        quantityKg: 5.00,
        unit: 'kg',
        functionalRole: 'Note aromatique fraîche subtile de crème fraîche', 
        minRange: 0.0, 
        maxRange: 0.6, 
        costPerKgDH: 95.00 
      }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Réception et préparation du lait',
        duration: '30 min',
        temperature: '4°C',
        equipment: 'Cuve de réception inox & filtre dégrilleur',
        instructions: 'Contrôle qualité (acidité Dornic, densité, absence d\'antibiotiques), filtration mécanique et standardisation en matière grasse (3.5% MG).',
        imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80'
      },
      {
        stepNumber: 2,
        title: 'Pasteurisation',
        duration: '15 min',
        temperature: '85°C',
        equipment: 'Cuve de pasteurisation / Échangeur à plaques',
        instructions: 'Traitement thermique continu à 85°C pendant 15 minutes pour élimination des micro-organismes pathogènes et dénaturation ménagée des protéines du lactosérum.',
        ccpHaccpWarning: 'CCP 1 : Barème thermique strict 85°C pendant 15 min. Destruction de la flore pathogène et activation des caséines.',
        imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80'
      },
      {
        stepNumber: 3,
        title: 'Refroidissement',
        duration: '30 min',
        temperature: '42°C',
        equipment: 'Échangeur de refroidissement multitubulaire',
        instructions: 'Abaissement contrôlé de la température de 85°C à 42°C pour atteindre la plage d\'activité optimale des souches thermophiles.',
        imageUrl: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=400&q=80'
      },
      {
        stepNumber: 4,
        title: 'Ensemencement',
        duration: '5 min',
        temperature: '42°C',
        equipment: 'Cuve de fermentation avec injecteur aseptique',
        instructions: 'Ajout stérile des ferments lactiques lyophilisés ou concentrés (Streptococcus thermophilus et Lactobacillus bulgaricus). Agitation modérée pendant 5 min.',
        imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80'
      },
      {
        stepNumber: 5,
        title: 'Fermentation',
        duration: '4 – 6 h',
        temperature: '42°C',
        equipment: 'Chambre chaude régulée ou cuve calorifugée',
        instructions: 'Maintien isotherme à 42°C jusqu\'à acidification lactique et obtention du pH cible de 4.5. Coagulation ménagée sans perturbation mécanique.',
        ccpHaccpWarning: 'CCP 2 : Suivi cinétique du pH. Arrêt immédiat par refroidissement dès atteinte du seuil pH 4.50.',
        imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=400&q=80'
      },
      {
        stepNumber: 6,
        title: 'Refroidissement et conditionnement',
        duration: '20 min',
        temperature: '4°C',
        equipment: 'Conditionneuse automatique & operculeuse aseptique',
        instructions: 'Brassage doux pour lisser le gel, passage dans l\'échangeur de refroidissement flash à 4°C pour stopper la fermentation, puis dosage et scellage hermétique.',
        imageUrl: 'https://images.unsplash.com/photo-1574484284002-952d92456975?auto=format&fit=crop&w=400&q=80'
      }
    ],
    qualityCriteria: [
      { name: 'Microbiologie', target: 'Conforme aux normes', method: 'Norme NM 08.4.004 / ISO 6611', status: 'conforme' },
      { name: 'Aspect', target: 'Lisse et homogène', method: 'Évaluation visuelle normalisée', status: 'conforme' },
      { name: 'Goût & odeur', target: 'Caractéristique, sans défaut', method: 'Test hédonique sensoriel 9 points', status: 'conforme' },
      { name: 'Teneur en matière grasse', target: '3,5 % ± 0,5 %', method: 'Méthode butyrométrique Gerber', status: 'conforme' }
    ],
    haccpPoints: [
      'Pasteurisation du lait (85°C - 15 min)',
      'Refroidissement rapide (4°C)',
      'Hygiène de la chaîne de production',
      'Contrôle du pH final'
    ],
    recommendedEquipment: [
      { name: 'Cuve de pasteurisation', function: 'Traitement thermique et maintien' },
      { name: 'Homogénéisateur', function: 'Micronisation des globules gras', optional: true },
      { name: 'Cuve de fermentation', function: 'Incubation isotherme 42°C' },
      { name: 'Conditionneuse', function: 'Dosage en pots et operculage aseptique' }
    ],
    allergensList: ['Lait et produits laitiers'],
    associatedDocuments: [
      { id: 'doc-yn-1', title: 'Guide de fabrication Yaourt nature', category: 'Guide', format: 'PDF', size: '2,4 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1563227812-0ea4c22e6cc8?auto=format&fit=crop&w=400&q=80' },
      { id: 'doc-yn-2', title: 'Fiche technique Ferments lactiques', category: 'Technique', format: 'PDF', size: '1,8 Mo', isPremium: false, thumbnailUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=400&q=80' },
      { id: 'doc-yn-3', title: 'Guide HACCP Produits laitiers', category: 'Qualité', format: 'PDF', size: '1,2 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=400&q=80' },
      { id: 'doc-yn-4', title: 'Fiche ingrédient Lait entier pasteurisé', category: 'Produit', format: 'PDF', size: '860 Ko', isPremium: false, thumbnailUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=400&q=80' },
      { id: 'doc-yn-5', title: 'Formulation similaire Yaourt aux fruits', category: 'Technique', format: 'PDF', size: '2,1 Mo', isPremium: true, thumbnailUrl: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=400&q=80' }
    ],
    versionHistory: [
      { version: '2.1', date: '12 fév. 2026', author: 'Dr. A. Benali', validator: 'Comité Scientifique R&D', changes: 'Optimisation de la teneur en extrait sec et profil aromatique des ferments thermophiles.', status: 'publié' },
      { version: '2.0', date: '18 nov. 2025', author: 'Dr. A. Benali', validator: 'QualiFood Lab', changes: 'Intégration du lait en poudre 1.85% pour renforcer le réseau caséique.', status: 'archivé' },
      { version: '1.0', date: '04 mai 2025', author: 'Ing. M. Tazi', validator: 'Dr. K. Benjelloun', changes: 'Création initiale de la formule de base yaourt brassé.', status: 'archivé' }
    ],
    packaging: {
      type: 'Pots thermoformés en polypropylène (PP) ou polystyrène (PS) avec opercule aluminium thermoscellé',
      atmosphere: 'Conditionnement sous flux laminaire d\'air stérile (Classe 100)',
      shelfLife: '21 jours',
      storageConditions: 'Conserver en chambre froide entre +2°C et +6°C.'
    },
    regulatoryNotes: 'Conforme aux normes NM 08.4.004 relatives aux laits fermentés et aux critères du Codex Alimentarius (CXS 243-2003). Teneur en flore lactique vivante supérieure à 10^7 UFC/g à la date de péremption.',
    requiredPlan: 'pro',
    validationStatus: 'expert_validated',
    maturityLevel: 'Niveau A (Référence industrielle)',
    author: 'Dr. A. Benali',
    expertValidator: 'Comité Scientifique FORMULAPRO & AgroFood Institute',
    expertRegistrationNumber: 'AG-842-R&D',
    revisionDate: '12 fév. 2026',
    version: '2.1',
    level: 'Professionnel',
    estimatedPrepTime: '6 heures',
    tags: ['Yaourt', 'Laitier', 'Ferments lactiques', 'Brassé', 'Pasteurisé']
  },
  {
    id: 'form-sau-01',
    code: 'FP-SAU-001',
    title: 'Mayonnaise industrielle stable 70% MG (Procédé sous vide)',
    sectorId: 'sec-1',
    sectorName: 'Sauces & condiments',
    category: 'Sauces émulsionnées froides',
    subcategory: 'Mayonnaises & sauces blanches',
    description: 'Émulsion huile-dans-eau (H/E) hautement stable à 70% de matière grasse, développée pour des lignes de production sous vide continu avec cisaillement élevé.',
    objective: 'Obtenir une texture crémeuse ferme (consistance Bostwick 4.5 cm / 30s), brillante, résistante à la synérèse sur 12 mois à température ambiante (18-25°C).',
    targetYieldBaseKg: 1000,
    properties: {
      brix: '14.2° Bx',
      ph: '3.85 ± 0.15',
      viscosity: '42 000 cP (Brookfield Helipath, T-E, 10 rpm)',
      density: '0.945 kg/L',
      dryMatter: '74.5%',
      dluo: '12 mois',
      storageTemp: '15 - 25°C (Ambiant sec)'
    },
    ingredients: [
      { id: 'ing-1', name: 'Huile de tournesol raffinée alimentaire', percentage: 70.0, functionalRole: 'Phase dispersée lipidique, onctuosité et corps', minRange: 68.0, maxRange: 72.0, costPerKgDH: 14.50 },
      { id: 'ing-2', name: 'Eau adoucie et déminéralisée', percentage: 17.15, functionalRole: 'Phase continue aqueuse', minRange: 16.0, maxRange: 19.0, costPerKgDH: 0.05 },
      { id: 'ing-3', name: 'Jaune d\'œuf pasteurisé liquide salé (8% sel)', percentage: 5.50, functionalRole: 'Agent émulsifiant biologique principal (Lécithines)', minRange: 5.0, maxRange: 6.5, costPerKgDH: 32.00 },
      { id: 'ing-4', name: 'Vinaigre d\'alcool blanc déminéralisé 10°', percentage: 3.20, functionalRole: 'Acidifiant antimicrobien, abaissement du pH < 4.0', minRange: 3.0, maxRange: 3.5, costPerKgDH: 4.80 },
      { id: 'ing-5', name: 'Sucre cristallisé raffiné', percentage: 1.80, functionalRole: 'Équilibre gustatif et abaissement aw', minRange: 1.5, maxRange: 2.2, costPerKgDH: 7.20 },
      { id: 'ing-6', name: 'Chlorure de sodium (Sel fin raffiné)', percentage: 1.10, functionalRole: 'Sapidité et synergie émulsifiante', minRange: 1.0, maxRange: 1.3, costPerKgDH: 1.80 },
      { id: 'ing-7', name: 'Moutarde de Dijon concentrée', percentage: 0.80, functionalRole: 'Arôme traditionnel et co-émulsifiant naturel', minRange: 0.5, maxRange: 1.2, costPerKgDH: 16.00 },
      { id: 'ing-8', name: 'Gomme de xanthane 200 mesh (E415)', percentage: 0.25, functionalRole: 'Stabilisant hydrocolloïde du réseau aqueux, anti-synérèse', minRange: 0.2, maxRange: 0.35, costPerKgDH: 68.00 },
      { id: 'ing-9', name: 'Jus de citron concentré clarifié 45° Bx', percentage: 0.15, functionalRole: 'Fraîcheur aromatique et note d\'acidité noble', minRange: 0.1, maxRange: 0.25, costPerKgDH: 28.00 },
      { id: 'ing-10', name: 'EDTA de calcium disodique (E385)', percentage: 0.05, functionalRole: 'Séquestrant chélatant des métaux, protection anti-rancissement', minRange: 0.04, maxRange: 0.075, costPerKgDH: 120.00 }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Hydratation de la phase aqueuse et des hydrocolloïdes',
        duration: '10 min',
        temperature: '18 - 22°C',
        speedOrShear: 'Agitation modérée 1 500 tr/min sous vide partiel (-0.3 bar)',
        equipment: 'Cuve de pré-mélange inox 316L avec agitateur à ancre et défloculeuse',
        instructions: 'Introduire l\'eau déminéralisée. Pré-mélanger la gomme de xanthane avec le sucre (ratio 1:5) pour éviter les grumeaux. Verser en pluie sous forte turbulence. Laisser hydrater 10 minutes jusqu\'à dissolution complète.'
      },
      {
        stepNumber: 2,
        title: 'Incorporation des émulsifiants et aromates',
        duration: '5 min',
        temperature: '18 - 20°C',
        speedOrShear: '2 000 tr/min',
        equipment: 'Mélangeur sous vide',
        instructions: 'Ajouter le jaune d\'œuf liquide, le sel et la moutarde. Homogénéiser pendant 3 à 5 minutes pour libérer les lécithines et stabiliser le complexe protéique.'
      },
      {
        stepNumber: 3,
        title: 'Émulsification continue sous vide poussé (Cœur du procédé)',
        duration: '15 min',
        temperature: '20 - 24°C (Surveillance échauffement)',
        speedOrShear: 'Rotor-Stator 3 200 tr/min, vide -0.85 bar',
        equipment: 'Émulsionneur industriel type FrymaKoruma ou Stephan',
        instructions: 'Démarrer l\'injection continue de l\'huile de tournesol en filet continu directement dans la zone de fort cisaillement du rotor-stator. Maintenir le vide à -0.85 bar pour désaérer complètement l\'émulsion et éviter toute bulle d\'air génératrice d\'oxydation.',
        ccpHaccpWarning: 'CCP 1 : Contrôle du dégazage sous vide. Une présence d\'air résiduel réduit drastiquement la DLUO par oxydation des triglycérides insaturés.'
      },
      {
        stepNumber: 4,
        title: 'Acidification finale et stabilisation du pH',
        duration: '4 min',
        temperature: '22 - 25°C',
        speedOrShear: 'Cisaillement réduit 1 200 tr/min sous vide',
        equipment: 'Cuve émulsionneur',
        instructions: 'Injecter le vinaigre blanc, le jus de citron et la solution d\'EDTA préalablement dissoute. Mélanger doucement sans casser les gouttelettes d\'huile.',
        ccpHaccpWarning: 'CCP 2 (Critique) : Vérification immédiate du pH. Il doit être strictement inférieur à 4.0 (cible 3.85) pour inhiber Salmonella spp. et Listeria monocytogenes.'
      },
      {
        stepNumber: 5,
        title: 'Contrôle qualité en ligne et conditionnement',
        duration: 'En continu',
        temperature: 'Ambiante 20°C',
        equipment: 'Ligne de remplissage volumétrique aseptique ou semi-automatique',
        instructions: 'Prélèvement d\'échantillon pour contrôle rhéologique (viscosité Brookfield et test de centrifugation 3 000 rpm pendant 15 min). Conditionnement sous atmosphère inerte (injection azote liquide avant capsulage).'
      }
    ],
    packaging: {
      type: 'Bocaux en verre avec capsule Twist-Off ou flacons souples PET multicouche Top-Down',
      atmosphere: 'Injection d\'azote gazeux au capsulage (teneur O2 résiduel < 1%)',
      shelfLife: '12 mois',
      storageConditions: 'Température ambiante (15-25°C) à l\'abri de la lumière directe.'
    },
    regulatoryNotes: 'Conforme à la norme marocaine NM 08.0.015 (Condiments et sauces) et Codex Stan 168-1989. Teneur minimale en matière grasse 70% pour la dénomination légale "Mayonnaise".',
    requiredPlan: 'essential',
    validationStatus: 'expert_validated',
    author: 'Dr. K. Benjelloun (Ingénieur Agro-Alimentaire R&D)',
    expertValidator: 'Comité Scientifique FORMULAPRO & Laboratoire QualiFood',
    revisionDate: '2026-03-10',
    version: '2.4.1',
    level: 'Professionnel',
    estimatedPrepTime: '45 minutes par batch',
    tags: ['Mayonnaise', 'Émulsion', 'Sous vide', 'Condiment', 'Longue conservation']
  },
  {
    id: 'form-sau-02',
    code: 'FP-SAU-002',
    title: 'Ketchup gastronomique premium 32° Brix (Formule Clean Label)',
    sectorId: 'sec-1',
    sectorName: 'Sauces & condiments',
    category: 'Sauces tomatées',
    subcategory: 'Ketchups & dips',
    description: 'Sauce tomate assaisonnée de haute viscosité, formulée sans conservateurs artificiels ni amidons chimiques modifiés, valorisant la pectine naturelle de la tomate concentrée.',
    objective: 'Développer un ketchup dense et nappant (Bostwick < 3.0 cm), couleur rouge rubis brillante, sans synérèse d\'eau après 6 mois.',
    targetYieldBaseKg: 1000,
    properties: {
      brix: '32.0° Bx ± 0.5',
      ph: '3.60 ± 0.10',
      viscosity: '18 000 cP',
      density: '1.150 kg/L',
      dryMatter: '34.0%',
      dluo: '18 mois',
      storageTemp: 'Ambiant sec'
    },
    ingredients: [
      { id: 'ing-201', name: 'Double concentré de tomate (DCT 28/30° Brix)', percentage: 38.0, functionalRole: 'Matière première de base, extrait sec soluble et lycopène', minRange: 35.0, maxRange: 42.0, costPerKgDH: 11.50 },
      { id: 'ing-202', name: 'Eau osmosée', percentage: 28.5, functionalRole: 'Solvant et ajustement de fluidité', minRange: 26.0, maxRange: 31.0, costPerKgDH: 0.05 },
      { id: 'ing-203', name: 'Sucre de canne ou saccharose raffiné', percentage: 21.0, functionalRole: 'Douceur, conservation et élévation du degré Brix', minRange: 19.0, maxRange: 23.0, costPerKgDH: 7.20 },
      { id: 'ing-204', name: 'Vinaigre de cidre et vinaigre d\'alcool 10° (50/50)', percentage: 8.5, functionalRole: 'Profil acétique doux et abaissement du pH', minRange: 7.5, maxRange: 9.5, costPerKgDH: 6.20 },
      { id: 'ing-205', name: 'Sel fin de mer iodé', percentage: 2.2, functionalRole: 'Sapidité et exhausteur naturel', minRange: 2.0, maxRange: 2.5, costPerKgDH: 1.50 },
      { id: 'ing-206', name: 'Mélange d\'extraits naturels d\'épices (oignon, ail, clou de girofle, cannelle, piment)', percentage: 1.2, functionalRole: 'Bouquet aromatique caractéristique sans points noirs', minRange: 0.8, maxRange: 1.5, costPerKgDH: 85.00 },
      { id: 'ing-207', name: 'Fibre d\'agrumes purifiée (Clean Label)', percentage: 0.6, functionalRole: 'Rétention d\'eau et synergie texturante naturelle', minRange: 0.4, maxRange: 0.8, costPerKgDH: 95.00 }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Dissolution et pré-dispersion des fibres d\'agrumes',
        duration: '12 min',
        temperature: '45 - 50°C',
        equipment: 'Cuve de cuisson inox à double enveloppe vapeur',
        instructions: 'Mélanger la fibre d\'agrumes à sec avec 10% du sucre. Disperser dans l\'eau tiède à 50°C sous fort cisaillement pendant 10 minutes.'
      },
      {
        stepNumber: 2,
        title: 'Mélange du concentré de tomate et des sucres',
        duration: '15 min',
        temperature: '65 - 75°C',
        equipment: 'Cuve de cuisson sous agitation lente raclante',
        instructions: 'Incorporer le DCT 28/30 et le restant de sucre. Monter progressivement en température. Vérifier la fluidification du mélange.'
      },
      {
        stepNumber: 3,
        title: 'Pasteurisation thermique et désaération',
        duration: '8 min',
        temperature: '88 - 92°C',
        equipment: 'Pasteurisateur ou cuve de cuisson chauffante',
        instructions: 'Chauffer à 90°C et maintenir pendant 3 minutes pour assurer l\'inactivation des pectinases endogènes et la stérilisation commerciale.',
        ccpHaccpWarning: 'CCP 1 : Barème thermique minimal 88°C / 2 minutes pour élimination de la flore pathogène et levures thermotolérantes.'
      },
      {
        stepNumber: 4,
        title: 'Acidification et aromatisation finale',
        duration: '5 min',
        temperature: '85°C',
        equipment: 'Cuve de mélange',
        instructions: 'Ajouter les vinaigres et les extraits d\'épices liquides au dernier moment pour préserver la volatilité aromatique.'
      },
      {
        stepNumber: 5,
        title: 'Conditionnement à chaud (Hot Fill)',
        duration: 'Continu',
        temperature: '82 - 85°C',
        equipment: 'Remplisseuse à chaud et retourneur de bouteilles',
        instructions: 'Remplir les flacons ou bouteilles à chaud (T > 82°C). Capsulage immédiat suivi d\'une inversion de bouteille 20 secondes pour pasteuriser la capsule, puis passage en tunnel de refroidissement rapide.'
      }
    ],
    packaging: {
      type: 'Flacons Squeeze Top-Down avec valve silicone anti-goutte ou bouteilles verre',
      shelfLife: '18 mois',
      storageConditions: 'Température ambiante avant ouverture, réfrigération conseillée après ouverture.'
    },
    regulatoryNotes: 'Conforme au Codex Stan 57-1981 pour les sauces à base de tomate. Teneur en extrait sec supérieure à 29%.',
    requiredPlan: 'free',
    validationStatus: 'reference',
    author: 'Équipe R&D FORMULAPRO',
    expertValidator: 'Dr. Y. Amrani',
    revisionDate: '2026-02-18',
    version: '3.1.0',
    level: 'Intermédiaire',
    estimatedPrepTime: '60 minutes par batch',
    tags: ['Ketchup', 'Tomate', 'Clean Label', 'Hot Fill', 'Brix 32']
  },
  {
    id: 'form-lait-01',
    code: 'FP-LAI-001',
    title: 'Lait fermenté traditionnel type Lben pasteurisé enrichi',
    sectorId: 'sec-2',
    sectorName: 'Produits laitiers',
    category: 'Laits fermentés',
    subcategory: 'Lben & Raïb',
    description: 'Lait fermenté onctueux traditionnel maghrébin standardisé à 1.5% de matière grasse, à fermentation dirigée par souches mésophiles sélectionnées (Lactococcus lactis).',
    objective: 'Offrir une saveur fraîche acidulée caractéristique et une texture nappante sans synérèse de sérum après 21 jours de conservation.',
    targetYieldBaseKg: 1000,
    properties: {
      ph: '4.45 ± 0.05',
      viscosity: '1 200 cP',
      density: '1.032 kg/L',
      dryMatter: '10.8%',
      dluo: '28 jours à 4°C',
      storageTemp: '2 - 6°C (Chaîne du froid)'
    },
    ingredients: [
      { id: 'ing-301', name: 'Lait de vache entier standardisé à 1.5% MG', percentage: 97.4, functionalRole: 'Base lactée fluide et protéines natives', minRange: 96.0, maxRange: 98.0, costPerKgDH: 4.80 },
      { id: 'ing-302', name: 'Poudre de lait écrémé spray 0% MG', percentage: 2.0, functionalRole: 'Enrichissement en extrait sec dégraissé (ESD > 9.5%) et tenue du gel', minRange: 1.5, maxRange: 2.8, costPerKgDH: 28.00 },
      { id: 'ing-303', name: 'Sel fin pur alimentaire', percentage: 0.55, functionalRole: 'Sapidité authentique du Lben marocain', minRange: 0.4, maxRange: 0.7, costPerKgDH: 1.50 },
      { id: 'ing-304', name: 'Ferments lactiques mésophiles lyophilisés DVS (Lactococcus lactis subsp. lactis & cremoris)', percentage: 0.05, functionalRole: 'Acidification lactique et arômes diacétyle', minRange: 0.03, maxRange: 0.08, costPerKgDH: 350.00 }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Standardisation et réhydratation de la poudre',
        duration: '20 min',
        temperature: '40 - 45°C',
        equipment: 'Cuve de préparation avec turbo-mélangeur poudre-liquide',
        instructions: 'Mélanger le lait cru écrémé et la crème pour obtenir 1.5% MG. Réhydrater la poudre de lait sous agitation vigoureuse.'
      },
      {
        stepNumber: 2,
        title: 'Homogénéisation haute pression et pasteurisation poussée',
        duration: '5 min',
        temperature: '92 - 95°C / 5 minutes',
        equipment: 'Homogénéisateur 2 étages (180 bar / 40 bar) + Pasteurisateur tubulaire',
        instructions: 'Homogénéiser à 180 bars pour microniser les globules gras. Pasteuriser à 92°C pendant 5 minutes pour dénaturer les protéines sériques (bêta-lactoglobulines) et piéger l\'eau.',
        ccpHaccpWarning: 'CCP 1 : Traitement thermique 92°C / 5 min obligatoire pour assurer la fixation de l\'eau sur les caséines et la destruction des germes d\'altération.'
      },
      {
        stepNumber: 3,
        title: 'Inoculation des ferments et incubation',
        duration: '12 - 16 heures',
        temperature: '22 - 24°C',
        equipment: 'Cuve de maturation fermée calorifugée',
        instructions: 'Refroidir le lait à 23°C. Ensemencer avec les ferments DVS mésophiles. Laisser fermenter au repos absolu jusqu\'à l\'obtention d\'un pH cible de 4.50.'
      },
      {
        stepNumber: 4,
        title: 'Décaillage, brassage doux et refroidissement en ligne',
        duration: '30 min',
        temperature: 'Refroidissement rapide à 10°C puis 4°C',
        equipment: 'Échangeur à plaques de refroidissement',
        instructions: 'Brasser doucement à vitesse lente pour lisser le coagulum sans introduire d\'air. Passer immédiatement au refroidisseur à plaques.'
      }
    ],
    packaging: {
      type: 'Bouteilles PEHD multicouche operculées alu ou cartons Pure-Pak',
      shelfLife: '28 jours',
      storageConditions: 'Réfrigération stricte entre +2°C et +6°C.'
    },
    regulatoryNotes: 'Norme marocaine NM 08.4.004 sur les laits fermentés. ESD minimal 8.5%.',
    requiredPlan: 'pro',
    validationStatus: 'pilot_tested',
    author: 'Ing. M. Tazi',
    expertValidator: 'Dr. K. Benjelloun',
    revisionDate: '2026-01-22',
    version: '1.2.0',
    level: 'Professionnel',
    estimatedPrepTime: '16 heures cycle total',
    tags: ['Laitier', 'Lben', 'Fermentation', 'Mésophile', 'Probiotique']
  },
  {
    id: 'form-from-01',
    code: 'FP-FRO-001',
    title: 'Fromage fondu en portions triangulaires 45% MG/ES',
    sectorId: 'sec-3',
    sectorName: 'Fromages',
    category: 'Fromages fondus',
    subcategory: 'Portions & tartinables',
    description: 'Recette de fromage fondu onctueux et tartinable avec sels de fonte polyphosphates optimisés pour une émulsion crémeuse et une texture fondante.',
    objective: 'Standardiser un produit fini à 42% d\'Extrait Sec Total et 45% de Gras sur Sec (G/S), sans ressuage de matière grasse ni cristallisation.',
    targetYieldBaseKg: 500,
    properties: {
      ph: '5.75 ± 0.10',
      dryMatter: '42.5%',
      dluo: '9 mois',
      storageTemp: '4 - 18°C'
    },
    ingredients: [
      { id: 'ing-401', name: 'Gouda / Cheddar jeune affiné (45% G/S)', percentage: 42.0, functionalRole: 'Source majeure de caséines intactes et profil aromatique', costPerKgDH: 48.00 },
      { id: 'ing-402', name: 'Eau adoucie ajoutée', percentage: 28.5, functionalRole: 'Ajustement de l\'extrait sec', costPerKgDH: 0.05 },
      { id: 'ing-403', name: 'Beurre doux pasteurisé 82% MG', percentage: 14.0, functionalRole: 'Ajustement du taux de matière grasse et onctuosité', costPerKgDH: 62.00 },
      { id: 'ing-404', name: 'Poudre de lactosérum déminéralisé', percentage: 8.5, functionalRole: 'Solides du lait et abaissement des coûts de formulation', costPerKgDH: 18.50 },
      { id: 'ing-405', name: 'Poudre de caséinate de sodium alimentaire', percentage: 3.5, functionalRole: 'Pouvoir émulsifiant et renforcement du réseau protéique', costPerKgDH: 92.00 },
      { id: 'ing-406', name: 'Sels de fonte (Mélange de diphosphates et polyphosphates E450/E452)', percentage: 2.8, functionalRole: 'Échange ionique Ca2+/Na+, dispersion des caséines et émulsification', costPerKgDH: 42.00 },
      { id: 'ing-407', name: 'Acide citrique (E330) solution 50%', percentage: 0.7, functionalRole: 'Ajustement précis du pH final entre 5.70 et 5.85', costPerKgDH: 18.00 }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Broyage et pesée des fromages de base',
        duration: '15 min',
        equipment: 'Hachoir-broyeur de meules industrielles',
        instructions: 'Découper et râper finement le fromage à pâte pressée pour faciliter le transfert thermique et la pénétration des sels de fonte.'
      },
      {
        stepNumber: 2,
        title: 'Cuisson et crémage sous injection directe de vapeur',
        duration: '8 min',
        temperature: '85 - 90°C',
        equipment: 'Cuve sous vide type Stephan ou Karl Schnell avec couteaux rapides',
        instructions: 'Introduire les fromages râpés, l\'eau, le beurre et les poudres. Démarrer l\'agitation à 1 500 tr/min. Chauffer par injection de vapeur jusqu\'à 85°C. Laisser le crémage s\'opérer pendant 4 à 6 minutes.',
        ccpHaccpWarning: 'CCP 1 : Maintien à 85°C minimum pendant au moins 3 minutes pour pasteurisation et gélification complète.'
      },
      {
        stepNumber: 3,
        title: 'Homogénéisation et dégazage sous vide',
        duration: '3 min',
        temperature: '80°C',
        equipment: 'Cuve sous vide (-0.5 bar)',
        instructions: 'Mettre sous vide pour éliminer les bulles d\'air et lisser la pâte fromagère fondue.'
      },
      {
        stepNumber: 4,
        title: 'Conditionnement à chaud en coquilles aluminium',
        duration: 'Continu',
        temperature: '75 - 80°C',
        equipment: 'Ligne automatique de conditionnement triangles alu type Corazza ou Kustner',
        instructions: 'Remplir les portions à chaud. Sceller la bandelette d\'ouverture et l\'opercule. Refroidir ensuite en cellule ventilée à 12°C.'
      }
    ],
    packaging: {
      type: 'Coquilles d\'aluminium thermocollées avec fil d\'ouverture dans boîte ronde carton',
      shelfLife: '9 mois',
      storageConditions: 'Conserver entre 4°C et 18°C.'
    },
    regulatoryNotes: 'Norme marocaine NM 08.4.018 relative aux fromages fondus. G/S minimal 45%.',
    requiredPlan: 'pro',
    validationStatus: 'expert_validated',
    author: 'Dr. K. Benjelloun',
    revisionDate: '2026-02-14',
    version: '2.0.0',
    level: 'Professionnel',
    estimatedPrepTime: '35 minutes',
    tags: ['Fromage fondu', 'Sels de fonte', 'Triangles', 'Polyphosphates']
  },
  {
    id: 'form-boul-01',
    code: 'FP-BOU-001',
    title: 'Pain de mie extra-moelleux longue conservation (21 jours)',
    sectorId: 'sec-9',
    sectorName: 'Boulangerie',
    category: 'Pains de mie industriels',
    subcategory: 'Snacking & mie fine',
    description: 'Formulation industrielle de pain de mie sans croûte dure, à porosité fine et rétention d\'humidité prolongée grâce aux enzymes maltogènes et à l\'émulsifiant SSL.',
    objective: 'Conserver une texture souple et élastique sans rassissement ni moisissures pendant 21 jours à température ambiante.',
    targetYieldBaseKg: 100,
    properties: {
      dryMatter: '62.0%',
      dluo: '21 jours',
      storageTemp: 'Ambiant'
    },
    ingredients: [
      { id: 'ing-501', name: 'Farine de blé tendre type 55 (W 240, P/L 0.6)', percentage: 56.5, functionalRole: 'Squelette protéique gluten et amidon', costPerKgDH: 4.80 },
      { id: 'ing-502', name: 'Eau de coulage à 4°C', percentage: 31.0, functionalRole: 'Hydratation de la pâte et contrôle thermique', costPerKgDH: 0.05 },
      { id: 'ing-503', name: 'Matière grasse végétale raffinée ou huile', percentage: 3.5, functionalRole: 'Lubrification de la mie et assouplissement', costPerKgDH: 14.00 },
      { id: 'ing-504', name: 'Sucre cristallisé', percentage: 3.0, functionalRole: 'Nourriture des levures et coloration de croûte', costPerKgDH: 7.20 },
      { id: 'ing-505', name: 'Levure boulangère fraîche pressée', percentage: 2.5, functionalRole: 'Fermentation alcoolique et production de CO2', costPerKgDH: 12.00 },
      { id: 'ing-506', name: 'Sel fin', percentage: 1.1, functionalRole: 'Raffermissement du réseau glutineux et goût', costPerKgDH: 1.50 },
      { id: 'ing-507', name: 'Stéaroyl-2-lactylate de sodium (SSL - E481)', percentage: 0.4, functionalRole: 'Complexe amidon-lipide anti-rassissement et volume', costPerKgDH: 45.00 },
      { id: 'ing-508', name: 'Propionate de calcium (E282)', percentage: 0.25, functionalRole: 'Conservateur antifongique homologué', costPerKgDH: 22.00 },
      { id: 'ing-509', name: 'Complexe enzymatique amylase maltogène + hémicellulase', percentage: 0.05, functionalRole: 'Hydrolyse contrôlée de l\'amidon rétrogradé', costPerKgDH: 180.00 }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Pétrissage intensif en spirale',
        duration: '14 min (3 min lente + 11 min rapide)',
        temperature: 'Température finale pâte cible : 25 - 26°C',
        equipment: 'Pétrin industriel à spirale à cuve amovible',
        instructions: 'Verser farine, eau glacée, sucre, sel, SSL et conservateur. Démarrer en vitesse 1. Ajouter la levure émiettée en cours de pétrissage rapide. Développer un voile de gluten parfait.'
      },
      {
        stepNumber: 2,
        title: 'Division, boulage et détente',
        duration: '10 min',
        equipment: 'Diviseuse volumétrique automatique et chambre de repos',
        instructions: 'Diviser en pâtons calibrés. Laisser détendre 8 à 10 minutes.'
      },
      {
        stepNumber: 3,
        title: 'Façonnage en 4 morceaux et mise en moules fermés',
        duration: '5 min',
        equipment: 'Façonneuse industrielle et moules fermés à couvercle',
        instructions: 'Découper le pâton en 4 cylindres et les disposer perpendiculairement dans le moule fermé pour orienter la fibre de mie et garantir des alvéoles microscopiques régulières.'
      },
      {
        stepNumber: 4,
        title: 'Fermentation en chambre climatisée (Pousse)',
        duration: '75 min',
        temperature: '36°C - 80% humidité relative',
        equipment: 'Chambre de fermentation continue',
        instructions: 'Laisser pousser jusqu\'à 1 cm du bord supérieur du moule.'
      },
      {
        stepNumber: 5,
        title: 'Cuisson et ressuage sous filtre HEPA',
        duration: '32 min',
        temperature: '210°C four tunnel à soles ou rotatif',
        equipment: 'Four industriel + Salle de refroidissement sous air filtré positif',
        instructions: 'Cuire à cœur jusqu\'à 96°C. Démouler immédiatement et ressuer en salle propre conditionnée pour éviter toute contamination fongique aéroportée.',
        ccpHaccpWarning: 'CCP 1 : Hygiène de la zone de ressuage et de tranchage. L\'air doit être filtré (classe ISO 7 ou 8) pour garantir l\'absence de spores de moisissures.'
      }
    ],
    packaging: {
      type: 'Sachet polypropylène transparent imprimé fermé par clip plastique dateur',
      atmosphere: 'Optionnel : Injection de mélange CO2/Azote pour porter à 30 jours',
      shelfLife: '21 jours',
      storageConditions: 'Température ambiante sèche.'
    },
    regulatoryNotes: 'Dose de propionate de calcium limitée à 0.3% sur base farine selon la réglementation marocaine ONSSA et Codex.',
    requiredPlan: 'essential',
    validationStatus: 'expert_validated',
    author: 'Maître Boulanger H. Chraïbi',
    revisionDate: '2026-01-15',
    version: '2.1.0',
    level: 'Intermédiaire',
    estimatedPrepTime: '2h30 min cycle complet',
    tags: ['Boulangerie', 'Pain de mie', 'Moelleux', 'Anti-rassissement']
  },
  {
    id: 'form-choc-01',
    code: 'FP-CHO-001',
    title: 'Pâte à glacer brune brillante pour enrobage sans tempérage',
    sectorId: 'sec-13',
    sectorName: 'Chocolaterie',
    category: 'Pâtes à glacer industrielles',
    subcategory: 'Enrobages & décors',
    description: 'Substitut de chocolat de couverture à base de matières grasses végétales fractionnées non lauriques (CBS ou CBR), ne nécessitant aucun tempérage complexe.',
    objective: 'Offrir une brillance éclatante, une casse nette (snap) et un temps de prise rapide en tunnel froid pour biscuits et viennoiseries.',
    targetYieldBaseKg: 1000,
    properties: {
      viscosity: '1 800 cP à 45°C (Casson Yield 1.2 Pa)',
      dryMatter: '99.5%',
      dluo: '18 mois',
      storageTemp: '16 - 20°C sec'
    },
    ingredients: [
      { id: 'ing-601', name: 'Sucre glace extra-fin (granulométrie < 25 µm)', percentage: 46.0, functionalRole: 'Saveur sucrée et charge minérale solide', costPerKgDH: 7.80 },
      { id: 'ing-602', name: 'Matière grasse végétale hydrogénée de palmiste fractionnée (CBR)', percentage: 34.0, functionalRole: 'Phase continue grasse à cristallisation rapide sans tempérage', costPerKgDH: 24.50 },
      { id: 'ing-603', name: 'Poudre de cacao dégraissée alcalinisée 10/12% MG', percentage: 14.5, functionalRole: 'Couleur brun foncé et goût chocolat puissant', costPerKgDH: 38.00 },
      { id: 'ing-604', name: 'Poudre de lactosérum doux', percentage: 4.8, functionalRole: 'Liaison gustative et réduction de coût', costPerKgDH: 18.50 },
      { id: 'ing-605', name: 'Lécithine de soja déshuilée (E322)', percentage: 0.5, functionalRole: 'Réducteur de viscosité et fluidifiant d\'enrobage', costPerKgDH: 36.00 },
      { id: 'ing-606', name: 'Arôme naturel de vanille Bourbon', percentage: 0.2, functionalRole: 'Harmonie des notes aromatiques', costPerKgDH: 140.00 }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Pré-mélange des poudres et phase grasse',
        duration: '20 min',
        temperature: '45 - 50°C',
        equipment: 'Mélangeur chauffant à pales hélicoïdales',
        instructions: 'Fondre la matière grasse végétale à 50°C. Incorporer le sucre glace, le cacao et le lactosérum.'
      },
      {
        stepNumber: 2,
        title: 'Broyage / Affinage 5 cylindres',
        duration: 'En continu',
        equipment: 'Broyeuse à 5 cylindres réfrigérés par eau',
        instructions: 'Passer la pâte au laminoir pour atteindre une finesse inférieure à 25 microns afin d\'éliminer toute sensation granuleuse sur la langue.'
      },
      {
        stepNumber: 3,
        title: 'Conchage liquide et standardisation de la viscosité',
        duration: '4 heures',
        temperature: '55 - 60°C',
        equipment: 'Conche rotative industrielle',
        instructions: 'Fluidifier la pâte, évacuer l\'humidité résiduelle (< 0.8%). Ajouter la lécithine et la vanille 45 minutes avant la fin du cycle.'
      },
      {
        stepNumber: 4,
        title: 'Stockage liquide et utilisation',
        duration: 'Continu',
        temperature: 'Maintenir à 42 - 46°C',
        equipment: 'Cuve de stockage avec double enveloppe thermostatée',
        instructions: 'Appliquer directement sur les produits à une température de 42°C. Passage immédiat en tunnel de refroidissement à 8-10°C pendant 6 minutes.'
      }
    ],
    packaging: {
      type: 'Pain de 10 kg en carton doublé polyéthylène ou liquide en cuves isothermes chauffées',
      shelfLife: '18 mois',
      storageConditions: 'Endroit sec et frais entre 15°C et 20°C.'
    },
    regulatoryNotes: 'Dénomination légale : "Pâte à glacer brune" ou "Enrobage au cacao", ne peut pas être étiqueté "Chocolat pur beurre de cacao".',
    requiredPlan: 'pro',
    validationStatus: 'expert_validated',
    author: 'Ing. S. El Fassi',
    revisionDate: '2026-03-01',
    version: '1.4.0',
    level: 'Professionnel',
    estimatedPrepTime: '5 heures',
    tags: ['Chocolat', 'Pâte à glacer', 'Enrobage', 'Sans tempérage']
  },
  {
    id: 'form-conf-01',
    code: 'FP-CON-001',
    title: 'Confiture de fraises extra 60° Brix à la pectine HM rapide',
    sectorId: 'sec-19',
    sectorName: 'Confitures & préparations fruitières',
    category: 'Confitures extra',
    subcategory: 'Fruits rouges',
    description: 'Confiture haut de gamme à 55% de fruits frais ou surgelés, avec gélification thermoréversible à la pectine haut méthoxyle (HM).',
    objective: 'Garantir une répartition homogène des morceaux de fraises sans flottaison et une texture tartinable brillante sans synérèse.',
    targetYieldBaseKg: 1000,
    properties: {
      brix: '60.0° Bx ± 1.0',
      ph: '3.15 ± 0.10',
      viscosity: 'Consistance ferme tartinable',
      dluo: '24 mois',
      storageTemp: 'Ambiant sec'
    },
    ingredients: [
      { id: 'ing-701', name: 'Fraises entières équeutées (variété Camarosa ou Senga)', percentage: 55.0, functionalRole: 'Fruits nobles et arôme naturel', costPerKgDH: 9.50 },
      { id: 'ing-702', name: 'Sucre blanc cristallisé', percentage: 42.8, functionalRole: 'Conservation, élévation de l\'extrait sec à 60° Brix', costPerKgDH: 7.20 },
      { id: 'ing-703', name: 'Pectine de pomme/agrumes HM gélification rapide (E440i)', percentage: 0.55, functionalRole: 'Gélification en milieu acide et sucré', costPerKgDH: 110.00 },
      { id: 'ing-704', name: 'Acide citrique anhydre en solution à 50%', percentage: 0.35, functionalRole: 'Régulateur de pH déclencheur de la gélification (pH < 3.2)', costPerKgDH: 18.00 },
      { id: 'ing-705', name: 'Eau osmosée', percentage: 1.3, functionalRole: 'Dissolution de la pectine', costPerKgDH: 0.05 }
    ],
    processSteps: [
      {
        stepNumber: 1,
        title: 'Décongélation douce et macération des fraises',
        duration: '30 min',
        temperature: '40°C',
        equipment: 'Boule de concentration sous vide ou cuve ouverte',
        instructions: 'Mélanger les fraises avec 70% du sucre. Chauffer doucement pour extraire le jus naturel par osmose.'
      },
      {
        stepNumber: 2,
        title: 'Dissolution de la pectine HM',
        duration: '10 min',
        temperature: '85°C',
        equipment: 'Mélangeur rapide',
        instructions: 'Prémélanger la pectine avec le reste de sucre sec (ratio 1:5). Disperser dans de l\'eau chaude à 80°C.'
      },
      {
        stepNumber: 3,
        title: 'Cuisson et concentration sous vide partiel',
        duration: '20 min',
        temperature: '75 - 82°C',
        equipment: 'Boule sous vide à double enveloppe',
        instructions: 'Cuire sous vide (-0.4 bar) pour évaporer l\'eau sans brûler les arômes délicats de fraise. Contrôler au réfractomètre jusqu\'à 58° Brix.',
        ccpHaccpWarning: 'CCP 1 : Contrôle précis au réfractomètre optique ou numérique. Déclenchement de l\'acidification impératif à 59° Brix.'
      },
      {
        stepNumber: 4,
        title: 'Acidification et prise en gel',
        duration: '3 min',
        temperature: '85°C',
        equipment: 'Cuve sous vide',
        instructions: 'Injecter la solution d\'acide citrique 50% pour faire chuter le pH à 3.15. La pectine HM polymérise instantanément.'
      },
      {
        stepNumber: 5,
        title: 'Remplissage à chaud et capsulage',
        duration: 'Continu',
        temperature: '85°C',
        equipment: 'Doseuse à pistons et sertisseuse verre',
        instructions: 'Remplir les bocaux de verre à 85°C pour pasteuriser le contenant. Retourner les bocaux 5 minutes puis doucher à l\'eau tiède puis froide.'
      }
    ],
    packaging: {
      type: 'Bocaux en verre 370 ml avec capsule Twist-Off à pastille de sécurité',
      shelfLife: '24 mois',
      storageConditions: 'Température ambiante.'
    },
    regulatoryNotes: 'Dénomination légale "Confiture extra" : au moins 450 g de pulpe de fruits pour 1 000 g de produit fini selon le décret marocain et Codex Stan 296-2009.',
    requiredPlan: 'essential',
    validationStatus: 'reference',
    author: 'Ing. M. Tazi',
    revisionDate: '2026-02-28',
    version: '2.0.1',
    level: 'Intermédiaire',
    estimatedPrepTime: '1h15 min',
    tags: ['Confiture', 'Fraise', 'Pectine HM', 'Brix 60', 'Conserve']
  }
];
