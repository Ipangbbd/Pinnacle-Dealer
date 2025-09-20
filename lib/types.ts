export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  images: {
    main: string;
    gallery: string[];
  };
  performance: {
    horsepower: number;
    torque: number;
    acceleration: number; // 0-60 mph in seconds
    topSpeed: number; // mph
  };
  luxury: {
    interiorMaterials: string[];
    comfortFeatures: string[];
    technology: string[];
  };
  specifications: {
    engine: string;
    transmission: string;
    drivetrain: string;
    fuelType: string;
    fuelEconomy: string;
  };
  colors: {
    exterior: Array<{
      name: string;
      hexCode: string;
      premium: boolean;
    }>;
    interior: Array<{
      name: string;
      hexCode: string;
      material: string;
    }>;
  };
  exclusivity: {
    limitedEdition?: boolean;
    totalProduction?: number;
    specialFeatures?: string[];
  };
  awards?: string[];
  description: {
    short: string;
    full: string;
    heritage?: string;
  };
  tags: string[];
}

export type FilterOptions = {
  brands: string[];
  priceRange: [number, number];
  years: number[];
  performance: {
    minHorsepower?: number;
    maxAcceleration?: number;
  };
  luxury?: {
    interiorMaterials?: string[];
    technology?: string[];
  };
  tags?: string[];
};

export type SortOption = 
  | "price-asc" 
  | "price-desc" 
  | "year-desc" 
  | "performance" 
  | "exclusivity";