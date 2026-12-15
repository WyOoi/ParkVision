import { useMemo, useState } from 'react';
import { DashboardLayout } from './layouts/DashboardLayout';
import { Overview } from './pages/Overview';
import { ParkingMonitor } from './pages/ParkingMonitor';
import { ImageProcessing } from './pages/ImageProcessing';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import {
  DEFAULT_SETTINGS,
  DEMO_ACTIVITY_LOG,
  DEMO_BAYS,
  DEMO_HISTORICAL_RECORDS,
} from './data/demoData';
import { generateSampleParkingLotDataUrl } from './utils/sampleLotImage';
import { runSimulatedParkingAnalysis } from './services/dipPipeline';
import type {
  ActivityLogItem,
  AnalysisResult,
  AppSettings,
  HistoricalRecord,
  PageId,
  ProcessingStatus,
} from './types';

export function App() {
  const [activePage, setActivePage] = useState<PageId>('overview');
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);

  const sampleImageUrl = useMemo(() => generateSampleParkingLotDataUrl(DEMO_BAYS), []);

  const initialDemoResult: AnalysisResult = useMemo(() => {
    const occupied = DEMO_BAYS.filter((b) => b.status === 'occupied').length;
    const available = DEMO_BAYS.length - occupied;
    return {
      id: 'DEMO-01',
      timestamp: '10:15 AM',
      imageName: 'demo_lot_north_01.png',
      imageUrl: sampleImageUrl,
      sourceMode: 'simulated',
      totalSpaces: DEMO_BAYS.length,
      occupiedSpaces: occupied,
      availableSpaces: available,
      occupancyRate: Number(((occupied / DEMO_BAYS.length) * 100).toFixed(1)),
      processingTimeMs: 142,
      bays: DEMO_BAYS,
      notes: 'Demonstration sample scene.',
    };
  }, [sampleImageUrl]);

  const [latestResult, setLatestResult] = useState<AnalysisResult>(initialDemoResult);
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
      setLatestResult(result);
      setProcessingStatus('completed');

      const newActivity: ActivityLogItem = {
        id: `act-${Date.now()}`,
        timestamp: result.timestamp,
        action: 'Simulated Bay Analysis',
        imageName: result.imageName,
        summary: `${result.occupiedSpaces} occupied, ${result.availableSpaces} available (${result.occupancyRate}%)`,
        status: 'completed',
      };
      setActivityLog((prev) => [newActivity, ...prev.slice(0, 7)]);

      const newRecord: HistoricalRecord = {
        id: result.id,
        timestamp: `${new Date().toISOString().slice(0, 10)} ${result.timestamp}`,
        imageName: result.imageName,
        cameraId: settings.cameraId,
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
    setMonitorImageUrl(sampleImageUrl);
    setMonitorImageName('demo_lot_north_01.png');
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
