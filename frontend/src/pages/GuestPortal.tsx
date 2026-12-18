import React, { useState } from 'react';
import {
  MapPin,
  ParkingSquare,
  ShieldCheck,
  Clock,
  Camera,
  X,
  CheckCircle2,
  Info,
} from 'lucide-react';
import { FACULTY_PARKING_ZONES } from '../data/demoData';
import { ParkingImageViewer } from '../components/ParkingImageViewer';
import type { AnalysisResult, UserMode } from '../types';

interface GuestPortalProps {
  zoneResults: Record<string, AnalysisResult>;
  onSwitchMode: (mode: UserMode) => void;
}

export const GuestPortal: React.FC<GuestPortalProps> = ({ zoneResults, onSwitchMode }) => {
  const [selectedZoneId, setSelectedZoneId] = useState<string | null>(FACULTY_PARKING_ZONES[0].id);

  const selectedZone = FACULTY_PARKING_ZONES.find((z) => z.id === selectedZoneId) ?? null;
  const selectedResult = selectedZone ? zoneResults[selectedZone.id] : null;

  const totalCampusBays = FACULTY_PARKING_ZONES.reduce(
    (sum, z) => sum + (zoneResults[z.id]?.totalSpaces ?? 0),
    0
  );
  const totalAvailableBays = FACULTY_PARKING_ZONES.reduce(
    (sum, z) => sum + (zoneResults[z.id]?.availableSpaces ?? 0),
    0
  );

  return (
    <div className="min-h-screen bg-[#F5F7F8] text-[#263238]">
      {/* Guest Top Bar */}
      <header className="border-b border-[#E2E8F0] bg-white">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 lg:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#172B3A] text-white">
              <ParkingSquare className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold leading-tight text-[#172B3A]">ParkVision</div>
              <div className="text-[11px] leading-tight text-[#718096]">
                Guest View · UTeM Campus Parking Availability
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-md border border-[#E2E8F0] bg-[#F5F7F8] px-2.5 py-1 text-xs sm:flex">
              <span className="h-2 w-2 rounded-full bg-[#2E8B57]" />
              <span className="font-medium tabular-nums text-[#263238]">
                {totalAvailableBays} / {totalCampusBays}
              </span>
              <span className="text-[#718096]">bays available</span>
            </div>

            <div className="flex items-center rounded-md border border-[#E2E8F0] bg-[#F5F7F8] p-0.5 text-xs">
              <button
                type="button"
                className="rounded-[4px] bg-[#172B3A] px-2.5 py-1 font-medium text-white"
              >
                Guest View
              </button>
              <button
                type="button"
                onClick={() => onSwitchMode('admin')}
                className="inline-flex items-center gap-1 rounded-[4px] px-2.5 py-1 font-medium text-[#496579] hover:text-[#263238]"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                Admin Mode
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content + Side Panel */}
      <main className="mx-auto max-w-7xl p-4 lg:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs text-[#496579]">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 shrink-0 text-[#172B3A]" />
            <span>
              Select any parking area below to view bay availability in the side panel. Results
              update automatically when an administrator processes a new parking image.
            </span>
          </div>
          <span className="text-[11px] text-[#718096]">No login required</span>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Parking Areas List */}
          <div className="space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#263238]">Campus Parking Areas</h2>
              <span className="text-xs text-[#718096]">
                {FACULTY_PARKING_ZONES.length} monitored zones
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {FACULTY_PARKING_ZONES.map((zone) => {
                const res = zoneResults[zone.id];
                const isSelected = selectedZoneId === zone.id;
                const isAdminUpdated = res && !res.imageName.startsWith('demo_');

                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedZoneId(zone.id)}
                    className={`flex flex-col justify-between rounded-lg border p-4 text-left transition-colors ${
                      isSelected
                        ? 'border-[#172B3A] bg-white ring-1 ring-[#172B3A]'
                        : 'border-[#E2E8F0] bg-white hover:border-[#496579]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172B3A]">
                          <MapPin className="h-3.5 w-3.5 text-[#496579]" />
                          {zone.shortCode}
                        </span>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                            isAdminUpdated
                              ? 'border-[#2E8B57]/30 bg-[#2E8B57]/10 text-[#2E8B57]'
                              : 'border-[#E2E8F0] bg-[#F5F7F8] text-[#718096]'
                          }`}
                        >
                          {isAdminUpdated ? 'Updated by Admin' : 'Demo Data'}
                        </span>
                      </div>

                      <div className="mt-1.5 text-sm font-semibold text-[#263238]">
                        {zone.name.replace(' (Demo)', '')}
                      </div>
                      <div className="mt-0.5 line-clamp-1 text-xs text-[#718096]">
                        {zone.faculty}
                      </div>
                    </div>

                    {res && (
                      <div className="mt-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold tabular-nums text-[#2E8B57]">
                            {res.availableSpaces} available
                          </span>
                          <span className="tabular-nums text-[#718096]">
                            {res.occupiedSpaces} / {res.totalSpaces} occupied
                          </span>
                        </div>

                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                          <div
                            className="h-full bg-[#D9534F] transition-all"
                            style={{ width: `${res.occupancyRate}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Side Panel: Selected Parking Area Information */}
          <aside className="lg:col-span-5">
            {selectedZone && selectedResult ? (
              <div className="sticky top-4 space-y-4 rounded-lg border border-[#E2E8F0] bg-white p-4">
                <div className="flex items-start justify-between gap-2 border-b border-[#E2E8F0] pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-[#172B3A] px-2 py-0.5 text-[11px] font-semibold text-white">
                        {selectedZone.shortCode}
                      </span>
                      <span className="text-xs text-[#718096]">{selectedZone.cameraId}</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-semibold text-[#263238]">
                      {selectedZone.name.replace(' (Demo)', '')}
                    </h3>
                    <p className="text-xs text-[#718096]">{selectedZone.faculty}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedZoneId(null)}
                    className="rounded-md p-1 text-[#718096] hover:bg-[#F5F7F8] hover:text-[#263238]"
                    aria-label="Close parking details"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Live / Demo Status Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 text-[#718096]">
                    <Clock className="h-3.5 w-3.5" />
                    Last updated: <strong className="text-[#263238]">{selectedResult.timestamp}</strong>
                  </span>
                  {!selectedResult.imageName.startsWith('demo_') ? (
                    <span className="inline-flex items-center gap-1 rounded bg-[#2E8B57]/10 px-2 py-0.5 text-[11px] font-medium text-[#2E8B57]">
                      <CheckCircle2 className="h-3 w-3" />
                      Synced from Admin Run
                    </span>
                  ) : (
                    <span className="rounded bg-[#F5F7F8] px-2 py-0.5 text-[11px] font-medium text-[#718096]">
                      Demonstration Preview
                    </span>
                  )}
                </div>

                {/* Summary Counts */}
                <div className="grid grid-cols-3 gap-2.5 text-center">
                  <div className="rounded-md border border-[#2E8B57]/25 bg-[#2E8B57]/8 p-2.5">
                    <div className="text-[11px] text-[#2E8B57]">Available</div>
                    <div className="mt-0.5 text-lg font-semibold tabular-nums text-[#2E8B57]">
                      {selectedResult.availableSpaces}
                    </div>
                  </div>
                  <div className="rounded-md border border-[#D9534F]/25 bg-[#D9534F]/8 p-2.5">
                    <div className="text-[11px] text-[#D9534F]">Occupied</div>
                    <div className="mt-0.5 text-lg font-semibold tabular-nums text-[#D9534F]">
                      {selectedResult.occupiedSpaces}
                    </div>
                  </div>
                  <div className="rounded-md border border-[#E2E8F0] bg-[#F5F7F8] p-2.5">
                    <div className="text-[11px] text-[#718096]">Occupancy</div>
                    <div className="mt-0.5 text-lg font-semibold tabular-nums text-[#263238]">
                      {selectedResult.occupancyRate}%
                    </div>
                  </div>
                </div>

                {/* Annotated Parking Image */}
                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium text-[#263238]">
                      <Camera className="h-3.5 w-3.5 text-[#496579]" />
                      Bay Availability Map
                    </span>
                    <span className="text-[11px] text-[#718096]">
                      {selectedResult.totalSpaces} bays
                    </span>
                  </div>
                  <ParkingImageViewer
                    imageUrl={selectedResult.imageUrl}
                    imageName={selectedResult.imageName}
                    bays={selectedResult.bays}
                    showOverlays={true}
                    compact={true}
                  />
                </div>

                {/* Compact Bay Grid */}
                <div>
                  <div className="mb-2 text-xs font-medium text-[#263238]">Bay-by-Bay Status</div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {selectedResult.bays.map((bay) => {
                      const isOccupied = bay.status === 'occupied';
                      return (
                        <div
                          key={bay.id}
                          className={`rounded border px-2 py-1 text-center text-[11px] font-medium ${
                            isOccupied
                              ? 'border-[#D9534F]/35 bg-[#D9534F]/10 text-[#D9534F]'
                              : 'border-[#2E8B57]/35 bg-[#2E8B57]/10 text-[#2E8B57]'
                          }`}
                        >
                          {bay.label} · {isOccupied ? 'Full' : 'Free'}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-[#CBD5E1] bg-white p-6 text-center">
                <MapPin className="h-6 w-6 text-[#94A3B8]" />
                <p className="mt-2 text-sm font-medium text-[#263238]">
                  Select a parking area
                </p>
                <p className="mt-1 text-xs text-[#718096]">
                  Click any parking zone on the left (such as Parking A) to view available bays in
                  this side panel.
                </p>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
};
