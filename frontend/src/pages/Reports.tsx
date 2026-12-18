import React, { useMemo, useState } from 'react';
import { Download, AlertTriangle, Search } from 'lucide-react';
import { EVALUATION_METRICS, DEMO_HOURLY_OCCUPANCY } from '../data/demoData';
import { OccupancyDistributionChart, OccupancyTrendChart } from '../components/OccupancyChart';
import { StatCard } from '../components/StatCard';
import type { AnalysisResult, HistoricalRecord } from '../types';

interface ReportsProps {
  latestResult: AnalysisResult;
  history: HistoricalRecord[];
}

export const Reports: React.FC<ReportsProps> = ({ latestResult, history }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return history;
    return history.filter(
      (row) =>
        row.imageName.toLowerCase().includes(q) ||
        row.id.toLowerCase().includes(q) ||
        row.cameraId.toLowerCase().includes(q)
    );
  }, [history, searchQuery]);

  const avgProcessingMs = useMemo(() => {
    if (history.length === 0) return latestResult.processingTimeMs;
    const sum = history.reduce((acc, item) => acc + item.processingTimeMs, 0);
    return Math.round(sum / history.length);
  }, [history, latestResult.processingTimeMs]);

  const handleExportCsv = () => {
    const headers = [
      'Run ID',
      'Timestamp',
      'Image Name',
      'Camera ID',
      'Total Bays',
      'Occupied',
      'Available',
      'Occupancy (%)',
      'Processing Time (ms)',
      'Source',
    ];
    const rows = history.map((r) => [
      r.id,
      r.timestamp,
      r.imageName,
      r.cameraId,
      r.totalBays,
      r.occupied,
      r.available,
      r.occupancyPct,
      r.processingTimeMs,
      r.source,
    ]);

    const csvContent = [headers, ...rows].map((row) => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `parkvision_report_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Header action bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#E2E8F0] bg-white px-4 py-3">
        <div className="flex items-center gap-2 text-xs text-[#496579]">
          <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
          <span>
            <strong className="font-medium text-[#263238]">Evaluation Status:</strong>{' '}
            Classification metrics (Accuracy, Precision, Recall, F1) are placeholders pending
            labelled ground-truth testing.
          </span>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#172B3A] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1f394d]"
        >
          <Download className="h-3.5 w-3.5" />
          Export Report (CSV)
        </button>
      </div>

      {/* Occupancy Summary & Processing Time */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Latest Occupied Bays"
          value={`${latestResult.occupiedSpaces} / ${latestResult.totalSpaces}`}
          sublabel={`${latestResult.occupancyRate}% occupancy`}
          tone="occupied"
          badge="Sample / Sim"
        />
        <StatCard
          label="Latest Available Bays"
          value={`${latestResult.availableSpaces} / ${latestResult.totalSpaces}`}
          sublabel="Open bays in latest run"
          tone="available"
          badge="Sample / Sim"
        />
        <StatCard
          label="Mean Processing Time"
          value={`${avgProcessingMs} ms`}
          sublabel="Simulated frontend timing"
          tone="navy"
          badge="Placeholder"
        />
        <StatCard
          label="Recorded Runs"
          value={history.length}
          sublabel="Demo + current session runs"
          tone="neutral"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 lg:col-span-7">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#263238]">
                Hourly Occupancy Trend (Demonstration)
              </h2>
              <p className="text-xs text-[#718096]">
                Occupied vs available bays across sample daytime intervals
              </p>
            </div>
            <span className="rounded bg-[#F5F7F8] px-2 py-0.5 text-[10px] font-medium text-[#718096]">
              Sample Data
            </span>
          </div>
          <div className="mt-4">
            <OccupancyTrendChart points={DEMO_HOURLY_OCCUPANCY} />
          </div>
        </div>

        <div className="rounded-lg border border-[#E2E8F0] bg-white p-4 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-[#263238]">Occupied vs Available</h2>
              <p className="text-xs text-[#718096]">Latest analysed parking lot breakdown</p>
            </div>
            <span className="rounded bg-[#F5F7F8] px-2 py-0.5 text-[10px] font-medium text-[#718096]">
              Latest Run
            </span>
          </div>
          <div className="mt-4">
            <OccupancyDistributionChart
              occupied={latestResult.occupiedSpaces}
              available={latestResult.availableSpaces}
            />
          </div>
        </div>
      </div>

      {/* Classification Performance Metrics (Placeholders) */}
      <div className="rounded-lg border border-[#E2E8F0] bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-sm font-semibold text-[#263238]">
              Classification Performance Metrics
            </h2>
            <p className="text-xs text-[#718096]">
              Will be populated after running the OpenCV pipeline against manually labelled ground-truth images
            </p>
          </div>
          <span className="rounded border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-800">
            Pending Evaluation
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {EVALUATION_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="rounded-md border border-[#E2E8F0] bg-[#F5F7F8] p-3"
            >
              <div className="text-xs font-medium text-[#496579]">{metric.label}</div>
              <div className="mt-1 text-base font-semibold text-[#263238]">{metric.value}</div>
              <p className="mt-1 text-[11px] leading-snug text-[#718096]">{metric.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Historical Analysis Table */}
      <div className="rounded-lg border border-[#E2E8F0] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3">
          <div>
            <h2 className="text-sm font-semibold text-[#263238]">Historical Analysis Log</h2>
            <p className="text-xs text-[#718096]">
              Combined demonstration dataset and current-session simulated runs
            </p>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#718096]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by image or run ID..."
              className="w-56 rounded-md border border-[#E2E8F0] bg-[#F5F7F8] py-1.5 pr-3 pl-8 text-xs text-[#263238] placeholder-[#718096] focus:border-[#172B3A] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E2E8F0] bg-[#F5F7F8] text-[11px] font-semibold uppercase tracking-wider text-[#718096]">
                <th className="px-4 py-2.5">Run ID</th>
                <th className="px-4 py-2.5">Timestamp</th>
                <th className="px-4 py-2.5">Image File</th>
                <th className="px-4 py-2.5">Camera</th>
                <th className="px-4 py-2.5 text-right">Occupied</th>
                <th className="px-4 py-2.5 text-right">Available</th>
                <th className="px-4 py-2.5 text-right">Occupancy</th>
                <th className="px-4 py-2.5 text-right">Time</th>
                <th className="px-4 py-2.5">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredHistory.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-4 py-8 text-center text-[#718096]">
                    No analysis records match "{searchQuery}".
                  </td>
                </tr>
              ) : (
                filteredHistory.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F5F7F8]/60">
                    <td className="px-4 py-2.5 font-mono font-medium text-[#172B3A]">{row.id}</td>
                    <td className="px-4 py-2.5 text-[#718096]">{row.timestamp}</td>
                    <td className="px-4 py-2.5 font-mono text-[#263238]">{row.imageName}</td>
                    <td className="px-4 py-2.5 text-[#718096]">{row.cameraId}</td>
                    <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#D9534F]">
                      {row.occupied}
                    </td>
                    <td className="px-4 py-2.5 text-right font-medium tabular-nums text-[#2E8B57]">
                      {row.available}
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-[#263238]">
                      {row.occupancyPct}%
                    </td>
                    <td className="px-4 py-2.5 text-right tabular-nums text-[#718096]">
                      {row.processingTimeMs} ms
                    </td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-medium ${
                          row.source === 'Simulated'
                            ? 'border-[#2E8B57]/30 bg-[#2E8B57]/10 text-[#2E8B57]'
                            : 'border-[#E2E8F0] bg-[#F5F7F8] text-[#496579]'
                        }`}
                      >
                        {row.source}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
