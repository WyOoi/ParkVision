import React from 'react';
import {
  LayoutDashboard,
  Camera,
  SlidersHorizontal,
  BarChart3,
  Settings,
  X,
  ParkingSquare,
} from 'lucide-react';
import type { PageId } from '../types';

interface SidebarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: { id: PageId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'monitor', label: 'Parking Monitor', icon: Camera },
  { id: 'processing', label: 'Image Processing', icon: SlidersHorizontal },
  { id: 'reports', label: 'Analysis & Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onNavigate,
  mobileOpen,
  onCloseMobile,
}) => {
  const handleSelect = (page: PageId) => {
    onNavigate(page);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-60 flex-col bg-[#172B3A] text-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header */}
        <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-[#2F855A] text-white">
              <ParkingSquare className="h-4 w-4" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-tight text-white">ParkVision</div>
              <div className="text-[11px] text-slate-300">Occupancy Monitor</div>
            </div>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-md p-1 text-slate-300 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
          <div className="px-2 pb-1.5 text-[11px] font-medium uppercase tracking-wider text-slate-400">
            Operations
          </div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-left text-[13.5px] font-medium transition-colors ${
                  isActive
                    ? 'bg-[#496579]/55 text-white'
                    : 'text-slate-300 hover:bg-white/8 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* System status footer */}
        <div className="border-t border-white/10 px-4 py-3 text-xs text-slate-300">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">DIP Backend</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-amber-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              Prototype Mode
            </span>
          </div>
          <div className="mt-1 text-[11px] text-slate-400">
            BERR4723 · Fixed-Viewpoint UI
          </div>
        </div>
      </aside>
    </>
  );
};
