import { useEffect, useMemo, useState } from 'react';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Overview } from './pages/Overview';
import { ParkingMonitor } from './pages/ParkingMonitor';
import { ImageProcessing } from './pages/ImageProcessing';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { GuestPortal } from './pages/GuestPortal';
import {
  DEFAULT_SETTINGS,
  DEMO_ACTIVITY_LOG,
  DEMO_BAYS,
  DEMO_HISTORICAL_RECORDS,
  FACULTY_PARKING_ZONES,
} from './data/demoData';
import { generateSampleParkingLotDataUrl } from './utils/sampleLotImage';
import { runSimulatedParkingAnalysis } from './services/dipPipeline';
import type {
  ActivityLogItem,
  AnalysisResult,
  AppSettings,
  HistoricalRecord,
  PageId,
  ParkingBay,
  ProcessingStatus,
  UserMode,
} from './types';

const STORAGE_KEY = 'parkvision_zone_results_v1';

function buildInitialZoneResults(): Record<string, AnalysisResult> {
  const initial: Record<string, AnalysisResult> = {};

  FACULTY_PARKING_ZONES.forEach((zone) => {
    const bays: ParkingBay[] = DEMO_BAYS.map((bay, idx) => {
      const occupied = zone.defaultOccupiedIndices.includes(idx);
      return {
        ...bay,
        id: `${zone.id}-${bay.id}`,
        status: occupied ? 'occupied' : 'available',
        foregroundRatio: occupied ? 0.66 : 0.08,
        edgeDensity: occupied ? 0.24 : 0.04,
      };
    });

    const occupiedSpaces = bays.filter((b) => b.status === 'occupied').length;
    const availableSpaces = bays.length - occupiedSpaces;
    const imageUrl = generateSampleParkingLotDataUrl(bays);

    initial[zone.id] = {
      id: `DEMO-${zone.id.toUpperCase()}`,
      timestamp: '10:15 AM',
      imageName: `demo_${zone.id}.png`,
      imageUrl,
      sourceMode: 'simulated',
      totalSpaces: bays.length,
      occupiedSpaces,
      availableSpaces,
      occupancyRate: Number(((occupiedSpaces / bays.length) * 100).toFixed(1)),
      processingTimeMs: 142,
      bays,
      notes: `Demonstration sample scene for ${zone.shortCode}.`,
    };
  });

  return initial;
}

export function App() {
  const [userMode, setUserMode] = useState<UserMode>('guest');
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const defaultZoneResults = useMemo(() => buildInitialZoneResults(), []);

  const [zoneResults, setZoneResults] = useState<Record<string, AnalysisResult>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultZoneResults, ...(JSON.parse(saved) as Record<string, AnalysisResult>) };
      }
    } catch {
      // Ignore storage errors and fall back to defaults
    }
    return defaultZoneResults;
  });

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setZoneResults({
            ...defaultZoneResults,
            ...(JSON.parse(e.newValue) as Record<string, AnalysisResult>),
          });
        } catch {
          // Ignore malformed storage updates
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [defaultZoneResults]);

  const activeZone =
    FACULTY_PARKING_ZONES.find((z) => z.name === settings.siteName) ?? FACULTY_PARKING_ZONES[0];
  const latestResult = zoneResults[activeZone.id] ?? defaultZoneResults[FACULTY_PARKING_ZONES[0].id];

  const [monitorImageUrl, setMonitorImageUrl] = useState<string | null>(null);
  const [monitorImageName, setMonitorImageName] = useState<string>('');
  const [monitorResult, setMonitorResult] = useState<AnalysisResult | null>(null);
  const [processingStatus, setProcessingStatus] = useState<ProcessingStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [activityLog, setActivityLog] = useState<ActivityLogItem[]>(DEMO_ACTIVITY_LOG);
  const [history, setHistory] = useState<HistoricalRecord[]>(DEMO_HISTORICAL_RECORDS);

  const executeSimulation = async (imageUrl: string, imageName: string) => {
    setProcessingStatus('processing');
    setErrorMessage(null);
    try {
      const result = await runSimulatedParkingAnalysis(
        imageUrl,
        imageName,
        settings.totalParkingSpaces,
        settings.bayPrefix
      );
      setMonitorResult(result);
      setProcessingStatus('completed');

      setZoneResults((prev) => {
        const next = { ...prev, [activeZone.id]: result };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore quota errors if uploaded image is large
        }
        return next;
      });

      const newActivity: ActivityLogItem = {
        id: `act-${Date.now()}`,
        timestamp: result.timestamp,
        action: `Simulated Bay Analysis (${activeZone.shortCode})`,
        imageName: result.imageName,
        summary: `${result.occupiedSpaces} occupied, ${result.availableSpaces} available (${result.occupancyRate}%)`,
        status: 'completed',
      };
      setActivityLog((prev) => [newActivity, ...prev.slice(0, 7)]);

      const newRecord: HistoricalRecord = {
        id: result.id,
        timestamp: `${new Date().toISOString().slice(0, 10)} ${result.timestamp}`,
        imageName: result.imageName,
        cameraId: activeZone.cameraId,
        totalBays: result.totalSpaces,
        occupied: result.occupiedSpaces,
        available: result.availableSpaces,
        occupancyPct: result.occupancyRate,
        processingTimeMs: result.processingTimeMs,
        source: 'Simulated',
      };
      setHistory((prev) => [newRecord, ...prev]);
    } catch (err) {
      setProcessingStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Failed to process image.');
    }
  };

  const handleImageSelected = (imageUrl: string, imageName: string) => {
    setMonitorImageUrl(imageUrl);
    setMonitorImageName(imageName);
    setMonitorResult(null);
    setErrorMessage(null);
    setProcessingStatus('idle');

    if (settings.autoProcessOnUpload) {
      void executeSimulation(imageUrl, imageName);
    }
  };

  const handleLoadSample = () => {
    const sampleUrl = latestResult.imageUrl;
    setMonitorImageUrl(sampleUrl);
    setMonitorImageName(`sample_${activeZone.id}.png`);
    setMonitorResult(null);
    setErrorMessage(null);
    setProcessingStatus('idle');
  };

  const handleClearImage = () => {
    setMonitorImageUrl(null);
    setMonitorImageName('');
    setMonitorResult(null);
    setErrorMessage(null);
    setProcessingStatus('idle');
  };

  if (userMode === 'guest') {
    return <GuestPortal zoneResults={zoneResults} onSwitchMode={setUserMode} />;
  }

  const processingImageUrl = monitorImageUrl ?? latestResult.imageUrl;
  const processingImageName = monitorImageUrl ? monitorImageName : latestResult.imageName;
  const processingBays = monitorResult?.bays ?? latestResult.bays;

  return (
    <DashboardLayout
      activePage={activePage}
      onNavigate={setActivePage}
      siteName={settings.siteName}
      onChangeSiteName={(siteName) =>
        setSettings((prev) => ({
          ...prev,
          siteName,
        }))
      }
      onSwitchMode={setUserMode}
    >
      {activePage === 'overview' && (
        <Overview
          latestResult={latestResult}
          activityLog={activityLog}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'monitor' && (
        <ParkingMonitor
          settings={settings}
          activeImageUrl={monitorImageUrl}
          activeImageName={monitorImageName}
          currentResult={monitorResult}
          processingStatus={processingStatus}
          errorMessage={errorMessage}
          onImageSelected={handleImageSelected}
          onLoadSampleImage={handleLoadSample}
          onRunProcessing={() => {
            if (monitorImageUrl) {
              void executeSimulation(monitorImageUrl, monitorImageName);
            }
          }}
          onClearImage={handleClearImage}
        />
      )}

      {activePage === 'processing' && (
        <ImageProcessing
          activeImageUrl={processingImageUrl}
          activeImageName={processingImageName}
          bays={processingBays}
          onNavigate={setActivePage}
        />
      )}

      {activePage === 'reports' && (
        <Reports latestResult={latestResult} history={history} />
      )}

      {activePage === 'settings' && (
        <Settings settings={settings} onSaveSettings={setSettings} />
      )}
    </DashboardLayout>
  );
}

export default App;
