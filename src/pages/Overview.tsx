import React from 'react';
import { ArrowRight, Info, Clock } from 'lucide-react';
import { StatCard } from '../components/StatCard';
import { ParkingImageViewer } from '../components/ParkingImageViewer';
import { OccupancyDistributionChart } from '../components/OccupancyChart';
import type { ActivityLogItem, AnalysisResult, PageId } from '../types';

interface OverviewProps {
  latestResult: AnalysisResult;
  activityLog: ActivityLogItem[];
  onNavigate: (page: PageId) => void;
}

export const Overview: React.FC<OverviewProps> = ({
  latestResult,
  activityLog,
  onNavigate,
}) => {
  const isDemo = latestResult.imageName.startsWith('demo_');

  return (
    <div className="space-y-5">
      {/* Demonstration data notice */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 text-[#496579]">
          <Info className="h-4 w-4 shrink-0 text-[#172B3A]" />
          <span>
            <strong className="font-medium text-[#263238]">Demonstration Mode:</strong> Metrics
            and activity below reflect{' '}
            {isDemo ? 'sample demonstration data' : 'your latest simulated frontend run'} until
            the Flask/OpenCV backend is connected.
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('monitor')}
          className="inline-flex items-center gap-1 font-medium text-[#172B3A] hover:underline"
        >
          Open Parking Monitor
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Parking Spaces"
          value={latestResult.totalSpaces}
          sublabel="Fixed-viewpoint configured bays"
          tone="navy"
          badge={isDemo ? 'Demo' : 'Simulated'}
        />
        <StatCard
          label="Occupied Spaces"
          value={latestResult.occupiedSpaces}
          sublabel="Detected vehicle presence"
          tone="occupied"
          badge={isDemo ? 'Demo' : 'Simulated'}
        />
        <StatCard
          label="Available Spaces"
          value={latestResult.availableSpaces}
          sublabel="Ready for incoming vehicles"
          tone="available"
          badge={isDemo ? 'Demo' : 'Simulated'}
        />
        <StatCard
          label="Occupancy Rate"
          value={`${latestResult.occupancyRate}%`}
          sublabel={`Processed in ${latestResult.processingTimeMs} ms`}
          tone="neutral"
          badge={isDemo ? 'Demo' : 'Simulated'}
        />
      </div>

      {/* Main content grid: Latest Image + Distribution Chart */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="space-y-2.5 lg:col-span-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#263238]">
                Latest Analysed Parking Image
              </h2>
              <p className="text-xs text-[#718096]">
                {isDemo ? 'Sample lot scene' : 'Uploaded scene'} · Updated {latestResult.timestamp}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('monitor')}
              className="rounded-md border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#263238] hover:bg-[#F5F7F8]"
            >
              Inspect Bays
            </button>
          </div>

          <ParkingImageViewer
            imageUrl={latestResult.imageUrl}
            imageName={latestResult.imageName}
            bays={latestResult.bays}
            showOverlays={true}
            compact={true}
          />
        </div>

        <div className="flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-white p-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#263238]">Occupancy Distribution</h2>
              <span className="rounded bg-[#F5F7F8] px-1.5 py-0.5 text-[10px] font-medium text-[#718096]">
                {isDemo ? 'Demo Data' : 'Simulated'}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#718096]">
              Proportion of occupied vs available bays
            </p>
            <div className="mt-4">
              <OccupancyDistributionChart
                occupied={latestResult.occupiedSpaces}
                available={latestResult.availableSpaces}
              />
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#E2E8F0] pt-3 text-xs">
            <div>
              <span className="text-[#718096]">Occupied</span>
              <div className="font-semibold tabular-nums text-[#D9534F]">
                {latestResult.occupiedSpaces} bays
              </div>
            </div>
            <div>
              <span className="text-[#718096]">Available</span>
              <div className="font-semibold tabular-nums text-[#2E8B57]">
                {latestResult.availableSpaces} bays
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Image-Processing Activity */}
      <div className="rounded-lg border border-[#E2E8F0] bg-white">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold text-[#263238]">
              Recent Image-Processing Activity
            </h2>
            <p className="text-xs text-[#718096]">
              Session log and demonstration runs (not connected to persistent database yet)
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('reports')}
            className="text-xs font-medium text-[#496579] hover:text-[#172B3A] hover:underline"
          >
            View full history
          </button>
        </div>

        <div className="divide-y divide-[#E2E8F0]">
          {activityLog.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs"
            >
              <div className="flex items-center gap-3">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#718096]" />
                <div>
                  <span className="font-medium text-[#263238]">{item.action}</span>
                  <span className="mx-1.5 text-[#CBD5E1]">·</span>
                  <span className="font-mono text-[11px] text-[#496579]">{item.imageName}</span>
                  <div className="text-[#718096]">{item.summary}</div>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                    item.status === 'warning'
                      ? 'border-amber-200 bg-amber-50 text-amber-800'
                      : item.status === 'completed'
                      ? 'border-[#2E8B57]/30 bg-[#2E8B57]/10 text-[#2E8B57]'
                      : 'border-[#E2E8F0] bg-[#F5F7F8] text-[#496579]'
                  }`}
                >
                  {item.status === 'warning'
                    ? 'Review Note'
                    : item.status === 'completed'
                    ? 'Simulated Run'
                    : 'Demo Entry'}
                </span>
                <span className="text-[#718096]">{item.timestamp}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
