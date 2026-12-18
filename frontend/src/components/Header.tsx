import React from 'react';
import { ChevronRight, Menu, Camera } from 'lucide-react';
import type { PageId } from '../types';

interface HeaderProps {
  activePage: PageId;
  siteName: string;
  cameraId: string;
  onOpenMobileMenu: () => void;
}

const PAGE_TITLES: Record<PageId, { title: string; breadcrumb: string }> = {
  monitor: { title: 'Parking Monitor', breadcrumb: 'Occupancy Detection' },
  processing: { title: 'Image Processing', breadcrumb: 'DIP Pipeline' },
  reports: { title: 'Evaluation & Reports', breadcrumb: 'Metrics & Log' },
  settings: { title: 'Settings', breadcrumb: 'Configuration' },
};

export const Header: React.FC<HeaderProps> = ({
  activePage,
  siteName,
  cameraId,
  onOpenMobileMenu,
}) => {
  const meta = PAGE_TITLES[activePage];
  const formattedDate = new Date().toLocaleDateString('en-MY', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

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
        <div className="hidden items-center gap-1.5 rounded-md border border-[#E2E8F0] bg-[#F5F7F8] px-2.5 py-1 text-xs text-[#496579] md:flex">
          <Camera className="h-3.5 w-3.5 text-[#496579]" />
          <span className="font-medium">{siteName}</span>
          <span className="text-[#CBD5E1]">·</span>
          <span className="font-mono text-[11px]">{cameraId}</span>
        </div>

        <span className="hidden text-xs text-[#718096] sm:inline-block">{formattedDate}</span>
      </div>
    </header>
  );
};
