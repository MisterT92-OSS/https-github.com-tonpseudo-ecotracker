// Facteurs d'émission - Base Carbone® ADEME
// Source: https://data.ademe.fr/datasets/base-carbone
// Dernière mise à jour: 2025-01-08

export interface EmissionFactor {
  code: string;
  name: string;
  unit: string;
  value: number; // kg CO2e par unité
  source: string;
  year: number;
}

export const EMISSION_FACTORS: Record<string, EmissionFactor> = {
  // Électricité
  electricity_france: {
    code: "25107",
    name: "Électricité - Mix national France (consommation)",
    unit: "kWh",
    value: 0.056, // kg CO2e / kWh
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  // Gaz naturel
  gas_natural: {
    code: "20251",
    name: "Gaz naturel - Combustion",
    unit: "kWh PCI",
    value: 0.227, // kg CO2e / kWh PCI
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  // Carburants
  fuel_sp95: {
    code: "20256",
    name: "Essence Sans Plomb 95 (E10)",
    unit: "litre",
    value: 2.28, // kg CO2e / litre
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  fuel_sp98: {
    code: "20257",
    name: "Essence Sans Plomb 98 (E10)",
    unit: "litre",
    value: 2.35, // kg CO2e / litre
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  fuel_diesel: {
    code: "20258",
    name: "Gazole / Gazole B7",
    unit: "litre",
    value: 2.51, // kg CO2e / litre
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  // Transport
  train_tgv: {
    code: "28173",
    name: "Train TGV - moyenne",
    unit: "km",
    value: 0.004, // kg CO2e / passager.km
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  train_ter: {
    code: "28174",
    name: "Train TER - moyenne",
    unit: "km",
    value: 0.029, // kg CO2e / passager.km
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  car_gasoline: {
    code: "28003",
    name: "Voiture essence - Moyenne",
    unit: "km",
    value: 0.19, // kg CO2e / km
    source: "ADEME Base Carbone",
    year: 2024,
  },
  
  car_diesel: {
    code: "28002",
    name: "Voiture diesel - Moyenne",
    unit: "km",
    value: 0.16, // kg CO2e / km
    source: "ADEME Base Carbone",
    year: 2024,
  },
};

// Fonction de calcul
export function calculateCarbonEmission(
  factorKey: keyof typeof EMISSION_FACTORS,
  quantity: number
): number {
  const factor = EMISSION_FACTORS[factorKey];
  if (!factor) {
    throw new Error(`Facteur d'émission non trouvé: ${factorKey}`);
  }
  return Number((quantity * factor.value).toFixed(2)); // Arrondi à 2 décimales
}

// Mapping invoice type → facteur d'émission
export function getEmissionFactorForInvoice(
  invoiceType: string,
  metadata?: { isTGV?: boolean; carType?: 'gasoline' | 'diesel' }
): keyof typeof EMISSION_FACTORS | null {
  switch (invoiceType) {
    case 'ELECTRICITY':
      return 'electricity_france';
    case 'GAS':
      return 'gas_natural';
    case 'FUEL':
      // Par défaut SP95, pourrait être déterminé via OCR
      return 'fuel_sp95';
    case 'TRANSPORT':
      if (metadata?.isTGV) return 'train_tgv';
      // Par défaut voiture essence
      return metadata?.carType === 'diesel' ? 'car_diesel' : 'car_gasoline';
    default:
      return null;
  }
}

// Moyenne française (référence)
export const FRENCH_AVERAGE_EMISSIONS = {
  perYear: 9.5, // tonnes CO2e / an / personne
  perDay: 26.0, // kg CO2e / jour
  source: "ADEME - Bilan GES France 2024",
};
