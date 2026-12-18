export type UserMode = 'guest' | 'admin';

export type PageId = 'overview' | 'monitor' | 'processing' | 'reports' | 'settings';

export interface ParkingZone {
  id: string;
  shortCode: string;
  name: string;
  faculty: string;
  cameraId: string;
}

export type ParkingBayStatus = 'available' | 'occupied';

export type ProcessingStatus = 'idle' | 'validating' | 'processing' | 'completed' | 'error';

export interface NormalizedRect {
  x: number;      // percentage 0-100
  y: number;      // percentage 0-100
  width: number;  // percentage 0-100
  height: number; // percentage 0-100
}

export interface ParkingBay {
  id: string;
  label: string;
  status: ParkingBayStatus;
  roi: NormalizedRect;
  foregroundRatio: number; // 0.0 - 1.0
  edgeDensity: number;     // 0.0 - 1.0
  confidence: number;      // 0.0 - 1.0
}

export interface AnalysisResult {
  id: string;
  timestamp: string;
  imageName: string;
  imageUrl: string;
  sourceMode: 'simulated' | 'opencv_backend';
  totalSpaces: number;
  occupiedSpaces: number;
  availableSpaces: number;
  occupancyRate: number;
  processingTimeMs: number;
  bays: ParkingBay[];
  notes: string;
}

export interface PipelineStage {
  step: number;
  key:
    | 'original'
    | 'grayscale'
    | 'gaussian'
    | 'clahe'
    | 'canny'
    | 'roi'
    | 'threshold'
    | 'morphology'
    | 'features'
    | 'classification';
  name: string;
  moduleRef: string;
  openCvCall: string;
  shortExplanation: string;
  plannedParameters: string;
  status: 'ready' | 'simulated' | 'pending_backend';
}

export interface ActivityLogItem {
  id: string;
  timestamp: string;
  action: string;
  imageName: string;
  summary: string;
  status: 'completed' | 'demo' | 'warning';
}

export interface HistoricalRecord {
  id: string;
  timestamp: string;
  imageName: string;
  cameraId: string;
  totalBays: number;
  occupied: number;
  available: number;
  occupancyPct: number;
  processingTimeMs: number;
  source: 'Demonstration' | 'Simulated';
}

export interface EvaluationMetric {
  id: string;
  label: string;
  value: string;
  status: 'pending_evaluation' | 'sample_placeholder';
  description: string;
}

export interface AppSettings {
  siteName: string;
  cameraId: string;
  fixedViewpointNote: string;
  totalParkingSpaces: number;
  roiFormat: 'normalized_rect' | 'polygon_json';
  bayPrefix: string;
  maxFileSizeMb: number;
  allowedFormats: string[];
  autoProcessOnUpload: boolean;
  backendUrl: string;
}
