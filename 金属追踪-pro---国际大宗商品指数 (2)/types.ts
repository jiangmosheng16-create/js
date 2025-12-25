
export interface MetalData {
  symbol: string;
  name: string;
  price: string;
  numericPrice: number; 
  unit: string;
  change: string;
  changePercent: string;
  weeklyBBMiddle: string;
  numericBBMiddle: number; // 数值化中轨价格
  isWithinBuffer: boolean; // 是否在 ±15% 区间内
  lastUpdated: string;
}

export interface HistoricalEntry {
  date: string;
  price: number;
  bbMiddle: number;
}

export interface MetalHistory {
  symbol: string;
  name: string;
  history: HistoricalEntry[];
}

export interface Alert {
  id: string;
  symbol: string;
  threshold: number;
  condition: 'above' | 'below';
  active: boolean;
}

export interface GroundingSource {
  title: string;
  uri: string;
}

export interface MetalDashboardState {
  data: MetalData[];
  sources: GroundingSource[];
  loading: boolean;
  lastSync: Date | null;
  error: string | null;
}
