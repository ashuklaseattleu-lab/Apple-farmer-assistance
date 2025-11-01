export interface DiseaseInfo {
  status: 'Healthy' | 'Diseased' | 'Uncertain';
  details: string;
}

export interface AnalysisResult {
  variety: string;
  ripeness: 'Under-ripe' | 'Ripe' | 'Over-ripe' | 'Uncertain';
  isReadyToPick: boolean;
  disease: DiseaseInfo;
}
