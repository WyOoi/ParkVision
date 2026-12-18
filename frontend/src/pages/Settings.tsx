import React, { useEffect, useState } from 'react';
import { Save, Check } from 'lucide-react';
import type { AppSettings } from '../types';

interface SettingsProps {
  settings: AppSettings;
  onSaveSettings: (next: AppSettings) => void;
}

export const Settings: React.FC<SettingsProps> = ({ settings, onSaveSettings }) => {
  const [form, setForm] = useState<AppSettings>(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left column: Parking Area & ROI Configuration */}
        <div className="space-y-5 lg:col-span-7">
          <section className="rounded-lg border border-[#E2E8F0] bg-white p-4">
            <h2 className="text-sm font-semibold text-[#263238]">Parking Area Configuration</h2>
            <p className="mt-0.5 text-xs text-[#718096]">
              Fixed-viewpoint site metadata and parking bay count
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-[#263238]">
                  Parking Site Name
                </label>
                <input
                  type="text"
                  value={form.siteName}
                  onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                  className="mt-1 w-full rounded-md border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#263238]">
                  Camera Viewpoint ID
                </label>
                <input
                  type="text"
                  value={form.cameraId}
                  onChange={(e) => setForm({ ...form, cameraId: e.target.value })}
                  className="mt-1 w-full rounded-md border border-[#E2E8F0] font-mono text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#263238]">
                  Number of Parking Spaces
                </label>
                <input
                  type="number"
                  min={4}
                  max={24}
                  value={form.totalParkingSpaces}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      totalParkingSpaces: Math.max(4, Math.min(24, Number(e.target.value) || 12)),
                    })
                  }
                  className="mt-1 w-full rounded-md border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#263238]">Bay Label Prefix</label>
                <input
                  type="text"
                  maxLength={3}
                  value={form.bayPrefix}
                  onChange={(e) => setForm({ ...form, bayPrefix: e.target.value.toUpperCase() || 'P' })}
                  className="mt-1 w-full rounded-md border border-[#E2E8F0] font-mono text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-xs font-medium text-[#263238]">
                Fixed Viewpoint Notes
              </label>
              <textarea
                rows={2}
                value={form.fixedViewpointNote}
                onChange={(e) => setForm({ ...form, fixedViewpointNote: e.target.value })}
                className="mt-1 w-full rounded-md border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
              />
            </div>
          </section>

          <section className="rounded-lg border border-[#E2E8F0] bg-white p-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-[#263238]">
                  ROI Configuration (Placeholder)
                </h2>
                <p className="mt-0.5 text-xs text-[#718096]">
                  Coordinate convention shared with Python/OpenCV `parking_roi.py`
                </p>
              </div>
              <span className="rounded border border-[#E2E8F0] bg-[#F5F7F8] px-2 py-0.5 text-[10px] font-medium text-[#496579]">
                Backend Schema
              </span>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-medium text-[#263238]">
                  Coordinate Format
                </label>
                <select
                  value={form.roiFormat}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      roiFormat: e.target.value as AppSettings['roiFormat'],
                    })
                  }
                  className="mt-1 w-full rounded-md border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
                >
                  <option value="normalized_rect">
                    Normalized Rectangles (x%, y%, width%, height%)
                  </option>
                  <option value="polygon_json">
                    Polygon Coordinates JSON (4-point perspective bays)
                  </option>
                </select>
              </div>

              <div className="rounded-md border border-dashed border-[#CBD5E1] bg-[#F5F7F8] p-3 text-xs text-[#718096]">
                Interactive ROI drawing tool will be linked once the reference parking-lot
                calibration image is finalised by the DIP team.
              </div>
            </div>
          </section>
        </div>

        {/* Right column: Upload Preferences & Application Info */}
        <div className="space-y-5 lg:col-span-5">
          <section className="rounded-lg border border-[#E2E8F0] bg-white p-4">
            <h2 className="text-sm font-semibold text-[#263238]">Image Upload Preferences</h2>
            <p className="mt-0.5 text-xs text-[#718096]">
              Validation rules and Flask/OpenCV API integration endpoint
            </p>

            <div className="mt-4 space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#263238]">
                  Maximum Upload Size (MB)
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={form.maxFileSizeMb}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      maxFileSizeMb: Math.max(1, Math.min(50, Number(e.target.value) || 10)),
                    })
                  }
                  className="mt-1 w-full rounded-md border border-[#E2E8F0] px-3 py-1.5 text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#263238]">
                  Flask / OpenCV Endpoint URL
                </label>
                <input
                  type="text"
                  value={form.backendUrl}
                  onChange={(e) => setForm({ ...form, backendUrl: e.target.value })}
                  className="mt-1 w-full rounded-md border border-[#E2E8F0] font-mono text-xs text-[#263238] focus:border-[#172B3A] focus:outline-none"
                />
                <p className="mt-1 text-[11px] text-[#718096]">
                  Used when connecting `submitToOpenCvBackend()` in `src/services/dipPipeline.ts`.
                </p>
              </div>

              <label className="flex items-center gap-2.5 text-xs text-[#263238]">
                <input
                  type="checkbox"
                  checked={form.autoProcessOnUpload}
                  onChange={(e) => setForm({ ...form, autoProcessOnUpload: e.target.checked })}
                  className="h-4 w-4 rounded border-[#CBD5E1] text-[#172B3A]"
                />
                <span>Automatically run simulated analysis when an image is uploaded</span>
              </label>
            </div>
          </section>

          <section className="rounded-lg border border-[#E2E8F0] bg-white p-4">
            <h2 className="text-sm font-semibold text-[#263238]">Application Information</h2>
            <dl className="mt-3 space-y-2 text-xs">
              <div className="flex justify-between">
                <dt className="text-[#718096]">Product</dt>
                <dd className="font-medium text-[#263238]">ParkVision</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#718096]">Version</dt>
                <dd className="font-mono text-[#263238]">0.1.0-prototype</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#718096]">Course Context</dt>
                <dd className="text-[#263238]">BERR4723 Digital Image Processing</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#718096]">Processing Mode</dt>
                <dd className="text-amber-700">Frontend Simulation (OpenCV Pending)</dd>
              </div>
            </dl>
          </section>

          <div className="flex items-center justify-end gap-3">
            {saved && (
              <span className="inline-flex items-center gap-1 text-xs font-medium text-[#2E8B57]">
                <Check className="h-3.5 w-3.5" />
                Settings saved
              </span>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-md bg-[#172B3A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1f394d]"
            >
              <Save className="h-3.5 w-3.5" />
              Save Configuration
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
