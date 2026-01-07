
export interface CalculationResult {
  id: string;
  type: 'manual' | 'ai';
  input: string;
  result: number;
  items?: Array<{ name: string; value: number }>;
  timestamp: Date;
}

export interface AISumResponse {
  total: number;
  items: Array<{ name: string; value: number }>;
  explanation: string;
}
