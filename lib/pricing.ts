export interface PricingPlan {
  id: string;
  name: string;
  priceLabel: string;
  priceSubLabel?: string;
  audience: string;
  features: string[];
  featuresIntro?: string;
  cta: string;
  /** Absent tant que l'offre n'est pas ouverte : le bouton est alors désactivé. */
  href?: string;
  highlighted?: boolean;
  badge?: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "dossier-autonomie",
    name: "Dossier créateur",
    priceLabel: "99 € TTC",
    priceSubLabel: "Paiement unique, par dossier",
    audience: "Vous montez votre projet et préparez votre financement en autonomie",
    features: [
      "Prévisionnel financier complet sur 3 ans",
      "Trésorerie mensuelle, TVA et plan de financement",
      "Exports PDF et Excel",
      "Tableau de bord de votre projet",
    ],
    cta: "Créer mon dossier",
    href: "/wizard/nouveau-projet",
    highlighted: true,
  },
  {
    id: "dossier-attestation",
    name: "Dossier créateur avec attestation",
    priceLabel: "149 € TTC",
    priceSubLabel: "Paiement unique, hors honoraires du cabinet",
    audience: "Vous voulez faire relire votre dossier avant de le présenter",
    featuresIntro: "Tout le Dossier créateur, plus :",
    features: [
      "Mise en relation avec un expert-comptable partenaire inscrit à l'Ordre",
      "Attestation de cohérence délivrée par le cabinet, sous sa responsabilité",
      "Honoraires du cabinet en supplément, facturés en direct",
    ],
    cta: "Créer mon dossier",
    href: "/wizard/nouveau-projet",
  },
  {
    id: "pilotage-tpe",
    name: "Pilotage TPE",
    priceLabel: "49,99 € TTC / mois",
    priceSubLabel: "Abonnement mensuel",
    audience: "Votre entreprise est lancée et vous voulez suivre vos chiffres",
    features: [
      "Comparaison du prévu et du réalisé",
      "Agrégation de vos comptes bancaires",
      "Suivi dans la continuité de votre prévisionnel",
    ],
    cta: "Disponible en 2027",
    badge: "Bientôt disponible",
  },
];

export const B2B_PLAN = {
  title: "Vous êtes un incubateur, une CCI, une BGE ou un réseau de prêt d'honneur ?",
  description:
    "Notre licence B2B2C vous donne accès à un tableau de bord de suivi multi-porteurs, une marque blanche personnalisable et un format d'export standardisé pour vos banques partenaires.",
  priceLabel: "300 € HT / mois par structure",
  bullets: [
    "Jusqu'à 15 porteurs actifs simultanés",
    "Onboarding et formation inclus",
    "Contrat annuel avec engagement 6 mois",
  ],
  cta: "Planifier une démo",
  href: "/contact-b2b",
};

export const PRICING_DISCLAIMER =
  "Dossier créateur et Pilotage TPE : prix TTC, TVA 20 % incluse. Licence structures : prix hors taxes. Abonnement Pilotage TPE résiliable à tout moment. Les honoraires de l'expert-comptable s'ajoutent au prix du dossier et sont facturés en direct par le cabinet partenaire.";
