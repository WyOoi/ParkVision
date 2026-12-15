import React, { useRef, useState } from 'react';
import {
  Upload,
  Play,
  AlertCircle,
  CheckCircle2,
  Loader2,
  RotateCcw,
  FlaskConical,
} from 'lucide-react';
import { ParkingImageViewer } from '../components/ParkingImageViewer';
import { validateParkingImage } from '../services/dipPipeline';
import type { AnalysisResult, AppSettings, ParkingBay, ProcessingStatus } from '../types';

interface ParkingMonitorProps {
  settings: AppSettings;
  activeImageUrl: string | null;
  activeImageName: string;
  currentResult: AnalysisResult | null;
  processingStatus: ProcessingStatus;
  errorMessage: string | null;
  onImageSelected: (imageUrl: string, imageName: string, file?: File) => void;
  onLoadSampleImage: () => void;
  onRunProcessing: () => void;
  onClearImage: () => void;
}

const STATUS_DISPLAY: Record<
  ProcessingStatus,
  { label: string; className: string }
> = {
  idle: {
    label: 'Ready for Processing',
    className: 'border-[#E2E8F0] bg-[#F5F7F8] text-[#496579]',
  },
  validating: {
    label: 'Validating Image...',
    className: 'border-[#496579]/30 bg-[#496579]/10 text-[#496579]',
  },
  processing: {
    label: 'Running Simulated Pipeline...',
    className: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  completed: {
    label: 'Simulated Result Ready',
    className: 'border-[#2E8B57]/30 bg-[#2E8B57]/10 text-[#2E8B57]',
  },
  error: {
    label: 'Validation / Processing Error',
    className: 'border-[#D9534F]/30 bg-[#D9534F]/10 text-[#D9534F]',
  },
};

export const ParkingMonitor: React.FC<ParkingMonitorProps> = ({
  settings,
  activeImageUrl,
  activeImageName,
  currentResult,
  processingStatus,
  errorMessage,
  onImageSelected,
  onLoadSampleImage,
  onRunProcessing,
  onClearImage,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [showOverlays, setShowOverlays] = useState(true);
  const [selectedBay, setSelectedBay] = useState<ParkingBay | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    const validation = validateParkingImage(file, settings.maxFileSizeMb);
    if (!validation.valid) {
      setUploadError(validation.error ?? 'Invalid file.');
      return;
    }

    setUploadError(null);
    setSelectedBay(null);

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageSelected(reader.result, file.name, file);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const bays = currentResult?.bays ?? [];
  const occupiedCount = currentResult?.occupiedSpaces ?? 0;
  const availableCount = currentResult?.availableSpaces ?? 0;
  const totalCount = currentResult?.totalSpaces ?? settings.totalParkingSpaces;
  const statusMeta = STATUS_DISPLAY[processingStatus];

  return (
    <div className="space-y-5">
      {/* Control bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white p-3.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,image/jpeg,image/png"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-md bg-[#172B3A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1f394d]"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload Parking Image
          </button>

          <button
            type="button"
            onClick={onRunProcessing}
            disabled={!activeImageUrl || processingStatus === 'processing'}
            className="inline-flex items-center gap-2 rounded-md bg-[#2F855A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#276f4b] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {processingStatus === 'processing' ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
            Process Image
          </button>

          <button
            type="button"
            onClick={onLoadSampleImage}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#263238] hover:bg-[#F5F7F8]"
          >
            Load Sample Scene
          </button>

          {activeImageUrl && (
            <button
              type="button"
              onClick={() => {
                setSelectedBay(null);
                setUploadError(null);
                onClearImage();
              }}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#718096] hover:text-[#263238]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium ${statusMeta.className}`}
          >
            {processingStatus === 'processing' && <Loader2 className="h-3 w-3 animate-spin" />}
            {processingStatus === 'completed' && <CheckCircle2 className="h-3 w-3" />}
            {processingStatus === 'error' && <AlertCircle className="h-3 w-3" />}
            {statusMeta.label}
          </span>
        </div>
      </div>

      {/* Upload / Validation Errors */}
      {(uploadError || errorMessage) && (
        <div className="flex items-start gap-2.5 rounded-lg border border-[#D9534F]/40 bg-[#D9534F]/8 px-4 py-3 text-xs text-[#B91C1C]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <div className="font-semibold">Image Validation Error</div>
            <div className="mt-0.5">{uploadError ?? errorMessage}</div>
          </div>
        </div>
      )}

      {/* Main Monitoring Workspace */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Primary Parking Image Preview */}
        <div
          className={`space-y-3 lg:col-span-8 ${
            isDragging ? 'rounded-lg ring-2 ring-[#172B3A]' : ''
          }`}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <ParkingImageViewer
            imageUrl={activeImageUrl}
            imageName={activeImageName || 'No image selected'}
            bays={bays}
            showOverlays={showOverlays}
            onToggleOverlays={() => setShowOverlays((prev) => !prev)}
            selectedBayId={selectedBay?.id ?? null}
            onSelectBay={(bay) => setSelectedBay(bay)}
            emptyAction={
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#172B3A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1f394d]"
                >
                  <Upload className="h-3.5 w-3.5" />
                  Choose JPG / PNG
                </button>
                <button
                  type="button"
                  onClick={onLoadSampleImage}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#263238] hover:bg-[#F5F7F8]"
                >
                  Use Sample Parking Lot
                </button>
              </div>
            }
          />

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#718096]">
            <span>
              Supported formats: {settings.allowedFormats.join(', ')} · Max {settings.maxFileSizeMb} MB · Drag and drop supported
            </span>
            {currentResult && (
              <span className="inline-flex items-center gap-1.5 rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
                <FlaskConical className="h-3 w-3" />
                {currentResult.sourceMode === 'simulated'
                  ? 'Simulated Frontend Output (OpenCV Backend Not Connected)'
                  : 'Live OpenCV Backend Output'}
              </span>
            )}
          </div>
        </div>

        {/* Right: Occupancy Summary & Bay Inspector */}
        <div className="space-y-4 lg:col-span-4">
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-4">
            <h2 className="text-sm font-semibold text-[#263238]">Occupancy Summary</h2>
            <p className="mt-0.5 text-xs text-[#718096]">
              {currentResult
                ? `Analysed ${currentResult.imageName}`
                : 'Upload and process an image to view bay counts'}
            </p>

            <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
              <div className="rounded-md border border-[#E2E8F0] bg-[#F5F7F8] p-2.5">
                <div className="text-[11px] text-[#718096]">Total</div>
                <div className="mt-0.5 text-lg font-semibold tabular-nums text-[#263238]">
                  {totalCount}
                </div>
              </div>
              <div className="rounded-md border border-[#D9534F]/25 bg-[#D9534F]/8 p-2.5">
                <div className="text-[11px] text-[#D9534F]">Occupied</div>
                <div className="mt-0.5 text-lg font-semibold tabular-nums text-[#D9534F]">
                  {currentResult ? occupiedCount : '—'}
                </div>
              </div>
              <div className="rounded-md border border-[#2E8B57]/25 bg-[#2E8B57]/8 p-2.5">
                <div className="text-[11px] text-[#2E8B57]">Available</div>
                <div className="mt-0.5 text-lg font-semibold tabular-nums text-[#2E8B57]">
                  {currentResult ? availableCount : '—'}
                </div>
              </div>
            </div>

            {currentResult && (
              <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs">
                <span className="text-[#718096]">Occupancy Rate</span>
                <span className="font-semibold tabular-nums text-[#263238]">
                  {currentResult.occupancyRate}% ({currentResult.processingTimeMs} ms)
                </span>
              </div>
            )}
          </div>

          {/* Bay Grid Status */}
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#263238]">Parking Bays</h2>
              <span className="text-[11px] text-[#718096]">Click bay to inspect</span>
            </div>

            {bays.length === 0 ? (
              <div className="mt-3 rounded-md border border-dashed border-[#E2E8F0] bg-[#F5F7F8] p-4 text-center text-xs text-[#718096]">
                No processed bay classifications yet. Click <strong>Process Image</strong> after
                loading an image.
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-4 gap-2">
                {bays.map((bay) => {
                  const isOccupied = bay.status === 'occupied';
                  const isSelected = selectedBay?.id === bay.id;
                  return (
                    <button
                      key={bay.id}
                      type="button"
                      onClick={() => setSelectedBay(bay)}
                      className={`rounded-md border px-2 py-1.5 text-center text-xs font-medium transition-colors ${
                        isOccupied
                          ? 'border-[#D9534F]/40 bg-[#D9534F]/10 text-[#D9534F]'
                          : 'border-[#2E8B57]/40 bg-[#2E8B57]/10 text-[#2E8B57]'
                      } ${isSelected ? 'ring-2 ring-[#172B3A]' : ''}`}
                    >
                      {bay.label}
                    </button>
                  );
                })}
              </div>
            )}

            {selectedBay && (
              <div className="mt-3 rounded-md border border-[#E2E8F0] bg-[#F5F7F8] p-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-[#263238]">
                    Bay {selectedBay.label} Details
                  </span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase text-white ${
                      selectedBay.status === 'occupied' ? 'bg-[#D9534F]' : 'bg-[#2E8B57]'
                    }`}
                  >
                    {selectedBay.status}
                  </span>
                </div>
                <dl className="mt-2 grid grid-cols-2 gap-y-1 text-[11px]">
                  <dt className="text-[#718096]">Foreground Ratio (sim)</dt>
                  <dd className="text-right font-mono text-[#263238]">
                    {(selectedBay.foregroundRatio * 100).toFixed(0)}%
                  </dd>
                  <dt className="text-[#718096]">Edge Density (sim)</dt>
                  <dd className="text-right font-mono text-[#263238]">
                    {(selectedBay.edgeDensity * 100).toFixed(0)}%
                  </dd>
                  <dt className="text-[#718096]">ROI (x, y, w, h)</dt>
                  <dd className="text-right font-mono text-[#263238]">
                    {selectedBay.roi.x.toFixed(0)}%, {selectedBay.roi.y.toFixed(0)}%,{' '}
                    {selectedBay.roi.width.toFixed(0)}%, {selectedBay.roi.height.toFixed(0)}%
                  </dd>
                </dl>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
