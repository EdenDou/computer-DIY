export type PartCategory =
  | "CPU"
  | "GPU"
  | "MOTHERBOARD"
  | "MEMORY"
  | "SSD"
  | "PSU"
  | "COOLER"
  | "FAN"
  | "CASE"
  | "MONITOR";

export type Merchant = "京东" | "淘宝" | "天猫" | "拼多多" | "抖音商城";

export type PriceOffer = {
  merchant: Merchant;
  price: number;
  url: string;
  couponNote?: string;
  inStock: boolean;
};

export type PartSpecs = {
  socket?: string;
  chipset?: string;
  memoryType?: "DDR4" | "DDR5";
  formFactor?: "ITX" | "M-ATX" | "ATX" | "E-ATX";
  wattage?: number;
  recommendedPsu?: number;
  lengthMm?: number;
  coolerHeightMm?: number;
  maxGpuLengthMm?: number;
  maxCoolerHeightMm?: number;
  pcie?: string;
  capacityGb?: number;
  cores?: number;
  vramGb?: number;
  efficiency?: "80+ Bronze" | "80+ Gold" | "80+ Platinum";
  resolution?: string;
  refreshRate?: number;
  color?: "black" | "white" | "silver";
  tags?: string[];
};

export type Part = {
  id: string;
  category: PartCategory;
  brand: string;
  name: string;
  shortName: string;
  price: number;
  score: number;
  popularity: number;
  imageHint: string;
  specs: PartSpecs;
  offers: PriceOffer[];
};

export type BuildSelection = Partial<Record<PartCategory, Part>>;

export type CompatibilityIssue = {
  code: string;
  title: string;
  detail: string;
  severity: "info" | "warning" | "blocker";
  category?: PartCategory;
  suggestion?: string;
};

export type PerformancePrediction = {
  fps1440p: number;
  fps4k: number;
  aiScore: number;
  creatorScore: number;
  gamingScore: number;
  powerWatt: number;
  temperature: number;
  noiseDb: number;
  valueScore: number;
};

export type RecommendationInput = {
  prompt: string;
  budget: number;
  useCase: string;
  resolution: string;
  aesthetic: string;
};

export type RecommendationResult = {
  title: string;
  summary: string;
  selection: BuildSelection;
  performance: PerformancePrediction;
  reasons: string[];
  warnings: CompatibilityIssue[];
};
