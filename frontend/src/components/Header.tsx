import React from 'react';
import { Bell, ChevronRight, MapPin, Menu, User, Eye } from 'lucide-react';
import { FACULTY_PARKING_ZONES } from '../data/demoData';
import type { PageId, UserMode } from '../types';

interface HeaderProps {
  activePage: PageId;
  siteName: string;
  onChangeSiteName: (siteName: string) => void;
  onSwitchMode: (mode: UserMode) => void;
  onOpenMobileMenu: () => void;
}

const PAGE_TITLES: Record<PageId, { title: string; breadcrumb: string }> = {
  overview: { title: 'Overview', breadcrumb: 'Dashboard' },
  monitor: { title: 'Parking Monitor', breadcrumb: 'Live Inspection' },
  processing: { title: 'Image Processing', breadcrumb: 'DIP Pipeline' },
  reports: { title: 'Analysis & Reports', breadcrumb: 'Evaluation' },
  settings: { title: 'Settings', breadcrumb: 'Configuration' },
};

export const Header: React.FC<HeaderProps> = ({
  activePage,
  siteName,
  onChangeSiteName,
  onSwitchMode,
  onOpenMobileMenu,
}) => {
  const meta = PAGE_TITLES[activePage];
  const formattedDate = new Date().toLocaleDateString('en-MY', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const hasCustomSite = !FACULTY_PARKING_ZONES.some((zone) => zone.name === siteName);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-[#E2E8F0] bg-white px-4 lg:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-md border border-[#E2E8F0] p-1.5 text-[#263238] hover:bg-[#F5F7F8] lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-4 w-4" />
        </button>

        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#718096]">
            <span>ParkVision</span>
            <ChevronRight className="h-3 w-3" />
            <span>{meta.breadcrumb}</span>
          </div>
          <h1 className="text-base font-semibold leading-tight text-[#263238]">{meta.title}</h1>
        </div>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <div className="hidden items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F5F7F8] px-2.5 py-1 md:flex">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#496579]" />
          <select
            aria-label="Select faculty parking zone"
            value={siteName}
            onChange={(e) => onChangeSiteName(e.target.value)}
            className="max-w-[230px] cursor-pointer bg-transparent text-xs font-medium text-[#496579] focus:outline-none"
          >
            {hasCustomSite && <option value={siteName}>{siteName}</option>}
            {FACULTY_PARKING_ZONES.map((zone) => (
              <option key={zone.id} value={zone.name} title={zone.faculty}>
                {zone.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          onClick={() => onSwitchMode('guest')}
          className="inline-flex items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F5F7F8] px-2.5 py-1 text-xs font-medium text-[#172B3A] hover:bg-[#E2E8F0]/60"
          title="Switch to Guest View"
        >
          <Eye className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Guest View</span>
        </button>

        <span className="hidden text-xs text-[#718096] sm:inline-block">{formattedDate}</span>

        <button
          type="button"
          title="Prototype notifications: Simulated frontend mode active"
          className="relative rounded-md border border-[#E2E8F0] p-1.5 text-[#496579] hover:bg-[#F5F7F8]"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-[#2F855A]" />
        </button>

        <div className="flex items-center gap-2 border-l border-[#E2E8F0] pl-3">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-[#172B3A] text-white">
            <User className="h-3.5 w-3.5" />
          </div>
          <div className="hidden text-left sm:block">
            <div className="text-xs font-medium leading-none text-[#263238]">Operator</div>
            <div className="mt-0.5 text-[11px] leading-none text-[#718096]">DIP Team</div>
          </div>
        </div>
      </div>
    </header>
  );
};
