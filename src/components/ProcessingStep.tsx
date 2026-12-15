import React from 'react';
import type { PipelineStage } from '../types';

interface ProcessingStepProps {
  stage: PipelineStage;
  isSelected: boolean;
  onSelect: () => void;
}

const STATUS_BADGES: Record<PipelineStage['status'], { label: string; className: string }> = {
  ready: {
    label: 'Input Ready',
    className: 'bg-[#2E8B57]/10 text-[#2E8B57] border-[#2E8B57]/30',
  },
  simulated: {
    label: 'Canvas Preview',
    className: 'bg-[#496579]/10 text-[#496579] border-[#496579]/30',
  },
  pending_backend: {
    label: 'OpenCV Pending',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
  },
};

export const ProcessingStep: React.FC<ProcessingStepProps> = ({
  stage,
  isSelected,
  onSelect,
}) => {
  const badge = STATUS_BADGES[stage.status];

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left transition-colors ${
        isSelected
          ? 'border-[#172B3A] bg-[#172B3A]/[0.03]'
          : 'border-[#E2E8F0] bg-white hover:bg-[#F5F7F8]'
      }`}
    >
      <div
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold tabular-nums ${
          isSelected ? 'bg-[#172B3A] text-white' : 'bg-[#F5F7F8] text-[#496579]'
        }`}
      >
        {stage.step}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-sm font-medium text-[#263238]">{stage.name}</span>
          <span
            className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${badge.className}`}
          >
            {badge.label}
          </span>
        </div>
        <p className="mt-1 line-clamp-2 text-xs text-[#718096]">{stage.shortExplanation}</p>
      </div>
    </button>
  );
};
