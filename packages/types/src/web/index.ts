export interface Commodity {
  id: string;
  name: string;
  category: string;
  unit: string;
}

export interface Market {
  id: string;
  name: string;
  county: string;
  region: string;
}

export interface PriceRecord {
  id: string;
  commodityId: string;
  marketId: string;
  price: number;
  currency: string;
  recordedAt: Date;
}

export interface FarmProfile {
  id: string;
  userId: string;
  name: string;
  size: number;
  sizeUnit: string;
  location: string;
  createdAt: Date;
}

export interface Field {
  id: string;
  farmId: string;
  name: string;
  size: number;
  sizeUnit: string;
  soilType?: string;
}
