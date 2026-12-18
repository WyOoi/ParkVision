import React, { useEffect, useState } from 'react';
import { Code2, FlaskConical, ImageIcon, ArrowRight } from 'lucide-react';
import { PIPELINE_STAGES } from '../data/demoData';
import { ProcessingStep } from '../components/ProcessingStep';
import { renderStagePreviewCanvas } from '../services/dipPipeline';
import type { PageId, ParkingBay, PipelineStage } from '../types';

interface ImageProcessingProps {
  activeImageUrl: string | null;
  activeImageName: string;
  bays: ParkingBay[];
  onNavigate: (page: PageId) => void;
}

export const ImageProcessing: React.FC<ImageProcessingProps> = ({
  activeImageUrl,
  activeImageName,
  bays,
  onNavigate,
}) => {
  const [selectedStage, setSelectedStage] = useState<PipelineStage>(PIPELINE_STAGES[0]);
  const [stagePreviewUrl, setStagePreviewUrl] = useState<string | null>(null);
  const [isRendering, setIsRendering] = useState(false);

  useEffect(() => {
    let cancelled = false;
    if (!activeImageUrl) {
      setStagePreviewUrl(null);
      return;
    }

    setIsRendering(true);
    renderStagePreviewCanvas(activeImageUrl, selectedStage.key, bays).then((url) => {
      if (!cancelled) {
        setStagePreviewUrl(url);
        setIsRendering(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [activeImageUrl, selectedStage.key, bays]);

  return (
    <div className="space-y-5">
      {/* Scope & Backend Notice */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3 text-xs">
        <div className="flex items-center gap-2 text-[#496579]">
          <FlaskConical className="h-4 w-4 shrink-0 text-[#172B3A]" />
          <span>
            <strong className="font-medium text-[#263238]">10-Stage DIP Pipeline:</strong> Stage
            outputs shown here are{' '}
            <strong className="font-medium text-[#263238]">
              labelled frontend canvas placeholders
            </strong>{' '}
            until the Python/OpenCV backend modules are connected.
          </span>
        </div>
        {!activeImageUrl && (
          <button
            type="button"
            onClick={() => onNavigate('monitor')}
            className="inline-flex items-center gap-1 font-medium text-[#172B3A] hover:underline"
          >
            Load an image in Parking Monitor
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Horizontal Pipeline Stepper */}
      <div className="overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white p-3">
        <div className="flex min-w-max items-center gap-1.5">
          {PIPELINE_STAGES.map((stage, index) => {
            const isActive = selectedStage.step === stage.step;
            return (
              <React.Fragment key={stage.key}>
                <button
                  type="button"
                  onClick={() => setSelectedStage(stage)}
                  className={`flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-[#172B3A] text-white'
                      : 'bg-[#F5F7F8] text-[#496579] hover:bg-[#E2E8F0]/70 hover:text-[#263238]'
                  }`}
                >
                  <span className="tabular-nums">{stage.step}.</span>
                  <span>{stage.name}</span>
                </button>
                {index < PIPELINE_STAGES.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#CBD5E1]" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Main Split: Stage List + Side-by-Side Comparison */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2 lg:col-span-4">
          {PIPELINE_STAGES.map((stage) => (
            <ProcessingStep
              key={stage.key}
              stage={stage}
              isSelected={selectedStage.step === stage.step}
              onSelect={() => setSelectedStage(stage)}
            />
          ))}
        </div>

        <div className="space-y-4 lg:col-span-8">
          {/* Selected Stage Metadata */}
          <div className="rounded-lg border border-[#E2E8F0] bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="text-xs font-medium text-[#496579]">
                  Stage {selectedStage.step} of {PIPELINE_STAGES.length}
                </div>
                <h2 className="mt-0.5 text-base font-semibold text-[#263238]">
                  {selectedStage.name}
                </h2>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F5F7F8] px-2.5 py-1 font-mono text-[11px] text-[#496579]">
                <Code2 className="h-3.5 w-3.5" />
                {selectedStage.moduleRef}
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[#263238]">
              {selectedStage.shortExplanation}
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-3 text-xs sm:grid-cols-2">
              <div>
                <div className="text-[11px] font-medium text-[#718096]">Planned OpenCV Operation</div>
                <code className="mt-0.5 block rounded bg-[#F5F7F8] px-2 py-1 font-mono text-[11px] text-[#172B3A]">
                  {selectedStage.openCvCall}
                </code>
              </div>
              <div>
                <div className="text-[11px] font-medium text-[#718096]">Parameter Notes</div>
                <div className="mt-0.5 rounded bg-[#F5F7F8] px-2 py-1 text-[11px] text-[#263238]">
                  {selectedStage.plannedParameters}
                </div>
              </div>
            </div>
          </div>

          {/* Side-by-Side Comparison */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white">
              <div className="border-b border-[#E2E8F0] bg-[#F5F7F8] px-3 py-2 text-xs font-medium text-[#263238]">
                Input: Original Image ({activeImageName || 'None'})
              </div>
              {activeImageUrl ? (
                <img
                  src={activeImageUrl}
                  alt="Original parking input"
                  className="h-64 w-full bg-[#1E293B] object-contain"
                />
              ) : (
                <div className="flex h-64 flex-col items-center justify-center bg-[#F5F7F8] p-4 text-center text-xs text-[#718096]">
                  <ImageIcon className="mb-2 h-5 w-5 text-[#94A3B8]" />
                  No input image loaded
                </div>
              )}
            </div>

            <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F5F7F8] px-3 py-2 text-xs">
                <span className="font-medium text-[#263238]">
                  Stage {selectedStage.step}: {selectedStage.name}
                </span>
                <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-amber-800">
                  Placeholder
                </span>
              </div>
              {activeImageUrl && stagePreviewUrl ? (
                <div className="relative">
                  <img
                    src={stagePreviewUrl}
                    alt={`${selectedStage.name} preview`}
                    className={`h-64 w-full bg-[#1E293B] object-contain ${
                      isRendering ? 'opacity-60' : 'opacity-100'
                    }`}
                  />
                  <div className="border-t border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] text-[#718096]">
                    Frontend canvas approximation — replace with OpenCV output from{' '}
                    <code className="font-mono text-[#496579]">{selectedStage.moduleRef}</code>
                  </div>
                </div>
              ) : (
                <div className="flex h-64 flex-col items-center justify-center bg-[#F5F7F8] p-4 text-center text-xs text-[#718096]">
                  <FlaskConical className="mb-2 h-5 w-5 text-[#94A3B8]" />
                  Stage output placeholder will render once an image is loaded
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
