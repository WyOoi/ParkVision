import type {
  ActivityLogItem,
  AppSettings,
  EvaluationMetric,
  HistoricalRecord,
  ParkingBay,
  PipelineStage,
} from '../types';

export const FACULTY_PARKING_ZONES: {
  id: string;
  shortCode: string;
  name: string;
  faculty: string;
  cameraId: string;
  defaultOccupiedIndices: number[];
}[] = [
  {
    id: 'ftmk-a',
    shortCode: 'Parking A',
    name: 'FTMK Block A — North Lot (Demo)',
    faculty: 'Fakulti Teknologi Maklumat dan Komunikasi',
    cameraId: 'CAM-FTMK-01',
    defaultOccupiedIndices: [0, 2, 3, 6, 8, 9, 11],
  },
  {
    id: 'fke-main',
    shortCode: 'Parking B',
    name: 'FKE — Main Engineering Lot (Demo)',
    faculty: 'Fakulti Kejuruteraan Elektrik',
    cameraId: 'CAM-FKE-01',
    defaultOccupiedIndices: [0, 1, 4, 6, 7, 10],
  },
  {
    id: 'fkekk-wing',
    shortCode: 'Parking C',
    name: 'FKEKK — Electronics Wing Lot (Demo)',
    faculty: 'Fakulti Kejuruteraan Elektronik dan Kejuruteraan Komputer',
    cameraId: 'CAM-FKEKK-01',
    defaultOccupiedIndices: [1, 2, 3, 5, 7, 8, 9, 11],
  },
  {
    id: 'fkm-complex',
    shortCode: 'Parking D',
    name: 'FKM — Mechanical Complex Lot (Demo)',
    faculty: 'Fakulti Kejuruteraan Mekanikal',
    cameraId: 'CAM-FKM-01',
    defaultOccupiedIndices: [0, 5, 6, 11],
  },
  {
    id: 'fkp-mfg',
    shortCode: 'Parking E',
    name: 'FKP — Manufacturing Lot (Demo)',
    faculty: 'Fakulti Kejuruteraan Pembuatan',
    cameraId: 'CAM-FKP-01',
    defaultOccupiedIndices: [2, 3, 4, 7, 8],
  },
  {
    id: 'fptt-mgmt',
    shortCode: 'Parking F',
    name: 'FPTT — Technology Management Lot (Demo)',
    faculty: 'Fakulti Pengurusan Teknologi dan Teknousahawanan',
    cameraId: 'CAM-FPTT-01',
    defaultOccupiedIndices: [0, 1, 2, 3, 4, 5, 6, 8, 9],
  },
  {
    id: 'ftkm-tech',
    shortCode: 'Parking G',
    name: 'FTKM — Technology Campus Lot (Demo)',
    faculty: 'Fakulti Teknologi Kejuruteraan Mekanikal dan Pembuatan',
    cameraId: 'CAM-FTKM-01',
    defaultOccupiedIndices: [1, 4, 7, 10],
  },
];

export const DEFAULT_SETTINGS: AppSettings = {
  siteName: 'FTMK Block A — North Lot (Demo)',
  cameraId: 'CAM-FIXED-01',
  fixedViewpointNote:
    'Fixed elevated camera angle covering 12 marked bays (2 rows x 6 bays). Camera calibration is assumed constant per session.',
  totalParkingSpaces: 12,
  roiFormat: 'normalized_rect',
  bayPrefix: 'P',
  maxFileSizeMb: 10,
  allowedFormats: ['JPG', 'JPEG', 'PNG'],
  autoProcessOnUpload: false,
  backendUrl: 'http://127.0.0.1:5000/api/process',
};

export const DEMO_BAYS: ParkingBay[] = [
  { id: 'bay-1', label: 'P01', status: 'occupied', roi: { x: 8, y: 14, width: 12, height: 30 }, foregroundRatio: 0.68, edgeDensity: 0.24, confidence: 0.91 },
  { id: 'bay-2', label: 'P02', status: 'available', roi: { x: 22.5, y: 14, width: 12, height: 30 }, foregroundRatio: 0.08, edgeDensity: 0.04, confidence: 0.95 },
  { id: 'bay-3', label: 'P03', status: 'occupied', roi: { x: 37, y: 14, width: 12, height: 30 }, foregroundRatio: 0.72, edgeDensity: 0.27, confidence: 0.93 },
  { id: 'bay-4', label: 'P04', status: 'occupied', roi: { x: 51.5, y: 14, width: 12, height: 30 }, foregroundRatio: 0.64, edgeDensity: 0.21, confidence: 0.89 },
  { id: 'bay-5', label: 'P05', status: 'available', roi: { x: 66, y: 14, width: 12, height: 30 }, foregroundRatio: 0.09, edgeDensity: 0.05, confidence: 0.94 },
  { id: 'bay-6', label: 'P06', status: 'available', roi: { x: 80.5, y: 14, width: 12, height: 30 }, foregroundRatio: 0.06, edgeDensity: 0.03, confidence: 0.97 },
  { id: 'bay-7', label: 'P07', status: 'occupied', roi: { x: 8, y: 56, width: 12, height: 30 }, foregroundRatio: 0.75, edgeDensity: 0.29, confidence: 0.94 },
  { id: 'bay-8', label: 'P08', status: 'available', roi: { x: 22.5, y: 56, width: 12, height: 30 }, foregroundRatio: 0.11, edgeDensity: 0.05, confidence: 0.92 },
  { id: 'bay-9', label: 'P09', status: 'occupied', roi: { x: 37, y: 56, width: 12, height: 30 }, foregroundRatio: 0.61, edgeDensity: 0.22, confidence: 0.87 },
  { id: 'bay-10', label: 'P10', status: 'occupied', roi: { x: 51.5, y: 56, width: 12, height: 30 }, foregroundRatio: 0.69, edgeDensity: 0.25, confidence: 0.92 },
  { id: 'bay-11', label: 'P11', status: 'available', roi: { x: 66, y: 56, width: 12, height: 30 }, foregroundRatio: 0.07, edgeDensity: 0.04, confidence: 0.96 },
  { id: 'bay-12', label: 'P12', status: 'occupied', roi: { x: 80.5, y: 56, width: 12, height: 30 }, foregroundRatio: 0.66, edgeDensity: 0.23, confidence: 0.90 },
];

export const DEMO_ACTIVITY_LOG: ActivityLogItem[] = [
  {
    id: 'act-1',
    timestamp: '10:15 AM',
    action: 'Simulated Bay Analysis',
    imageName: 'lot_north_morning_01.jpg',
    summary: '7 occupied, 5 available (58.3% occupancy)',
    status: 'demo',
  },
  {
    id: 'act-2',
    timestamp: '09:40 AM',
    action: 'ROI Mask Calibration Check',
    imageName: 'lot_north_reference.png',
    summary: '12 rectangular bay ROIs verified',
    status: 'demo',
  },
  {
    id: 'act-3',
    timestamp: '09:12 AM',
    action: 'Simulated Bay Analysis',
    imageName: 'lot_north_early_02.jpg',
    summary: '4 occupied, 8 available (33.3% occupancy)',
    status: 'demo',
  },
  {
    id: 'act-4',
    timestamp: 'Yesterday, 05:30 PM',
    action: 'Shadow Sensitivity Note',
    imageName: 'lot_north_evening_04.jpg',
    summary: 'Bay P09 flagged for shadow threshold review',
    status: 'warning',
  },
];

export const DEMO_HOURLY_OCCUPANCY = [
  { time: '08:00', occupied: 3, available: 9 },
  { time: '09:00', occupied: 5, available: 7 },
  { time: '10:00', occupied: 7, available: 5 },
  { time: '11:00', occupied: 9, available: 3 },
  { time: '12:00', occupied: 10, available: 2 },
  { time: '13:00', occupied: 8, available: 4 },
  { time: '14:00', occupied: 7, available: 5 },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    step: 1,
    key: 'original',
    name: 'Original Image',
    moduleRef: 'app.py / upload handler',
    openCvCall: 'cv2.imread(image_path)',
    shortExplanation:
      'Ingests the uploaded JPG, JPEG, or PNG parking-area photograph captured from the fixed camera viewpoint.',
    plannedParameters: 'Input RGB/BGR frame, max 10 MB',
    status: 'ready',
  },
  {
    step: 2,
    key: 'grayscale',
    name: 'Grayscale Conversion',
    moduleRef: 'image_processing/preprocessing.py',
    openCvCall: 'cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)',
    shortExplanation:
      'Reduces 3-channel colour data to a single luminance channel to simplify intensity-based filtering and edge analysis.',
    plannedParameters: '8-bit single-channel luminance (0–255)',
    status: 'simulated',
  },
  {
    step: 3,
    key: 'gaussian',
    name: 'Gaussian Smoothing',
    moduleRef: 'image_processing/preprocessing.py',
    openCvCall: 'cv2.GaussianBlur(gray, (5, 5), 0)',
    shortExplanation:
      'Suppresses high-frequency sensor noise and asphalt texture variations that would otherwise trigger false edges.',
    plannedParameters: 'Kernel: 5x5 (to be tuned against 3x3 / 7x7)',
    status: 'simulated',
  },
  {
    step: 4,
    key: 'clahe',
    name: 'CLAHE Contrast Enhancement',
    moduleRef: 'image_processing/preprocessing.py',
    openCvCall: 'cv2.createCLAHE(clipLimit=2.0, tileGridSize=(8, 8))',
    shortExplanation:
      'Improves local contrast under uneven outdoor lighting and shadows without over-amplifying global brightness.',
    plannedParameters: 'clipLimit: 2.0, tileGridSize: (8, 8)',
    status: 'simulated',
  },
  {
    step: 5,
    key: 'canny',
    name: 'Canny Edge Detection',
    moduleRef: 'image_processing/parking_roi.py',
    openCvCall: 'cv2.Canny(enhanced, threshold1=50, threshold2=150)',
    shortExplanation:
      'Extracts structural boundaries of vehicles and painted bay markings as a supporting occupancy feature.',
    plannedParameters: 'Low: 50, High: 150 (pending dataset calibration)',
    status: 'simulated',
  },
  {
    step: 6,
    key: 'roi',
    name: 'Parking Region of Interest (ROI)',
    moduleRef: 'image_processing/parking_roi.py',
    openCvCall: 'roi_crop = frame[y1:y2, x1:x2]',
    shortExplanation:
      'Isolates each predefined parking bay (P01–P12) using fixed-viewpoint coordinates so bays are evaluated independently.',
    plannedParameters: '12 manually calibrated bounding boxes',
    status: 'simulated',
  },
  {
    step: 7,
    key: 'threshold',
    name: 'Thresholding',
    moduleRef: 'image_processing/segmentation.py',
    openCvCall: 'cv2.adaptiveThreshold(...) / Otsu',
    shortExplanation:
      'Converts each cropped bay region into a binary foreground mask separating potential vehicle pixels from empty pavement.',
    plannedParameters: 'Adaptive Gaussian or Otsu binary threshold',
    status: 'simulated',
  },
  {
    step: 8,
    key: 'morphology',
    name: 'Morphological Operations',
    moduleRef: 'image_processing/segmentation.py',
    openCvCall: 'cv2.morphologyEx(mask, cv2.MORPH_OPEN / CLOSE, kernel)',
    shortExplanation:
      'Applies opening to remove isolated speckle noise and closing to fill small gaps inside vehicle masks.',
    plannedParameters: '3x3 or 5x5 rectangular structuring element',
    status: 'simulated',
  },
  {
    step: 9,
    key: 'features',
    name: 'Feature Extraction',
    moduleRef: 'image_processing/occupancy.py',
    openCvCall: 'cv2.countNonZero(roi_mask) / roi_area',
    shortExplanation:
      'Computes foreground pixel proportion and edge density within each cleaned parking-bay ROI.',
    plannedParameters: 'Foreground ratio + Canny edge density',
    status: 'pending_backend',
  },
  {
    step: 10,
    key: 'classification',
    name: 'Occupancy Classification',
    moduleRef: 'image_processing/occupancy.py',
    openCvCall: 'status = "occupied" if score >= T else "available"',
    shortExplanation:
      'Compares extracted bay features against a calibrated decision threshold to output Occupied (red) or Available (green).',
    plannedParameters: 'Calibrated threshold T (pending labelled evaluation)',
    status: 'pending_backend',
  },
];

export const EVALUATION_METRICS: EvaluationMetric[] = [
  {
    id: 'accuracy',
    label: 'Classification Accuracy',
    value: 'Pending (Sample: --)',
    status: 'pending_evaluation',
    description: 'Proportion of correctly classified parking bays across the labelled test set.',
  },
  {
    id: 'precision',
    label: 'Precision (Occupied)',
    value: 'Pending (Sample: --)',
    status: 'pending_evaluation',
    description: 'Correctly identified occupied bays divided by all bays predicted as occupied.',
  },
  {
    id: 'recall',
    label: 'Recall (Occupied)',
    value: 'Pending (Sample: --)',
    status: 'pending_evaluation',
    description: 'Correctly identified occupied bays divided by all ground-truth occupied bays.',
  },
  {
    id: 'f1',
    label: 'F1-Score',
    value: 'Pending (Sample: --)',
    status: 'pending_evaluation',
    description: 'Harmonic mean of precision and recall on the labelled validation dataset.',
  },
];

export const DEMO_HISTORICAL_RECORDS: HistoricalRecord[] = [
  {
    id: 'RUN-1042',
    timestamp: '2026-12-16 10:15',
    imageName: 'lot_north_morning_01.jpg',
    cameraId: 'CAM-FIXED-01',
    totalBays: 12,
    occupied: 7,
    available: 5,
    occupancyPct: 58.3,
    processingTimeMs: 142,
    source: 'Demonstration',
  },
  {
    id: 'RUN-1041',
    timestamp: '2026-12-16 09:12',
    imageName: 'lot_north_early_02.jpg',
    cameraId: 'CAM-FIXED-01',
    totalBays: 12,
    occupied: 4,
    available: 8,
    occupancyPct: 33.3,
    processingTimeMs: 136,
    source: 'Demonstration',
  },
  {
    id: 'RUN-1040',
    timestamp: '2026-12-15 17:30',
    imageName: 'lot_north_evening_04.jpg',
    cameraId: 'CAM-FIXED-01',
    totalBays: 12,
    occupied: 9,
    available: 3,
    occupancyPct: 75.0,
    processingTimeMs: 158,
    source: 'Demonstration',
  },
  {
    id: 'RUN-1039',
    timestamp: '2026-12-15 12:45',
    imageName: 'lot_north_noon_03.png',
    cameraId: 'CAM-FIXED-01',
    totalBays: 12,
    occupied: 10,
    available: 2,
    occupancyPct: 83.3,
    processingTimeMs: 149,
    source: 'Demonstration',
  },
];
