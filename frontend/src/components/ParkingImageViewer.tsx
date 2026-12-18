import React from 'react';
import { ImageIcon, Eye, EyeOff } from 'lucide-react';
import type { ParkingBay } from '../types';

interface ParkingImageViewerProps {
  imageUrl: string | null;
  imageName: string;
  bays: ParkingBay[];
  showOverlays: boolean;
  onToggleOverlays?: () => void;
  selectedBayId?: string | null;
  onSelectBay?: (bay: ParkingBay) => void;
  emptyAction?: React.ReactNode;
  compact?: boolean;
}

export const ParkingImageViewer: React.FC<ParkingImageViewerProps> = ({
  imageUrl,
  imageName,
  bays,
  showOverlays,
  onToggleOverlays,
  selectedBayId,
  onSelectBay,
  emptyAction,
  compact = false,
}) => {
  if (!imageUrl) {
    return (
      <div
        className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-[#F5F7F8] px-6 text-center ${
          compact ? 'h-64' : 'h-96'
        }`}
      >
        <div className="flex h-11 w-11 items-center justify-center rounded-md border border-[#E2E8F0] bg-white text-[#496579]">
          <ImageIcon className="h-5 w-5" />
        </div>
        <p className="mt-3 text-sm font-medium text-[#263238]">No parking-area image loaded</p>
        <p className="mt-1 max-w-sm text-xs text-[#718096]">
          Upload a JPG, JPEG, or PNG image captured from a fixed parking-lot viewpoint, or load the
          sample scene to inspect bay overlays.
        </p>
        {emptyAction && <div className="mt-4">{emptyAction}</div>}
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-[#E2E8F0] bg-white">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#F5F7F8] px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-medium text-[#263238]">{imageName}</span>
          <span className="text-[#718096]">· {bays.length} configured ROIs</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-3 text-[11px] text-[#718096]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#D9534F]" />
              Occupied
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#2E8B57]" />
              Available
            </span>
          </div>

          {onToggleOverlays && (
            <button
              type="button"
              onClick={onToggleOverlays}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#263238] hover:bg-[#F5F7F8]"
            >
              {showOverlays ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 text-[#718096]" />
                  Hide ROIs
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-[#718096]" />
                  Show ROIs
                </>
              )}
            </button>
          )}
        </div>
      </div>

      <div className="relative w-full bg-[#1E293B]">
        <img
          src={imageUrl}
          alt={imageName}
          className={`block w-full object-contain ${compact ? 'max-h-72' : 'max-h-[520px]'}`}
        />

        {showOverlays &&
          bays.map((bay) => {
            const isOccupied = bay.status === 'occupied';
            const isSelected = selectedBayId === bay.id;
            return (
              <button
                key={bay.id}
                type="button"
                onClick={() => onSelectBay?.(bay)}
                title={`${bay.label}: ${bay.status.toUpperCase()} (FG: ${(bay.foregroundRatio * 100).toFixed(0)}%)`}
                style={{
                  left: `${bay.roi.x}%`,
                  top: `${bay.roi.y}%`,
                  width: `${bay.roi.width}%`,
                  height: `${bay.roi.height}%`,
                }}
                className={`group absolute flex flex-col items-start justify-between rounded-[4px] border-2 p-1 text-left transition-colors ${
                  isOccupied
                    ? 'border-[#D9534F] bg-[#D9534F]/22 hover:bg-[#D9534F]/32'
                    : 'border-[#2E8B57] bg-[#2E8B57]/20 hover:bg-[#2E8B57]/30'
                } ${isSelected ? 'ring-2 ring-white ring-offset-1 ring-offset-[#172B3A]' : ''}`}
              >
                <span
                  className={`rounded px-1 py-0.5 text-[10px] font-semibold leading-none text-white ${
                    isOccupied ? 'bg-[#D9534F]' : 'bg-[#2E8B57]'
                  }`}
                >
                  {bay.label}
                </span>
              </button>
            );
          })}
      </div>
    </div>
  );
};
