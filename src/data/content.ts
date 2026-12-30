export interface NavItem {
  label: string;
  href: string;
}

export const IIA_LOGO_HORIZONTAL = '/assets/aistudio/Sans-titre-1_a0f1ff8f.png';
export const IIA_LOGO_VERTICAL = '/assets/aistudio/IIA_LOGO_bon.png_3510cb3c_8a316677.png';
export const HERO_STAGE_IMAGE = '/src/assets/images/iia_hero_gala_stage_1798631277827.jpg';
export const GOLDEN_TROPHY_IMAGE = '/src/assets/images/iia_golden_trophy_stage_1798631277455.jpg';

export const WHATSAPP_NUMBER = '22965609617';
export const WHATSAPP_BASE = `https://wa.me/${WHATSAPP_NUMBER}`;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Accueil', href: '#top' },
  { label: 'Le IIA', href: '#iia' },
  { label: 'Calendrier', href: '#ceremonie' },
  { label: 'Catégories', href: '#categories' },
  { label: 'Partenaires', href: '#partenaires' },
];

export const TALENT_PORTRAITS: string[] = [
  '/src/assets/images/iia_talent_1_1798623854898.jpg',
  '/src/assets/images/iia_talent_2_1798623855817.jpg',
  '/src/assets/images/iia_talent_3_1798623855509.jpg',
  '/src/assets/images/iia_talent_4_1798623856290.jpg',
  '/src/assets/images/iia_talent_5_1798623856624.jpg',
  '/src/assets/images/iia_talent_6_1798623856696.jpg',
  '/src/assets/images/iia_talent_7_1798623871188.jpg',
  '/src/assets/images/iia_talent_8_1798623871529.jpg',
  '/src/assets/images/iia_talent_9_1798623871499.jpg',
  '/src/assets/images/iia_talent_10_1798623872395.jpg',
  '/src/assets/images/iia_talent_11_1798623872674.jpg',
  '/src/assets/images/iia_talent_12_1798623873397.jpg',
];

export const MOSAIC_ROWS: string[][] = [
  TALENT_PORTRAITS.slice(0, 6),
  TALENT_PORTRAITS.slice(6, 12),
];

export interface MilestoneItem {
  date: string;
  label: string;
}

export interface PartnerSlot {
  id: string;
  tier: string;
  subtitle: string;
  monogram: string;
}

export const PARTICIPATING_COUNTRY_NAMES: string[] = [
  'Bénin',
  'Sénégal',
  'Côte d’Ivoire',
  'Cameroun',
  'Burkina Faso',
];

export const KEY_MILESTONES: MilestoneItem[] = [
  { date: '31 mars 2027', label: 'Clôture des candidatures' },
  { date: 'Mai 2027', label: 'Vote public (clôture le 31 mai)' },
  { date: '26 juin 2027', label: 'Soirée de gala · Cotonou' },
];

export interface ScheduleCardItem {
  id: string;
  title: string;
  description: string;
  date: string;
  image: string;
}

export interface SchedulePhase {
  id: string;
  label: string;
  period: string;
  items: ScheduleCardItem[];
}

export const SCHEDULE_PHASES: SchedulePhase[] = [
  {
    id: 'candidatures',
    label: 'Phase 1',
    period: 'Janv. – Mars 2027',
    items: [
      {
        id: 'maquettes',
        title: 'Lancement & maquettes validées',
        description:
          'Validation de l’identité officielle et préparation du dispositif panafricain sur les 5 pays.',
        date: '15 – 22 janvier 2027',
        image: GOLDEN_TROPHY_IMAGE,
      },
      {
        id: 'ouverture',
        title: 'Ouverture des candidatures en ligne',
        description:
          'Dépôt gratuit des dossiers en ligne avec sauvegarde brouillon et pièces jointes sécurisées.',
        date: '8 février 2027',
        image: TALENT_PORTRAITS[0],
      },
      {
        id: 'verification',
        title: 'Contrôle de recevabilité',
        description:
          'Vérification des dossiers par le secrétariat et contrôle d’âge Jeune Talent (18 à 35 ans).',
        date: 'Février – Mars 2027',
        image: TALENT_PORTRAITS[3],
      },
      {
        id: 'cloture',
        title: 'Clôture officielle des candidatures',
        description:
          'Fermeture automatique du portail et transmission des dossiers attribués aux membres du jury.',
        date: '31 mars 2027',
        image: TALENT_PORTRAITS[5],
      },
    ],
  },
  {
    id: 'evaluation',
    label: 'Phase 2',
    period: 'Avril – Mai 2027',
    items: [
      {
        id: 'jury',
        title: 'Notation indépendante du jury',
        description:
          'Grille transparente sur 100 points : réalisations, impact, innovation, régularité et éthique.',
        date: 'Avril 2027',
        image: TALENT_PORTRAITS[1],
      },
      {
        id: 'tests-vote',
        title: 'Validation du système de vote',
        description:
          'Tests de charge et de paiement mobile money sur les 5 pays (XOF et Cameroun XAF).',
        date: '20 avril 2027',
        image: TALENT_PORTRAITS[6],
      },
      {
        id: 'nomines',
        title: 'Publication officielle des nominés',
        description:
          'Annonce des finalistes retenus dans les 13 catégories compétitives de la 1re édition.',
        date: '30 avril 2027',
        image: TALENT_PORTRAITS[2],
      },
      {
        id: 'vote-public',
        title: 'Vote public ouvert à tous',
        description:
          '100 FCFA par vote avec reçu immédiat, ouverture début mai et clôture automatique le 31 mai.',
        date: '1er – 31 mai 2027',
        image: TALENT_PORTRAITS[8],
      },
    ],
  },
  {
    id: 'ceremonie',
    label: 'Phase 3',
    period: '26 juin 2027',
    items: [
      {
        id: 'tapis',
        title: 'Accueil & tapis d’honneur',
        description:
          'Réception des nominés, délégations régionales, partenaires institutionnels et médias invités.',
        date: '26 juin 2027 · 18h00 WAT',
        image: TALENT_PORTRAITS[4],
      },
      {
        id: 'prix',
        title: 'Remise des 13 prix compétitifs',
        description:
          'Proclamation des lauréats selon la formule officielle : jury 70 % + vote du public 30 %.',
        date: '26 juin 2027 · Gala',
        image: GOLDEN_TROPHY_IMAGE,
      },
      {
        id: 'distinctions',
        title: '15 distinctions honorifiques',
        description:
          'Hommage solennel aux personnalités et organisations d’impact du continent africain.',
        date: '26 juin 2027 · Gala',
        image: TALENT_PORTRAITS[9],
      },
      {
        id: 'palmares',
        title: 'Publication du palmarès officiel',
        description:
          'Diffusion immédiate des résultats certifiés et du procès-verbal de la première édition.',
        date: '26 juin 2027 · Soirée',
        image: TALENT_PORTRAITS[10],
      },
    ],
  },
];

export interface ExcellenceDomain {
  id: string;
  label: string;
  subtitle: string;
  image: string;
}

export const EXCELLENCE_DOMAINS: ExcellenceDomain[] = [
  { id: 'leadership', label: 'Leadership', subtitle: 'Vision & gouvernance', image: TALENT_PORTRAITS[0] },
  { id: 'entrepreneuriat', label: 'Entrepreneuriat', subtitle: 'Croissance & emploi', image: TALENT_PORTRAITS[1] },
  { id: 'jeune-talent', label: 'Jeune Talent', subtitle: '18 à 35 ans', image: TALENT_PORTRAITS[2] },
  { id: 'innovation', label: 'Innovation', subtitle: 'Tech & transformation', image: TALENT_PORTRAITS[3] },
  { id: 'culture', label: 'Culture & Arts', subtitle: 'Rayonnement créatif', image: TALENT_PORTRAITS[4] },
  { id: 'impact', label: 'Impact Social', subtitle: 'Actions communautaires', image: TALENT_PORTRAITS[5] },
  { id: 'medias', label: 'Médias & Digital', subtitle: 'Influence positive', image: TALENT_PORTRAITS[6] },
  { id: 'institutionnel', label: 'Distinctions', subtitle: '15 prix honorifiques', image: TALENT_PORTRAITS[7] },
];

export interface ParticipationRow {
  label: string;
  candidature: boolean;
  vote: boolean;
}

export const PARTICIPATION_ROWS: ParticipationRow[] = [
  { label: 'Dépôt de dossier en ligne & brouillon sauvegardé', candidature: true, vote: false },
  { label: 'Contrôle d’âge dédié à la catégorie Jeune Talent (18–35 ans)', candidature: true, vote: false },
  { label: 'Évaluation indépendante du jury (grille sur 100 pts · 70 %)', candidature: true, vote: true },
  { label: 'Vote public ouvert sans création de compte (30 %)', candidature: false, vote: true },
  { label: 'Paiement mobile money & carte (XOF et Cameroun XAF)', candidature: false, vote: true },
  { label: 'Reçu officiel et suivi transparent de l’opération', candidature: true, vote: true },
];

export const JURY_CRITERIA = [
  { label: 'Qualité des réalisations', points: 30 },
  { label: 'Impact et portée', points: 25 },
  { label: 'Innovation et originalité', points: 20 },
  { label: 'Régularité et parcours', points: 15 },
  { label: 'Éthique et qualité du dossier', points: 10 },
];

export const OFFICIAL_STATS = [
  { value: '5', label: 'Pays représentés' },
  { value: '13', label: 'Catégories compétitives' },
  { value: '15', label: 'Distinctions honorifiques' },
  { value: '200+', label: 'Dossiers visés' },
];

export const PARTNER_SLOTS: PartnerSlot[] = [
  {
    id: 'officiel',
    tier: 'Sponsor Officiel',
    subtitle: 'Visibilité principale · Niveau Or',
    monogram: 'OR',
  },
  {
    id: 'institutionnel',
    tier: 'Partenaire Institutionnel',
    subtitle: 'Soutien culturel & public',
    monogram: 'INST',
  },
  {
    id: 'media',
    tier: 'Partenaire Média',
    subtitle: 'Couverture & diffusion régionale',
    monogram: 'MÉD',
  },
  {
    id: 'technique',
    tier: 'Partenaire Technique',
    subtitle: 'Paiement mobile & billetterie',
    monogram: 'TECH',
  },
];

export const GALLERY_STRIP: { src: string; alt: string }[] = [
  { src: GOLDEN_TROPHY_IMAGE, alt: 'Trophée officiel doré sur socle bleu profond' },
  { src: TALENT_PORTRAITS[4], alt: 'Soirée de gala et remise de distinction' },
  { src: TALENT_PORTRAITS[8], alt: 'Prise de parole inspirante sur scène' },
  { src: TALENT_PORTRAITS[11], alt: 'Lauréate et invités lors du gala' },
];
